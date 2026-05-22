import express from 'express'

import {
  getCities,
  getSpecializations
} from '../controllers/clinicController.js'

const router = express.Router()

router.get(
  '/cities',
  getCities
)

router.get(
  '/specializations',
  getSpecializations
)

export default router