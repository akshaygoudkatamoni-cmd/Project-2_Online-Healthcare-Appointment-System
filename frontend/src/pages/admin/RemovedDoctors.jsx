import {
  useEffect,
  useState
} from 'react'

import toast
from 'react-hot-toast'

import AdminLayout
from '../../layouts/AdminLayout'

import {
  getRemovedDoctorsService,
  rejoinDoctorService
} from '../../services/adminService'

function RemovedDoctors() {

  const [doctors, setDoctors] =
    useState([])

  const fetchDoctors =
    async () => {

      try {

        const data =
          await getRemovedDoctorsService()

        setDoctors(data.doctors)

      } catch (error) {

        toast.error(
          error.response.data.message
        )

      }

    }

  useEffect(() => {

    fetchDoctors()

  }, [])

  const handleRejoin =
    async (doctorId) => {

      try {

        const data =
          await rejoinDoctorService(
            doctorId
          )

        toast.success(data.message)

        setDoctors((prev) =>

          prev.filter(
            (doctor) =>
              doctor.id !== doctorId
          )

        )

      } catch (error) {

        toast.error(
          error.response.data.message
        )

      }

    }

  return (

    <AdminLayout>

      <h1 className='patient-dashboard-title'>
        Removed Doctors
      </h1>

      <div className='doctor-appointments-grid'>

        {doctors.map((doctor) => (

          <div
            key={doctor.id}
            className='modern-appointment-card'
          >

            <div className='appointment-card-top'>

              <img
                src={
                  doctor.profilePic ||

                  'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
                }

                alt='doctor'

                className='appointment-patient-image'
              />

              <div>

                <h3>
                  Dr. {doctor.name}
                </h3>

                <p className='appointment-role'>
                  {doctor.specialization}
                </p>

              </div>

            </div>

            <div className='appointment-details'>

              <div className='appointment-detail-row'>

                <span>Email</span>

                <strong>
                  {doctor.email}
                </strong>

              </div>

              <div className='appointment-detail-row'>

                <span>Experience</span>

                <strong>
                  {doctor.experience || 0}
                  {' '}
                  yrs
                </strong>

              </div>

            </div>

            <button
              className='rejoin-btn'
              onClick={() =>
                handleRejoin(doctor.id)
              }
            >
              Rejoin
            </button>

          </div>

        ))}

      </div>

    </AdminLayout>

  )
}

export default RemovedDoctors