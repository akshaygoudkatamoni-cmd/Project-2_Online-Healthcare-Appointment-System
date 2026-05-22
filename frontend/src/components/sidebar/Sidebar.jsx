import {
  Link,
  useLocation
} from 'react-router-dom'

import {
  FaHome,
  FaCalendarCheck,
  FaHistory,
  FaUser,
  FaFileMedical,
  FaRobot,
  FaSignOutAlt
} from 'react-icons/fa'

import {
  useAuth
} from '../../context/AuthContext'

function Sidebar() {

  const location = useLocation()

  const { logout } = useAuth()

  const links = [
    {
      name: 'Dashboard',
      path: '/patient/dashboard',
      icon: <FaHome />
    },

    {
      name: 'Book Appointment',
      path: '/patient/book-appointment',
      icon: <FaCalendarCheck />
    },

    {
      name: 'History',
      path: '/patient/history',
      icon: <FaHistory />
    },

    {
      name: 'Profile',
      path: '/patient/profile',
      icon: <FaUser />
    },

    {
      name: 'Prescriptions',
      path: '/patient/prescriptions',
      icon: <FaFileMedical />
    },

    {
      name: 'ChatBot',
      path: '/patient/chatbot',
      icon: <FaRobot />
    }
  ]

  return (
    <div className='sidebar-links-container'>

      {links.map((link) => (

        <Link
          key={link.path}
          to={link.path}
          className={
            location.pathname === link.path
              ? 'mobile-sidebar-link active-mobile-link'
              : 'mobile-sidebar-link'
          }
        >

          <span>
            {link.icon}
          </span>

          {link.name}

        </Link>

      ))}

      <button
        className='sidebar-logout-btn'
        onClick={logout}
      >

        <FaSignOutAlt />

        Logout

      </button>

    </div>
  )
}

export default Sidebar