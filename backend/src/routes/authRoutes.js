import express from 'express'

import {
  registerPatient,
  loginPatient,
  registerAdmin,
  loginAdmin,
  loginDoctor,
  verifyOTP,
  forgotPassword,
  resetPassword
} from '../controllers/authController.js'

const router = express.Router()

router.post('/patient/register', registerPatient)
router.post('/patient/login', loginPatient)

router.post('/admin/register', registerAdmin)
router.post('/admin/login', loginAdmin)

router.post('/doctor/login', loginDoctor)

router.post('/verify-otp', verifyOTP)
router.post('/forgot-password', forgotPassword)
router.post('/reset-password', resetPassword)

export default router