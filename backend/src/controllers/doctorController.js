import prisma
from '../config/db.js'

export const getDoctorDashboardStats = async (req, res) => {

    try {

      const doctorId = req.user.id

      /* TODAY START */

      const today =
        new Date()

      today.setHours(
        0,
        0,
        0,
        0
      )

      /* TOMORROW START */

      const tomorrow =
        new Date(today)

      tomorrow.setDate(
        tomorrow.getDate() + 1
      )

      /* TODAY APPOINTMENTS */

      const todayAppointments = await prisma.appointment.count({
          where: {
            doctorId,

            appointmentDate: {
              gte: today,
              lt: tomorrow
            }
          }
        })

      /* TOTAL PATIENTS */

      const totalPatients =
        await prisma.appointment.findMany({
          where: {
            doctorId
          },

          distinct: ['userId']
        })

      return res.status(200).json({
        success: true,

        stats: {
          todayAppointments,

          totalPatients:
            totalPatients.length
        }
      })

    } catch (error) {

      console.log(error)

      return res.status(500).json({
        success: false,
        message:
          error.message
      })

    }

}