import express from 'express'

import verifyToken
from '../middleware/authMiddleware.js'

import {
  askChatBot
} from '../controllers/chatbotController.js'

const router = express.Router()

router.post(
  '/',
  verifyToken,
  askChatBot
)

export default router