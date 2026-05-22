import axiosInstance from './axiosInstance'

export const addDoctorService = async (data) => {
  const response = await axiosInstance.post(
    '/admin/add-doctor',
    data
  )

  return response.data
}

export const getDoctorsService = async () => {
  const response = await axiosInstance.get(
    '/admin/doctors'
  )

  return response.data
}

export const deleteDoctorService = async (doctorId) => {
  const response = await axiosInstance.delete(
    `/admin/doctor/${doctorId}`
  )

  return response.data
}

export const getAnalyticsService = async () => {

    const response =
      await axiosInstance.get(
        '/admin/analytics'
      )

    return response.data
}

export const getRemovedDoctorsService = async () => {

    const response =
      await axiosInstance.get(
        '/admin/removed-doctors'
      )

    return response.data
}

export const rejoinDoctorService = async (doctorId) => {

    const response =
      await axiosInstance.patch(
        `/admin/rejoin-doctor/${doctorId}`
      )

    return response.data
}