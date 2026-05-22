import prisma from '../config/db.js'

import {
  sendOTPEmail
} from './emailService.js'

export const sendAppointmentReminders =
  async () => {

    const tomorrow = new Date()

    tomorrow.setDate(
      tomorrow.getDate() + 1
    )

    const appointments =
      await prisma.appointment.findMany({
        where: {
          appointmentDate: tomorrow
        },

        include: {
          user: true,
          doctor: true
        }
      })

    for (const appointment of appointments) {

      await sendOTPEmail(
        appointment.user.email,
        `
Reminder:
You have an appointment tomorrow
with Dr. ${appointment.doctor.name}
at ${appointment.appointmentTime}
`
      )

    }

}