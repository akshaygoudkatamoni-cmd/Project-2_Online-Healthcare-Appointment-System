import axiosInstance
from './axiosInstance'

export const getCities = async () => {

    const response =
      await axiosInstance.get(
        '/clinics/cities'
      )

    return response.data
}

export const getSpecializations = async () => {

    const response =
      await axiosInstance.get(
        '/clinics/specializations'
      )

    return response.data
}