import axiosInstance from './axiosInstance'

export const searchDoctorsService = async (
  city,
  specialization
) => {

  const response = await axiosInstance.get(
      `/appointments/search-doctors?city=${city}&specialization=${specialization}`
    )

  return response.data
}

export const bookAppointmentService = async (data) => {

  const response =
    await axiosInstance.post(
      '/appointments/book',
      data
    )

  return response.data
}

export const getAvailableSlotsService = async (doctorId, date) => {

    const response =
      await axiosInstance.get(
        `/appointments/slots?doctorId=${doctorId}&date=${date}`
      )

    return response.data
}

export const getPatientAppointmentsService = async () => {

    const response =
      await axiosInstance.get(
        '/appointments/patient'
      )

    return response.data
}

export const getDoctorAppointmentsService = async () => {

    const response =
      await axiosInstance.get(
        '/appointments/doctor'
      )

    return response.data
}

export const updateAppointmentStatusService = async (
    appointmentId,
    status
  ) => {

    const response =
      await axiosInstance.put(
        `/appointments/status/${appointmentId}`,
        { status }
      )

    return response.data
}

export const cancelAppointmentService = async (appointmentId) => {

    const response =
      await axiosInstance.patch(
        `/appointments/cancel/${appointmentId}`
      )

    return response.data
}