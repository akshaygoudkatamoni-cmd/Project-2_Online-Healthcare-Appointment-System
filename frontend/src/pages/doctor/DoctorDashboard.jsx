import {
  useEffect,
  useState
} from 'react'

import toast
from 'react-hot-toast'

import DoctorLayout
from '../../layouts/DoctorLayout'

import {
  getDoctorDashboardStats
} from '../../services/doctorDashboardService'

function DoctorDashboard() {

  const [stats, setStats] =
    useState({
      todayAppointments: 0,
      totalPatients: 0
    })

  const [loading, setLoading] =
    useState(true)

  const fetchStats =
    async () => {

      try {

        const data =
          await getDoctorDashboardStats()

        setStats(data.stats)

      } catch (error) {

        toast.error(
          error.response?.data?.message ||
          'Failed to load dashboard'
        )

      } finally {

        setLoading(false)

      }

    }

  useEffect(() => {

    fetchStats()

  }, [])

  const cards = [

    {
      title:
        'Today Appointments',

      value:
        stats.todayAppointments
    },

    {
      title:
        'Patients Viewed',

      value:
        stats.totalPatients
    }

  ]

  return (
    <DoctorLayout>

      <div>

        <h1 className='patient-dashboard-title'>
          Doctor Dashboard
        </h1>

        <div className='patient-dashboard-cards'>

          {cards.map((card, index) => (

            <div
              key={index}
              className='patient-dashboard-card'
            >

              <h3>
                {card.title}
              </h3>

              <h1>

                {loading
                  ? '...'
                  : card.value
                }

              </h1>

            </div>

          ))}

        </div>

      </div>

    </DoctorLayout>
  )
}

export default DoctorDashboard