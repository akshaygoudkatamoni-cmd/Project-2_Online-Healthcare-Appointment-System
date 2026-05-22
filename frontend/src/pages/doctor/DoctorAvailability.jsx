import {
  useState
} from 'react'

import toast from 'react-hot-toast'

import DoctorLayout from '../../layouts/DoctorLayout'

import axiosInstance from '../../services/axiosInstance'

function DoctorAvailability() {

  const [formData, setFormData] =
    useState({
      availableFrom: '',
      availableTo: ''
    })

  const handleSubmit =
    async (e) => {
      e.preventDefault()

      try {

        const response =
          await axiosInstance.put(
            '/appointments/availability',
            formData
          )

        toast.success(
          response.data.message
        )

      } catch (error) {

        toast.error(
          error.response.data.message
        )

      }
    }

  return (
    <DoctorLayout>

      <h1>
        Update Availability
      </h1>

      <form onSubmit={handleSubmit}>

        <input
          type='time'
          onChange={(e) =>
            setFormData({
              ...formData,
              availableFrom:
                e.target.value
            })
          }
        />

        <input
          type='time'
          onChange={(e) =>
            setFormData({
              ...formData,
              availableTo:
                e.target.value
            })
          }
        />

        <button type='submit'>
          Save
        </button>

      </form>

    </DoctorLayout>
  )
}

export default DoctorAvailability