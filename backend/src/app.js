import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import errorMiddleware from './middleware/errorMiddleware.js'
import './cron/appointmentCron.js'

import authRoutes from './routes/authRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import appointmentRoutes from './routes/appointmentRoutes.js'
import prescriptionRoutes from './routes/prescriptionRoutes.js'
import profileRoutes from './routes/profileRoutes.js'
import chatbotRoutes from './routes/chatbotRoutes.js'
import patientRoutes from './routes/patientRoutes.js'
import clinicRoutes from './routes/clinicRoutes.js'
import doctorRoutes from './routes/doctorRoutes.js'

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}))

app.use(cookieParser())
app.use(helmet())

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  max: 100,

  message:
    'Too many requests, try again later'
})

app.use(limiter)

app.use(morgan('dev'))

app.use('/uploads', express.static('uploads'))

app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/appointments', appointmentRoutes)
app.use('/api/prescriptions', prescriptionRoutes)
app.use('/api/profile', profileRoutes)
app.use('/api/chatbot', chatbotRoutes)
app.use('/api/patient', patientRoutes)
app.use('/api/clinics', clinicRoutes)
app.use('/api/doctors', doctorRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'Healthcare API Running' })
})

app.use(errorMiddleware)

export default app