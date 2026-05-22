import { useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'

import toast from 'react-hot-toast'

import { FaEye, FaEyeSlash } from 'react-icons/fa'

import {
  patientLogin
} from '../../services/authService'

import {
  useAuth
} from '../../context/AuthContext'

import doctorLoginImage from '../../assets/images/sign-in-image.png'
import validateEmail from '../../utils/validateEmail'

function PatientLogin() {

  const navigate = useNavigate()

  const { login } = useAuth()

  const [formData, setFormData] =
    useState({
      email: '',
      password: ''
    })

    const [showPassword, setShowPassword] = useState(false)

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

        if (
            !validateEmail(formData.email)
        ) {
            return toast.error('Enter a valid email')
        }

        const data = await patientLogin(formData)

        login(data.user)

        toast.success(data.message)

        navigate('/patient/dashboard')

      } catch (error) {

        toast.error(
          error.response.data.message
        )

      }
    }

  return (
    <div className='auth-page'>

      <div className='auth-card'>

        {/* Top Shape */}

        <div className='auth-top-shape'></div>

        {/* Image */}

        <div className='auth-image-section'>

          <img
            src={doctorLoginImage}
            alt='doctor'
          />

        </div>

        {/* Heading */}

        <h2 className='auth-title'>
          User Login
        </h2>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className='auth-form'
        >

          <div className='input-group'>

            <label>Email</label>

            <input
              type='email'
              name='email'
              placeholder='Enter your email'
              value={formData.email}
              onChange={handleChange}
            />

          </div>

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
                placeholder='Enter your password'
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

          <button
            type='submit'
            className='auth-btn'
          >
            Login
          </button>

        </form>

        {/* Footer */}

        <p className='auth-footer-text'>

          Don&apos;t have an account?

          <Link to='/patient/register'>
            Sign Up
          </Link>

        </p>

        {/* Bottom Decoration */}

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

export default PatientLogin