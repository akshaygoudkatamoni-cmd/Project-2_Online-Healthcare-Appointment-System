import {
  useEffect,
  useState
} from 'react'

import toast from 'react-hot-toast'

import PatientLayout from '../../layouts/PatientLayout'

import {
    getPatientAppointmentsService,
    cancelAppointmentService
} from '../../services/appointmentService'

function PatientHistory() {

  const [appointments, setAppointments] = useState([])

  const fetchAppointments = async () => {
    try {

      const data =
        await getPatientAppointmentsService()

      setAppointments(data.appointments)

    } catch (error) {

      toast.error(error.response.data.message)

    }
  }

  const handleCancelAppointment = async (appointmentId) => {

        try {

        const data =
            await cancelAppointmentService(
            appointmentId
            )

        toast.success(data.message)

        /* UPDATE UI INSTANTLY */

        setAppointments((prev) =>

            prev.map((appointment) =>

            appointment.id === appointmentId

                ? {
                    ...appointment,
                    status: 'CANCELLED'
                }

                : appointment

            )

        )

        } catch (error) {

        toast.error(
            error.response.data.message
        )

        }

  }

  useEffect(() => {
    fetchAppointments()
  }, [])

  return (
    <PatientLayout>

      <h1>Appointment History</h1>

      <div className='doctor-grid'>

        {appointments.map((appointment) => (

          <div
            className='doctor-card'
            key={appointment.id}
          >

            <h3>
              {appointment.doctor.name}
            </h3>

            <div className='history-card-top'>

                <img
                    src={
                    appointment.doctor.profilePic ||
                    'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
                    }
                    alt='doctor'
                    className='history-doctor-image'
                />

                <div>

                    <h3>Dr. {appointment.doctor.name}</h3>

                    <p>
                    {
                        appointment.doctor.specialization
                    }
                    </p>

                </div>

                </div>

                <div className='history-card-details'>

                <p>

                    <strong>Clinic:</strong>
                    {' '}
                    {appointment.admin.clinicName}

                </p>

                <p>

                    <strong>Location:</strong>
                    {' '}
                    {appointment.admin.address}

                </p>

                <p>

                    <strong>Time:</strong>
                    {' '}
                    {appointment.appointmentTime}

                </p>

                <p>

                    <strong>Date:</strong>
                    {' '}
                    {new Date(
                    appointment.appointmentDate
                    ).toLocaleDateString()}

                </p>

                <span
                    className={`appointment-status ${appointment.status.toLowerCase()}`}
                >

                    {appointment.status}

                </span>

                {appointment.status === 'PENDING' && (

                    <button
                        className='cancel-appointment-btn'
                        onClick={() =>
                            handleCancelAppointment(
                                appointment.id
                            )
                        }
                    >
                        Cancel Appointment
                    </button>

                    )}

                </div>

          </div>

        ))}

      </div>

    </PatientLayout>
  )
}

export default PatientHistory