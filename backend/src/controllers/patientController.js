import prisma from '../config/db.js'

export const getPatientDashboardStats = async (req, res) => {

    try {

      const patientId = req.user.id

      /* TOTAL APPOINTMENTS */

      const appointments =
        await prisma.appointment.count({
          where: {
            userId: patientId
          }
        })

      /* DISTINCT DOCTORS CONSULTED */

      const consultedDoctors =
        await prisma.appointment.findMany({
          where: {
            userId: patientId
          },

          distinct: ['doctorId']
        })

      /* PRESCRIPTIONS */

      const prescriptions =
        await prisma.prescription.count({
          where: {
            userId: patientId
          }
        })

      /* UPCOMING */

      const upcoming =
        await prisma.appointment.count({
          where: {
            userId: patientId,

            appointmentDate: {
              gte: new Date()
            },

            status: 'PENDING'
          }
        })

      return res.status(200).json({
        success: true,

        stats: {
          appointments,

          doctorsConsulted:
            consultedDoctors.length,

          prescriptions,

          upcoming
        }
      })

    } catch (error) {

      console.log(error)

      return res.status(500).json({
        success: false,
        message: 'Failed to fetch Dashboard'
      })

    }

}