import express from 'express'

import verifyToken from '../middleware/authMiddleware.js'

import {
  getPatientDashboardStats
} from '../controllers/patientController.js'

const router = express.Router()

router.get(
  '/dashboard-stats',
  verifyToken,
  getPatientDashboardStats
)

export default router