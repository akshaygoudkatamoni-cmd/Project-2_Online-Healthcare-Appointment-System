import {
  useState
} from 'react'

import toast from 'react-hot-toast'

import DoctorLayout
from '../../layouts/DoctorLayout'

import {
  createPrescriptionService
} from '../../services/prescriptionService'

import {
  useLocation,
  useNavigate
} from 'react-router-dom'

function CreatePrescription() {

  const navigate = useNavigate()

  const location = useLocation()

  const [formData, setFormData] =
    useState({
      appointmentId: location.state?.appointmentId,
      userId: location.state?.userId,
      medicines: '',
      instructions: ''
    })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      const data = await createPrescriptionService(formData)

      toast.success(data.message)

      navigate('/doctor/dashboard')

    } catch (error) {

      toast.error(error.response.data.message)

    }
  }

  return (
    <DoctorLayout>

      <h1>Create Prescription</h1>

        <h3 className='prescription-patient-name'>

            Patient:
            {' '}
            {location.state?.patientName}

        </h3>

      <form onSubmit={handleSubmit}>

        <textarea
          name='medicines'
          placeholder='Medicines'
          onChange={handleChange}
        />

        <textarea
          name='instructions'
          placeholder='Instructions'
          onChange={handleChange}
        />

        <button type='submit'>
          Create Prescription
        </button>

      </form>

    </DoctorLayout>
  )
}

export default CreatePrescription