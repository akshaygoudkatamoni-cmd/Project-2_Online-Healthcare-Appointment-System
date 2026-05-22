import cron from 'node-cron'

import prisma from '../config/db.js'

/* runs at minute 2 of ever hour */

cron.schedule('2 * * * *', async () => {

  try {

    console.log(
      'Checking missed appointments...'
    )

    const pendingAppointments = await prisma.appointment.findMany({

        where: {
          status: 'PENDING'
        }

      })

    const now = new Date()

    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000)

    for (const appointment of pendingAppointments) {

      /* APPOINTMENT DATETIME */

      const appointmentDateTime =
        new Date(
          appointment.appointmentDate
        )

      const time = appointment.appointmentTime

        const [timePart, modifier] = time.split(' ')

        let [hours, minutes] =
        timePart.split(':').map(Number)

        if (
        modifier === 'PM' &&
        hours !== 12
        ) {
        hours += 12
        }

        if (
        modifier === 'AM' &&
        hours === 12
        ) {
        hours = 0
        }

      appointmentDateTime.setHours(
        hours,
        minutes,
        0,
        0
      )

      /* IF TIME PASSED */

      if (appointmentDateTime <= oneHourAg) {

        await prisma.appointment.update({

          where: {
            id: appointment.id
          },

          data: {
            status: 'NO_SHOW'
          }

        })

      }

    }

  } catch (error) {

    console.log(error)

  }

})