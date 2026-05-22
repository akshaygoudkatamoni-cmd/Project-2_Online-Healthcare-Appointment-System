import {
  Link,
  useLocation
} from 'react-router-dom'

import {
  FaHome,
  FaCalendarAlt,
  FaUser,
  FaFileMedical,
  FaClock,
  FaSignOutAlt
} from 'react-icons/fa'

import {
  useAuth
} from '../../context/AuthContext'

function DoctorSidebar() {

  const location = useLocation()

  const { logout } = useAuth()

  const links = [
    {
      name: 'Dashboard',
      path: '/doctor/dashboard',
      icon: <FaHome />
    },

    {
      name: 'Appointments',
      path: '/doctor/appointments',
      icon: <FaCalendarAlt />
    },

    {
      name: 'Availability',
      path: '/doctor/availability',
      icon: <FaClock />
    },

    {
      name: 'Prescription',
      path: '/doctor/create-prescription',
      icon: <FaFileMedical />
    },

    {
      name: 'Profile',
      path: '/doctor/profile',
      icon: <FaUser />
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

export default DoctorSidebar