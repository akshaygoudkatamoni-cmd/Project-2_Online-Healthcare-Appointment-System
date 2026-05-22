import { useState } from 'react'

import {
  useNavigate,
  Link
} from 'react-router-dom'

import toast from 'react-hot-toast'

import {
  FaEye,
  FaEyeSlash
} from 'react-icons/fa'

import {
  adminLogin
} from '../../services/authService'

import {
  useAuth
} from '../../context/AuthContext'

import hospitalAdminImage from '../../assets/images/hospital-admin.jpg'
import validateEmail from '../../utils/validateEmail'

function AdminLogin() {

  const navigate = useNavigate()

  const { login } = useAuth()

  const [formData, setFormData] =
    useState({
      email: '',
      password: ''
    })

  const [showPassword, setShowPassword] =
    useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    })
  }

  const handleSubmit =
    async (e) => {

      e.preventDefault()

      try {

        if (!validateEmail(formData.email)) {
        return toast.error('Enter a valid email')
        }

        const data = await adminLogin(formData)

        login(data.admin)

        toast.success(data.message)

        navigate('/admin/dashboard')

      } catch (error) {

        toast.error(
          error.response.data.message
        )

      }
    }

  return (
    <div className='auth-page'>

      <div className='auth-card'>

        <div className='auth-top-shape'></div>

        {/* Image */}

        <div className='auth-image-section'>

          <img
            src={hospitalAdminImage}
            alt='hospital'
          />

        </div>

        {/* Title */}

        <h2 className='auth-title'>
          Admin Login
        </h2>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className='auth-form'
        >

          {/* Email */}

          <div className='input-group'>

            <label>Email</label>

            <input
              type='email'
              name='email'
              placeholder='Enter admin email'
              value={formData.email}
              onChange={handleChange}
            />

          </div>

          {/* Password */}

          <div className='input-group'>

            <label>Password</label>

            <div className='password-input-container'>

              <input
                type={
                  showPassword
                    ? 'text'
                    : 'password'
                }
                name='password'
                placeholder='Enter password'
                value={formData.password}
                onChange={handleChange}
              />

              <span
                className='password-toggle-icon'
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              >

                {showPassword
                  ? <FaEyeSlash />
                  : <FaEye />
                }

              </span>

            </div>

          </div>

          {/* Button */}

          <button
            type='submit'
            className='auth-btn'
          >
            Login
          </button>

        </form>

        {/* Footer */}

        <p className='auth-footer-text'>

          New clinic owner?

          <Link to='/admin/register'>
            Register
          </Link>

        </p>

        {/* Bottom Design */}

        <div className='auth-bottom-design'>

          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>

        </div>

      </div>

    </div>
  )
}

export default AdminLogin