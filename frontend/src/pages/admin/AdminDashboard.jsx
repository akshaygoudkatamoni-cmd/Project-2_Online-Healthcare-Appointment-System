import {
  useEffect,
  useState
} from 'react'

import toast from 'react-hot-toast'

import AdminLayout from '../../layouts/AdminLayout'

import AnalyticsCard from '../../components/cards/AnalyticsCard'

import {
  getAnalyticsService
} from '../../services/adminService'

function AdminDashboard() {

  const [analytics, setAnalytics] =
    useState(null)

  const fetchAnalytics =
    async () => {
      try {

        const data =
          await getAnalyticsService()

        setAnalytics(data.analytics)

      } catch (error) {

        toast.error(
          error.response.data.message
        )

      }
    }

  useEffect(() => {
    fetchAnalytics()
  }, [])

  return (
    <AdminLayout>

      <h1>Admin Dashboard</h1>

      {analytics && (

        <div className='analytics-grid'>

          <AnalyticsCard
            title='Doctors'
            value={
              analytics.totalDoctors
            }
          />

          <AnalyticsCard
            title='Appointments'
            value={
              analytics.totalAppointments
            }
          />

          <AnalyticsCard
            title='Completed'
            value={
              analytics.completedAppointments
            }
          />

          <AnalyticsCard
            title='Pending'
            value={
              analytics.pendingAppointments
            }
          />

          <AnalyticsCard
            title='Today'
            value={
              analytics.todayAppointments
            }
          />

        </div>

      )}

    </AdminLayout>
  )
}

export default AdminDashboard