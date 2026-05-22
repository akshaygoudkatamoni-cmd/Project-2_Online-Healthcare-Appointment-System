import express from 'express'

import verifyToken from '../middleware/authMiddleware.js'

import upload from '../middleware/uploadMiddleware.js'

import {
  uploadProfileImage,
  getProfile,
  updateProfile
} from '../controllers/profileController.js'

const router = express.Router()

router.post(
  '/upload-image',
  verifyToken,
  upload.single('image'),
  uploadProfileImage
)

router.get(
  '/',
  verifyToken,
  getProfile
)

router.put(
  '/',
  verifyToken,
  updateProfile
)

export default router