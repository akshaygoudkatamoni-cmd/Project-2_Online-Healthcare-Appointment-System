import { useState } from 'react'

import {
  FaBars,
  FaTimes
} from 'react-icons/fa'

import Sidebar
from '../components/sidebar/Sidebar'

import {
  useAuth
} from '../context/AuthContext'

function PatientLayout({
  children
}) {

  const { user } = useAuth()

  const [sidebarOpen, setSidebarOpen] =
    useState(false)

  return (
    <div className='mobile-dashboard-layout'>

      {/* MOBILE SIDEBAR OVERLAY */}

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
            HealthCare
            <br />
            Appointment System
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

        <Sidebar />

      </div>

      {/* MAIN */}

      <div className='mobile-dashboard-main'>

        {/* TOPBAR */}

        <div className='mobile-topbar'>

          {/* LEFT */}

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
                {user?.name}
              </h3>

              <p>Patient</p>

            </div>

          </div>

        </div>

        {/* CONTENT */}

        <div className='mobile-dashboard-content'>

          {children}

        </div>

      </div>

    </div>
  )
}

export default PatientLayout