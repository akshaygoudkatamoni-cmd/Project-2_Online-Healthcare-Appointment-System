import express from 'express'

import verifyToken
from '../middleware/authMiddleware.js'

import {
  verifyDoctor,
  verifyPatient
} from '../middleware/roleMiddleware.js'

import {
  createPrescription,
  getPatientPrescriptions,
  downloadPrescription
} from '../controllers/prescriptionController.js'

const router = express.Router()

router.post(
  '/',
  verifyToken,
  verifyDoctor,
  createPrescription
)

router.get(
  '/patient',
  verifyToken,
  verifyPatient,
  getPatientPrescriptions
)

router.get(
  '/download/:prescriptionId',
  verifyToken,
  downloadPrescription
)

export default router