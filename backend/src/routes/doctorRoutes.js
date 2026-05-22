import express from 'express'

import verifyToken from '../middleware/authMiddleware.js'

import {
  getDoctorDashboardStats
} from '../controllers/doctorController.js'

const router = express.Router()

router.get(
  '/dashboard-stats',
  verifyToken,
  getDoctorDashboardStats
)

export default router