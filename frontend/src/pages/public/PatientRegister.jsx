import { useState } from 'react'

import {
  Link,
  useNavigate
} from 'react-router-dom'

import toast from 'react-hot-toast'

import {
  FaEye,
  FaEyeSlash
} from 'react-icons/fa'

import {
  patientRegister
} from '../../services/authService'

import doctorSignupImage from '../../assets/images/sign-in-image.png'
import validateEmail from '../../utils/validateEmail'

function PatientRegister() {

  const navigate = useNavigate()

  const [formData, setFormData] =
    useState({
      name: '',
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

  const handleSubmit = async (e) => {

      e.preventDefault()

      try {

        if (!validateEmail(formData.email)) {
        return toast.error('Enter a valid email')
        }

        const data = await patientRegister(formData)

        toast.success(data.message)

        localStorage.setItem(
            'tempToken',
            data.tempToken
        )

        navigate('/verify-otp',{
            state: {
                role: 'PATIENT'
            }
        })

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
            src={doctorSignupImage}
            alt='signup'
          />

        </div>

        {/* Heading */}

        <h2 className='auth-title'>
          User Sign Up
        </h2>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className='auth-form'
        >

          {/* Name */}

          <div className='input-group'>

            <label>Full Name</label>

            <input
              type='text'
              name='name'
              placeholder='Enter your full name'
              value={formData.name}
              onChange={handleChange}
            />

          </div>

          {/* Email */}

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
                placeholder='Create password'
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

          {/* Submit */}

          <button
            type='submit'
            className='auth-btn'
          >
            Create Account
          </button>

        </form>

        {/* Footer */}

        <p className='auth-footer-text'>

          Already have an account?

          <Link to='/patient/login'>
            Login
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

export default PatientRegister