import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

import AdminLayout from '../../layouts/AdminLayout'

import {
  getDoctorsService,
  deleteDoctorService
} from '../../services/adminService'

function Doctors() {

  const [doctors, setDoctors] = useState([])

  const fetchDoctors = async () => {
    try {

      const data = await getDoctorsService()

      setDoctors(data.doctors)

    } catch (error) {

      toast.error(error.response.data.message)

    }
  }

  const handleDelete = async (doctorId) => {

    try {

      const data = await deleteDoctorService(doctorId)

      toast.success(data.message)

      fetchDoctors()

    } catch (error) {

      toast.error(error.response.data.message)

    }

  }

  useEffect(() => {
    fetchDoctors()
  }, [])

  return (
    <AdminLayout>

      <h1>Doctors</h1>

      <div className='doctor-grid'>

        {doctors.map((doctor) => (

          <div
            className='doctor-card'
            key={doctor.id}
          >

            <h3>{doctor.name}</h3>

            <p>{doctor.specialization}</p>

            <p>{doctor.email}</p>

            <p>
              Experience: {doctor.experience} years
            </p>

            <button
              onClick={() => handleDelete(doctor.id)}
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </AdminLayout>
  )
}

export default Doctors