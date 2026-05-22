import {
  Link,
  useLocation
} from 'react-router-dom'

import {
  FaHome,
  FaUserMd,
  FaHospital,
  FaUserPlus,
  FaSignOutAlt,
  FaUserSlash
} from 'react-icons/fa'

import {
  useAuth
} from '../../context/AuthContext'

function AdminSidebar() {

  const location = useLocation()

  const { logout } = useAuth()

  const links = [
    {
      name: 'Dashboard',
      path: '/admin/dashboard',
      icon: <FaHome />
    },

    {
      name: 'Doctors',
      path: '/admin/doctors',
      icon: <FaUserMd />
    },

    {
      name: 'Add Doctor',
      path: '/admin/add-doctor',
      icon: <FaUserPlus />
    },

    {
      name: 'Removed Doctors',
      path: '/admin/removed-doctors',
      icon: <FaUserSlash />
    },

    {
      name: 'Clinic Profile',
      path: '/admin/profile',
      icon: <FaHospital />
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

export default AdminSidebar