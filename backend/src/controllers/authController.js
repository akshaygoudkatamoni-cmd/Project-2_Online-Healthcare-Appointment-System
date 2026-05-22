import bcrypt from 'bcrypt'
import prisma from '../config/db.js'
import generateOTP from '../utils/generateOTP.js'
import generateToken from '../utils/generateToken.js'
import { sendOTPEmail } from '../services/emailService.js'
import jwt from 'jsonwebtoken'

export const registerPatient = async (req, res) => {
    try {

      const {
        name,
        email,
        password
      } = req.body

      const existingUser =
        await prisma.user.findUnique({
          where: { email }
        })

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message:
            'User already exists'
        })
      }

      const hashedPassword =
        await bcrypt.hash(password, 10)

      const otp =
        Math.floor(
          100000 + Math.random() * 900000
        ).toString()

      await sendOTPEmail(email, otp)

      const tempToken =
        jwt.sign(
          {
            role: 'PATIENT',

            otp,

            userData: {
              name,
              email,
              password:
                hashedPassword
            }
          },

          process.env.JWT_SECRET,

          {
            expiresIn: '10m'
          }
        )

      return res.status(200).json({
        success: true,
        message:
          'OTP sent successfully',

        tempToken
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}

export const registerAdmin = async (req, res) => {
    try {

      const {
        ownerName,
        clinicName,
        email,
        password,
        city,
        address,
        phone
      } = req.body

      const existingAdmin =
        await prisma.admin.findUnique({
          where: { email }
        })

      if (existingAdmin) {
        return res.status(400).json({
          success: false,
          message:
            'Admin already exists'
        })
      }

      const hashedPassword =
        await bcrypt.hash(password, 10)

      const otp =
        Math.floor(
          100000 + Math.random() * 900000
        ).toString()

      await sendOTPEmail(email, otp)

      const tempToken =
        jwt.sign(
          {
            role: 'ADMIN',

            otp,

            adminData: {
              ownerName,
              clinicName,
              email,
              password:
                hashedPassword,
              city,
              address,
              phone
            }
          },

          process.env.JWT_SECRET,

          {
            expiresIn: '10m'
          }
        )

      return res.status(200).json({
        success: true,
        message:
          'OTP sent successfully',

        tempToken
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}

export const loginPatient = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const token = generateToken({
      id: user.id,
      role: user.role
    })

    res.cookie('token', token, {
        httpOnly: true,

        secure: process.env.NODE_ENV === 'production',

        sameSite: 'strict',

        maxAge:
            7 * 24 * 60 * 60 * 1000
        })

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body

    const admin = await prisma.admin.findUnique({
      where: { email }
    })

    if (!admin) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const isMatch = await bcrypt.compare(password, admin.password)

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const token = generateToken({
      id: admin.id,
      role: admin.role
    })

    res.cookie('token', token, {
        httpOnly: true,

        secure: process.env.NODE_ENV === 'production',

        sameSite: 'strict',

        maxAge:
            7 * 24 * 60 * 60 * 1000
    })

    return res.status(200).json({
      success: true,
      message: 'Admin login successful',
      admin
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body

    const doctor = await prisma.doctor.findUnique({
      where: { email }
    })

    if (!doctor) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    if (!doctor.isActive) {

        return res.status(403).json({
            success: false,
            message:'Clinic Owner removed you from the Clinic'
        })

    }

    const isMatch = await bcrypt.compare(password, doctor.password)

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const token = generateToken({
      id: doctor.id,
      role: doctor.role
    })

    res.cookie('token', token, {
        httpOnly: true,

        secure: process.env.NODE_ENV === 'production',

        sameSite: 'strict',

        maxAge:
            7 * 24 * 60 * 60 * 1000
    })
    return res.status(200).json({
      success: true,
      message: 'Doctor login successful',
      doctor
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const verifyOTP = async (req, res) => {
    try {

      const {
        otp,
        tempToken
      } = req.body

      const decoded =
        jwt.verify(
          tempToken,
          process.env.JWT_SECRET
        )

      if (decoded.otp.toString() !== otp.toString()) {
        return res.status(400).json({
          success: false,
          message: 'Invalid OTP'
        })
      }

      if (
        decoded.role === 'PATIENT'
      ) {

        await prisma.user.create({
          data: decoded.userData
        })

      } else if (
        decoded.role === 'ADMIN'
      ) {

        await prisma.admin.create({
          data: decoded.adminData
        })

      }

      return res.status(200).json({
        success: true,
        message:
          'Account created successfully'
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: 'OTP Expired or Invalid'
      })

    }
}

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body

    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    const otp = generateOTP()

    await prisma.oTPVerification.create({
      data: {
        email,
        otp,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000)
      }
    })

    await sendOTPEmail(email, otp)

    return res.status(200).json({
      success: true,
      message: 'OTP sent successfully'
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body

    const hashedPassword = await bcrypt.hash(newPassword, 10)

    await prisma.user.update({
      where: { email },
      data: {
        password: hashedPassword
      }
    })

    return res.status(200).json({
      success: true,
      message: 'Password reset successful'
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}