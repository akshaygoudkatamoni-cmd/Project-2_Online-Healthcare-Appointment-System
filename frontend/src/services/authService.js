import axiosInstance from './axiosInstance'

export const patientRegister = async (data) => {
  const response = await axiosInstance.post('/auth/patient/register', data)
  return response.data
}

export const patientLogin = async (data) => {
  const response = await axiosInstance.post('/auth/patient/login', data)
  return response.data
}

export const adminRegister = async (data) => {
  const response = await axiosInstance.post('/auth/admin/register', data)
  return response.data
}

export const adminLogin = async (data) => {
  const response = await axiosInstance.post('/auth/admin/login', data)
  return response.data
}

export const doctorLogin = async (data) => {
  const response = await axiosInstance.post('/auth/doctor/login', data)
  return response.data
}

export const verifyOTP = async (data) => {
  const response = await axiosInstance.post('/auth/verify-otp', data)
  return response.data
}