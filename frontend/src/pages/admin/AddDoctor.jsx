import { useState } from 'react'
import toast from 'react-hot-toast'
import { addDoctorService } from '../../services/adminService'
import AdminLayout from '../../layouts/AdminLayout'
import validateEmail from '../../utils/validateEmail'

function AddDoctor() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    specialization: '',
    qualification: '',
    experience: '',
    consultationFee: '',
    availableFrom: '',
    availableTo: ''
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

        if (!validateEmail(formData.email)) {
            return toast.error('Enter a valid email')
        }

        const data = await addDoctorService(formData)

        toast.success(data.message)

        setFormData({
        name: '',
        email: '',
        password: '',
        specialization: '',
        qualification: '',
        experience: '',
        consultationFee: '',
        availableFrom: '',
        availableTo: ''
        })

    } catch (error) {

        toast.error(error.response.data.message)

    }
  }

  return (
    <AdminLayout>

      <h2>Add Doctor</h2>

      <form onSubmit={handleSubmit}>

        <input
          type='text'
          name='name'
          value={formData.name}
          placeholder='Doctor Name'
          onChange={handleChange}
        />

        <input
          type='email'
          name='email'
          value={formData.email}
          placeholder='Doctor Email'
          onChange={handleChange}
        />

        <input
          type='password'
          name='password'
          value={formData.password}
          placeholder='Password'
          onChange={handleChange}
        />

        <input
          type='text'
          name='specialization'
          value={formData.specialization}
          placeholder='Specialization'
          onChange={handleChange}
        />

        <input
          type='text'
          name='qualification'
          value={formData.qualification}
          placeholder='Qualification'
          onChange={handleChange}
        />

        <input
          type='number'
          name='experience'
          value={formData.experience}
          placeholder='Experience (in years & in digits)'
          onChange={handleChange}
        />

        <input
          type='number'
          name='consultationFee'
          value={formData.consultationFee}
          placeholder='Consultation Fee (only digits)'
          onChange={handleChange}
        />

        <label>Available From (Time)</label>
        <input
          type='time'
          name='availableFrom'
          value={formData.availableFrom}
          onChange={handleChange}
        />

        <label>Available Till</label>
        <input
          type='time'
          name='availableTo'
          value={formData.availableTo}
          onChange={handleChange}
        />

        <button type='submit'>
          Add Doctor
        </button>

      </form>

    </AdminLayout>
  )
}

export default AddDoctor