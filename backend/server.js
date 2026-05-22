import dotenv from 'dotenv'
dotenv.config()

import cron from 'node-cron'

import {
  sendAppointmentReminders
} from './src/services/reminderService.js'

import app from './src/app.js'

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

cron.schedule(
  '0 8 * * *',
  async () => {

    console.log(
      'Running appointment reminders'
    )

    await sendAppointmentReminders()

  },
  {
    timezone: 'Asia/Kolkata'
  }
)