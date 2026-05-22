import {
  useEffect,
  useState
} from 'react'

import toast
from 'react-hot-toast'

import PatientLayout
from '../../layouts/PatientLayout'

import {
  getDashboardStats
} from '../../services/patientService'

function PatientDashboard() {

  const [stats, setStats] =
    useState({
      appointments: 0,
      doctorsConsulted: 0,
      prescriptions: 0,
      upcoming: 0
    })

  const [loading, setLoading] =
    useState(true)

  const fetchStats =
    async () => {

      try {

        const data =
          await getDashboardStats()

        setStats(data.stats)

      } catch (error) {

        toast.error(
          error.response?.data?.message || 'Failed to load dashboard'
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
      title: 'Appointments',
      value:
        stats.appointments
    },

    {
      title: 'Doctors Consulted',
      value:
        stats.doctorsConsulted
    },

    {
      title: 'Prescriptions',
      value:
        stats.prescriptions
    },

    {
      title: 'Upcoming',
      value:
        stats.upcoming
    }
  ]

  return (
    <PatientLayout>

      <div>

        <h1 className='patient-dashboard-title'>
          Dashboard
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

    </PatientLayout>
  )
}

export default PatientDashboard