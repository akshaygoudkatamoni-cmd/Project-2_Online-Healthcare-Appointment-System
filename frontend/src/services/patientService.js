import axiosInstance
from './axiosInstance'

export const getDashboardStats =
  async () => {

    const response =
      await axiosInstance.get(
        '/patient/dashboard-stats'
      )

    return response.data
}