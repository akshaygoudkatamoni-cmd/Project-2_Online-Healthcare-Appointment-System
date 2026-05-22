import prisma from '../config/db.js'

import imagekit
from '../config/imagekit.js'

export const uploadProfileImage = async (req, res) => {
    try {

      const userId = req.user.id
      const role = req.user.role

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'No image uploaded'
        })
      }

      const uploadedImage =
        await imagekit.upload({
          file:
            req.file.buffer.toString(
              'base64'
            ),

          fileName:
            `${Date.now()}-${req.file.originalname}`
        })

      let updatedUser

      if (role === 'PATIENT') {

        updatedUser =
          await prisma.user.update({
            where: {
              id: userId
            },

            data: {
              profilePic:
                uploadedImage.url
            }
          })

      } else if (role === 'DOCTOR') {

        updatedUser =
          await prisma.doctor.update({
            where: {
              id: userId
            },

            data: {
              profilePic:
                uploadedImage.url
            }
          })

      } else if (role === 'ADMIN') {

        updatedUser =
          await prisma.admin.update({
            where: {
              id: userId
            },

            data: {
              clinicImage:
                uploadedImage.url
            }
          })

      }

      return res.status(200).json({
        success: true,
        message:
          'Profile image uploaded',
        updatedUser
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}

export const getProfile = async (req, res) => {
    try {

      const userId = req.user.id
      const role = req.user.role

      let profile

      if (role === 'PATIENT') {

        profile =
          await prisma.user.findUnique({
            where: {
              id: userId
            }
          })

      } else if (role === 'DOCTOR') {

        profile =
          await prisma.doctor.findUnique({
            where: {
              id: userId
            }
          })

      } else if (role === 'ADMIN') {

        profile =
          await prisma.admin.findUnique({
            where: {
              id: userId
            }
          })

      }

      return res.status(200).json({
        success: true,
        profile
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}

export const updateProfile = async (req, res) => {
    try {

      const userId = req.user.id
      const role = req.user.role

      const {
        name,
        phone,
        gender,
        dob
      } = req.body

      let updatedProfile

      if (role === 'PATIENT') {

        updatedProfile =
          await prisma.user.update({
            where: {
              id: userId
            },

            data: {
              name,
              phone,
              gender,
              dob: dob
                ? new Date(dob)
                : null
            }
          })

      } else if (role === 'DOCTOR') {

        updatedProfile =
          await prisma.doctor.update({
            where: {
              id: userId
            },

            data: {
              name
            }
          })

      } else if (role === 'ADMIN') {

        updatedProfile =
          await prisma.admin.update({
            where: {
              id: userId
            },

            data: {
              ownerName: name,
              phone
            }
          })

      }

      return res.status(200).json({
        success: true,
        message:
          'Profile updated successfully',
        updatedProfile
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}