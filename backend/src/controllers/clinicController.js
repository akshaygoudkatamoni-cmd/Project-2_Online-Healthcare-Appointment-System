import prisma from '../config/db.js'

/* GET CITIES */

export const getCities = async (req, res) => {

    try {

      const clinics =
        await prisma.admin.findMany({
          distinct: ['city'],

          select: {
            city: true
          }
        })

      return res.status(200).json({
        success: true,

        cities:
          clinics.map(
            (clinic) => clinic.city
          )
      })

    } catch (error) {

      console.log(error)

      return res.status(500).json({
        success: false,
        message:
          'Failed to fetch cities'
      })

    }

}

/* GET SPECIALIZATIONS */

export const getSpecializations = async (req, res) => {

    try {

      const doctors =
        await prisma.doctor.findMany({
          distinct: ['specialization'],

          select: {
            specialization: true
          }
        })

      return res.status(200).json({
        success: true,

        specializations:
          doctors.map(
            (doctor) =>
              doctor.specialization
          )
      })

    } catch (error) {

      console.log(error)

      return res.status(500).json({
        success: false,
        message:
          'Failed to fetch specializations'
      })

    }

}