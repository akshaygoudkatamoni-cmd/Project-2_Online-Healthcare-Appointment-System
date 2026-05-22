import express from 'express'

import verifyToken from '../middleware/authMiddleware.js'
import { verifyAdmin } from '../middleware/roleMiddleware.js'

import {
    addDoctor,
    getAllDoctors,
    deleteDoctor,
    updateDoctor,
    getDashboardAnalytics,
    getRemovedDoctors,
    rejoinDoctor
} from '../controllers/adminController.js'

const router = express.Router()

router.post('/add-doctor', verifyToken, verifyAdmin, addDoctor)
router.get('/doctors', verifyToken, verifyAdmin, getAllDoctors)
router.delete('/doctor/:doctorId', verifyToken, verifyAdmin, deleteDoctor)
router.put('/doctor/:doctorId', verifyToken, verifyAdmin, updateDoctor)
router.get('/analytics', verifyToken, verifyAdmin, getDashboardAnalytics)
router.get('/removed-doctors', verifyToken, getRemovedDoctors)
router.patch('/rejoin-doctor/:doctorId', verifyToken, rejoinDoctor)

export default router