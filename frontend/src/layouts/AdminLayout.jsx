import { useState } from 'react'

import {
  FaBars,
  FaTimes
} from 'react-icons/fa'

import AdminSidebar
from '../components/sidebar/AdminSidebar'

import {
  useAuth
} from '../context/AuthContext'

function AdminLayout({
  children
}) {

  const { user } = useAuth()

  const [sidebarOpen, setSidebarOpen] =
    useState(false)

  return (
    <div className='mobile-dashboard-layout'>

      {/* OVERLAY */}

      {sidebarOpen && (

        <div
          className='sidebar-overlay'
          onClick={() =>
            setSidebarOpen(false)
          }
        ></div>

      )}

      {/* SIDEBAR */}

      <div
        className={
          sidebarOpen
            ? 'mobile-sidebar open-sidebar'
            : 'mobile-sidebar'
        }
      >

        <div className='sidebar-top'>

          <h2>
            Admin
            <br />
            Panel
          </h2>

          <button
            className='close-sidebar-btn'
            onClick={() =>
              setSidebarOpen(false)
            }
          >

            <FaTimes />

          </button>

        </div>

        <AdminSidebar />

      </div>

      {/* MAIN */}

      <div className='mobile-dashboard-main'>

        <div className='mobile-topbar'>

          <div className='topbar-left'>

            <button
              className='menu-btn'
              onClick={() =>
                setSidebarOpen(true)
              }
            >

              <FaBars />

            </button>

            <img
              src={
                user?.profilePic || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
              }
              alt='profile'
              className='topbar-profile-image'
            />

            <div>

              <h3>
                {user?.ownerName}
              </h3>

              <p>Admin</p>

            </div>

          </div>

        </div>

        <div className='mobile-dashboard-content'>

          {children}

        </div>

      </div>

    </div>
  )
}

export default AdminLayout