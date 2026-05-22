import prisma from '../config/db.js'

export const bookAppointment = async (req, res) => {
  try {

    const userId = req.user.id

    const {
      doctorId,
      adminId,
      appointmentDate,
      appointmentTime,
      symptoms
    } = req.body

    const existingAppointment =
      await prisma.appointment.findFirst({
        where: {
          doctorId,
          appointmentDate: new Date(appointmentDate),
          appointmentTime
        }
      })

    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: 'Slot already booked'
      })
    }

    const appointment =
      await prisma.appointment.create({
        data: {
          userId,
          doctorId,
          adminId,
          appointmentDate: new Date(appointmentDate),
          appointmentTime,
          symptoms
        }
      })

    return res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      appointment
    })

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    })

  }
}

export const searchDoctors = async (req, res) => {
  try {

    const {
      city,
      specialization
    } = req.query

    const doctors = await prisma.doctor.findMany({
      where: {
        specialization: {
          contains: specialization
        },

        admin: {
          city: {
            contains: city
          }
        },
        isActive: true
      },

      include: {
        admin: true
      }
    })

    return res.status(200).json({
      success: true,
      doctors
    })

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    })

  }
}

export const getAvailableSlots = async (req,res) => {
  try {

    const {
      doctorId,
      date
    } = req.query

    const doctor =
      await prisma.doctor.findUnique({
        where: {
          id: doctorId
        }
      })

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      })
    }

    const bookedAppointments =
      await prisma.appointment.findMany({
        where: {
          doctorId,
          appointmentDate: new Date(date)
        }
      })

    const bookedSlots =
      bookedAppointments.map(
        (appointment) =>
          appointment.appointmentTime
      )

    const slots = []

    const now = new Date()

    const selectedDate = new Date(date)

    const isToday = selectedDate.toDateString() === now.toDateString()

    /* START TIME */

    const [startHour, startMinute] = doctor.availableFrom.split(':').map(Number)

    /* END TIME */

    const [endHour, endMinute] = doctor.availableTo.split(':').map(Number)

    /* CURRENT SLOT */

    let current = new Date(selectedDate)

    current.setHours(
        startHour,
        startMinute,
        0,
        0
    )

    /* END SLOT */

    const end = new Date(selectedDate)

    end.setHours(
        endHour,
        endMinute,
        0,
        0
    )

    /* GENERATE 15-MINUTE SLOTS */

    while (current < end) {

        const hours =
            current
            .getHours()
            .toString()
            .padStart(2, '0')

        const minutes =
            current
            .getMinutes()
            .toString()
            .padStart(2, '0')

        const slot =
            `${hours}:${minutes}`

        /* SKIP PAST SLOTS */

        if (isToday) {

            const slotDateTime =
            new Date(current)

            if (slotDateTime <= now) {

            current.setMinutes(
                current.getMinutes() + 15
            )

            continue

            }

        }

        /* SKIP BOOKED */

        if (!bookedSlots.includes(slot)) {slots.push(slot)}

        /* NEXT 15 MINUTES */

        current.setMinutes(current.getMinutes() + 15)

    }

    return res.status(200).json({
      success: true,
      slots
    })

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    })

  }
}

export const getPatientAppointments = async (req, res) => {
    try {

      const userId = req.user.id

      const appointments =
        await prisma.appointment.findMany({
          where: {
            userId
          },

          include: {
            doctor: true,
            admin: true
          },

          orderBy: {
            createdAt: 'desc'
          }
        })

      return res.status(200).json({
        success: true,
        appointments
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}

export const getDoctorAppointments = async (req, res) => {
    try {

      const doctorId = req.user.id

      const appointments =
        await prisma.appointment.findMany({
          where: {
            doctorId
          },

          orderBy: [

            {
                appointmentDate: 'desc'
            },

            {
                appointmentTime: 'asc'
            }

          ],

          include: {
            user: true
          }
        })

      return res.status(200).json({
        success: true,
        appointments
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}

export const updateAppointmentStatus = async (req, res) => {
    try {

      const { appointmentId } = req.params

      const { status } = req.body

      const appointment = await prisma.appointment.update({
          where: {
            id: appointmentId
          },

          data: {
            status
          }
        })

      return res.status(200).json({
        success: true,
        message:
          'Appointment status updated',
        appointment
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}

export const updateAvailability = async (req, res) => {
    try {

      const doctorId = req.user.id

      const {
        availableFrom,
        availableTo
      } = req.body

      const doctor =
        await prisma.doctor.update({
          where: {
            id: doctorId
          },

          data: {
            availableFrom,
            availableTo
          }
        })

      return res.status(200).json({
        success: true,
        message:
          'Availability updated',
        doctor
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }
}

export const cancelAppointment = async (req, res) => {

    try {

      const userId = req.user.id

      const { id } = req.params

      const appointment =
        await prisma.appointment.findUnique({
          where: { id }
        })

      if (!appointment) {

        return res.status(404).json({
          success: false,
          message:
            'Appointment not found'
        })

      }

      /* SECURITY */

      if (
        appointment.userId !== userId
      ) {

        return res.status(403).json({
          success: false,
          message:
            'Unauthorized'
        })

      }

      /* ONLY PENDING */

      if (
        appointment.status !== 'PENDING'
      ) {

        return res.status(400).json({
          success: false,
          message:
            'Only pending appointments can be cancelled'
        })

      }

      await prisma.appointment.update({

        where: { id },

        data: {
          status: 'CANCELLED'
        }

      })

      return res.status(200).json({
        success: true,
        message:
          'Appointment cancelled successfully'
      })

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message
      })

    }

}