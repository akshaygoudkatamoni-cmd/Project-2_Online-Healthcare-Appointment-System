import express from 'express'

import verifyToken from '../middleware/authMiddleware.js'
import {
  verifyDoctor,
  verifyPatient
} from '../middleware/roleMiddleware.js'

import {
  bookAppointment,
  searchDoctors,
  getAvailableSlots,
  getPatientAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
  updateAvailability,
  cancelAppointment
} from '../controllers/appointmentController.js'

const router = express.Router()

router.post(
  '/book',
  verifyToken,
  bookAppointment
)

router.get(
  '/search-doctors',
  searchDoctors
)

router.get(
  '/slots',
  getAvailableSlots
)

router.get(
  '/patient',
  verifyToken,
  verifyPatient,
  getPatientAppointments
)

router.get(
  '/doctor',
  verifyToken,
  verifyDoctor,
  getDoctorAppointments
)

router.put(
  '/status/:appointmentId',
  verifyToken,
  verifyDoctor,
  updateAppointmentStatus
)

router.put(
  '/availability',
  verifyToken,
  verifyDoctor,
  updateAvailability
)

router.patch(
  '/cancel/:id',
  verifyToken,
  cancelAppointment
)

export default router