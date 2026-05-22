import prisma from '../config/db.js'
import PDFDocument from 'pdfkit'

export const createPrescription = async (req, res) => {
    try {

      const doctorId = req.user.id

      const {
        appointmentId,
        userId,
        medicines,
        instructions
      } = req.body

      const existingPrescription =
        await prisma.prescription.findUnique({
          where: {
            appointmentId
          }
        })

      if (existingPrescription) {
        return res.status(400).json({
          success: false,
          message:
            'Prescription already exists'
        })
      }

      const prescription =
        await prisma.prescription.create({
          data: {
            appointmentId,
            doctorId,
            userId,
            medicines,
            instructions
          }
        })

      return res.status(201).json({
        success: true,
        message:
          'Prescription created successfully',
        prescription
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}

export const getPatientPrescriptions = async (req, res) => {
    try {

      const userId = req.user.id

      const prescriptions =
        await prisma.prescription.findMany({
          where: {
            userId
          },

          include: {
            doctor: true,
            appointment: true
          },

          orderBy: {
            createdAt: 'desc'
          }
        })

      return res.status(200).json({
        success: true,
        prescriptions
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}

export const downloadPrescription = async (req, res) => {
    try {

      const { prescriptionId } = req.params

      const prescription =
        await prisma.prescription.findUnique({
          where: {
            id: prescriptionId
          },

          include: {
            doctor: true,
            user: true,
            appointment: true
          }
        })

      if (!prescription) {
        return res.status(404).json({
          success: false,
          message:
            'Prescription not found'
        })
      }

      const doc = new PDFDocument()

      res.setHeader(
        'Content-Type',
        'application/pdf'
      )

      res.setHeader(
        'Content-Disposition',
        `attachment; filename=prescription-${prescription.id}.pdf`
      )

      doc.pipe(res)

      doc.fontSize(22)
        .text(
          'Healthcare Prescription',
          {
            align: 'center'
          }
        )

      doc.moveDown()

      doc.fontSize(14)
        .text(
          `Doctor: ${prescription.doctor.name}`
        )

      doc.text(
        `Patient: ${prescription.user.name}`
      )

      doc.text(
        `Appointment Date: ${prescription.appointment.appointmentDate}`
      )

      doc.moveDown()

      doc.fontSize(16)
        .text('Medicines')

      doc.fontSize(13)
        .text(prescription.medicines)

      doc.moveDown()

      doc.fontSize(16)
        .text('Instructions')

      doc.fontSize(13)
        .text(
          prescription.instructions ||
          'No instructions'
        )

      doc.end()

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}