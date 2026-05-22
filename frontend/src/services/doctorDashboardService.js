import axiosInstance from './axiosInstance'

export const getDoctorDashboardStats = async () => {

    const response =
      await axiosInstance.get(
        '/doctors/dashboard-stats'
      )

    return response.data
}