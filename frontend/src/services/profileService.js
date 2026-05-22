import axiosInstance
from './axiosInstance'

export const uploadProfileImageService =
  async (formData) => {

    const response =
      await axiosInstance.post(
        '/profile/upload-image',
        formData,
        {
          headers: {
            'Content-Type':
              'multipart/form-data'
          }
        }
      )

    return response.data
}

export const getProfileService =
  async () => {

    const response =
      await axiosInstance.get(
        '/profile'
      )

    return response.data
}

export const updateProfileService =
  async (data) => {

    const response =
      await axiosInstance.put(
        '/profile',
        data
      )

    return response.data
}