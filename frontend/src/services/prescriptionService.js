import axiosInstance from './axiosInstance'

import toast from 'react-hot-toast'

export const createPrescriptionService =
  async (data) => {

    const response =
      await axiosInstance.post(
        '/prescriptions',
        data
      )

    return response.data
}

export const getPatientPrescriptionsService =
  async () => {

    const response =
      await axiosInstance.get(
        '/prescriptions/patient'
      )

    return response.data
}

export const downloadPrescriptionService =
  async (prescriptionId) => {

    window.location.href =
      `${import.meta.env.VITE_API_URL}/api/prescriptions/download/${prescriptionId}`

    toast.success('Download Successful')
}