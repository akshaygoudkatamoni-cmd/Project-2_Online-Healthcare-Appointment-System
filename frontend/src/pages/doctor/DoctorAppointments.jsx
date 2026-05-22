import {
  useEffect,
  useState
} from 'react'

import toast from 'react-hot-toast'

import {
  useNavigate
} from 'react-router-dom'

import DoctorLayout
from '../../layouts/DoctorLayout'

import {
  getDoctorAppointmentsService,
  updateAppointmentStatusService
} from '../../services/appointmentService'

function DoctorAppointments() {

  const navigate = useNavigate()

  const [appointments, setAppointments] =
    useState([])

  const fetchAppointments = async () => {
    try {

      const data = await getDoctorAppointmentsService()

      setAppointments(data.appointments)

    } catch (error) {

      toast.error(error.response.data.message)

    }
  }

  const handleStatusUpdate =
    async (appointmentId, status) => {

      try {

        const data =
          await updateAppointmentStatusService(
            appointmentId,
            status
          )

        toast.success(data.message)

        fetchAppointments()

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

  <DoctorLayout>

    <div className='doctor-appointments-page'>

      <h1 className='patient-dashboard-title'>
        Appointments
      </h1>

      <div className='doctor-appointments-grid'>

        {appointments.map((appointment) => (

          <div
            className='modern-appointment-card'
            key={appointment.id}
          >

            {/* TOP */}

            <div className='appointment-card-top'>

              <img
                src={
                  appointment.user.profilePic ||

                  'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
                }

                alt='patient'

                className='appointment-patient-image'
              />

              <div>

                <h3>
                  {appointment.user.name}
                </h3>

                <p className='appointment-role'>
                  Patient
                </p>

              </div>

            </div>

            {/* DETAILS */}

            <div className='appointment-details'>

              <div className='appointment-detail-row'>

                <span>
                  Time
                </span>

                <strong>
                  {
                    appointment.appointmentTime
                  }
                </strong>

              </div>

              <div className='appointment-detail-row'>

                <span>
                  Date
                </span>

                <strong>

                  {new Date(
                    appointment.appointmentDate
                  ).toLocaleDateString()}

                </strong>

              </div>

            </div>

            {/* STATUS */}

            <div
              className={`appointment-status-badge ${appointment.status.toLowerCase()}`}
            >

              {appointment.status}

            </div>

            {/* ACTIONS */}

            <div className='appointment-actions'>

              {appointment.status === 'PENDING' && (

                <button
                  className='mark-completed-btn'
                  onClick={() =>
                    handleStatusUpdate(
                      appointment.id,
                      'COMPLETED'
                    )
                  }
                >
                  Mark Completed
                </button>

              )}

              {appointment.status === 'COMPLETED' && (

                <button
                  className='create-prescription-btn'
                  onClick={() =>
                    navigate(
                      '/doctor/create-prescription',
                      {
                        state: {
                          appointmentId:
                            appointment.id,

                          userId:
                            appointment.userId,

                          patientName:
                            appointment.user.name
                        }
                      }
                    )
                  }
                >
                  Create Prescription
                </button>

              )}

            </div>

          </div>

        ))}

      </div>

    </div>

  </DoctorLayout>

)
}

export default DoctorAppointments