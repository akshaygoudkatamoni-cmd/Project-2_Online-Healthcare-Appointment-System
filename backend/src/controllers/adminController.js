import bcrypt from 'bcrypt'
import prisma from '../config/db.js'

export const addDoctor = async (req, res) => {
  try {
    const adminId = req.user.id

    const {
      name,
      email,
      password,
      specialization,
      qualification,
      experience,
      consultationFee,
      availableFrom,
      availableTo
    } = req.body

    const existingDoctor = await prisma.doctor.findUnique({
      where: { email }
    })

    if (existingDoctor) {
      return res.status(400).json({
        success: false,
        message: 'Doctor already exists'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const doctor = await prisma.doctor.create({
      data: {
        adminId,
        name,
        email,
        password: hashedPassword,
        specialization,
        qualification,
        experience: Number(experience),
        consultationFee: Number(consultationFee),
        availableFrom,
        availableTo
      }
    })

    return res.status(201).json({
      success: true,
      message: 'Doctor added successfully',
      doctor
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const getAllDoctors = async (req, res) => {
  try {

    const adminId = req.user.id

    const doctors = await prisma.doctor.findMany({
      where: {
        adminId,
        isActive: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return res.status(200).json({
      success: true,
      doctors
    })

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    })

  }
}

export const deleteDoctor = async (req, res) => {
  try {

    const { doctorId } = req.params

    const doctor = await prisma.doctor.findUnique({
      where: {
        id: doctorId
      }
    })

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      })
    }

    await prisma.doctor.update({

        where: {
            id: doctorId
        },

        data: {
            isActive: false
        }

    })

    await prisma.appointment.updateMany({

        where: {

            doctorId,

            appointmentDate: {
                gte: new Date()
            },

            status: {
                not: 'COMPLETED'
            }

        },

        data: {
            status: 'CANCELLED'
        }

    })

    return res.status(200).json({
      success: true,
      message: 'Doctor deleted successfully'
    })

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    })

  }
}

export const updateDoctor = async (req, res) => {
  try {

    const { doctorId } = req.params

    const {
      name,
      specialization,
      qualification,
      experience,
      consultationFee,
      availableFrom,
      availableTo
    } = req.body

    const doctor = await prisma.doctor.findUnique({
      where: {
        id: doctorId,
        isActive: true
      }
    })

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      })
    }

    const updatedDoctor = await prisma.doctor.update({
      where: {
        id: doctorId
      },
      data: {
        name,
        specialization,
        qualification,
        experience,
        consultationFee,
        availableFrom,
        availableTo
      }
    })

    return res.status(200).json({
      success: true,
      message: 'Doctor updated successfully',
      updatedDoctor
    })

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    })

  }
}

export const getDashboardAnalytics = async (req, res) => {
    try {

      const adminId = req.user.id

      const totalDoctors =
        await prisma.doctor.count({
          where: {
            adminId,
            isActive: true 
          }
        })

      const totalAppointments =
        await prisma.appointment.count({
          where: {
            adminId
          }
        })

      const completedAppointments =
        await prisma.appointment.count({
          where: {
            adminId,
            status: 'COMPLETED'
          }
        })

      const pendingAppointments =
        await prisma.appointment.count({
          where: {
            adminId,
            status: 'PENDING'
          }
        })

      const todayAppointments =
        await prisma.appointment.count({
          where: {
            adminId,
            appointmentDate: new Date()
          }
        })

      return res.status(200).json({
        success: true,

        analytics: {
          totalDoctors,
          totalAppointments,
          completedAppointments,
          pendingAppointments,
          todayAppointments
        }
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}

export const getRemovedDoctors = async (req, res) => {

    try {

      const adminId = req.user.id

      const doctors =
        await prisma.doctor.findMany({

          where: {
            adminId,
            isActive: false
          },

          orderBy: {
            createdAt: 'desc'
          }

        })

      return res.status(200).json({
        success: true,
        doctors
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }

}

export const rejoinDoctor = async (req, res) => {

    try {

      const { doctorId } = req.params

      await prisma.doctor.update({

        where: {
          id: doctorId
        },

        data: {
          isActive: true
        }

      })

      return res.status(200).json({
        success: true,
        message:
          'Doctor rejoined successfully'
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }

}