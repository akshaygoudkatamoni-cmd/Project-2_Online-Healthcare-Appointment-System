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
  adminRegister
} from '../../services/authService'

import hospitalAdminImage from '../../assets/images/hospital-admin.jpg'
import validateEmail from '../../utils/validateEmail'

function AdminRegister() {

  const navigate = useNavigate()

  const [showPassword, setShowPassword] =
    useState(false)

  const [formData, setFormData] =
    useState({
      ownerName: '',
      clinicName: '',
      email: '',
      password: '',
      city: '',
      address: '',
      phone: ''
    })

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

        const data = await adminRegister(formData)

        toast.success(data.message)

        localStorage.setItem(
            'tempToken',
            data.tempToken
        )

        navigate('/verify-otp', {
            state: {
                role: 'ADMIN'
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
          Admin Sign Up
        </h2>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className='auth-form'
        >

          <div className='input-group'>
            <label>Owner Name</label>

            <input
              type='text'
              name='ownerName'
              placeholder='Clinic owner name'
              onChange={handleChange}
            />
          </div>

          <div className='input-group'>
            <label>Clinic Name</label>

            <input
              type='text'
              name='clinicName'
              placeholder='Clinic name'
              onChange={handleChange}
            />
          </div>

          <div className='input-group'>
            <label>Email</label>

            <input
              type='email'
              name='email'
              placeholder='Clinic email'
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
                placeholder='Create password'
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

          <div className='input-group'>
            <label>City</label>

            <input
              type='text'
              name='city'
              placeholder='Enter city'
              onChange={handleChange}
            />
          </div>

          <div className='input-group'>
            <label>Address</label>

            <input
              type='text'
              name='address'
              placeholder='Clinic address'
              onChange={handleChange}
            />
          </div>

          <div className='input-group'>
            <label>Phone</label>

            <input
              type='text'
              name='phone'
              placeholder='Phone number'
              onChange={handleChange}
            />
          </div>

          <button
            type='submit'
            className='auth-btn'
          >
            Create Clinic Account
          </button>

        </form>

        {/* Footer */}

        <p className='auth-footer-text'>

          Already registered?

          <Link to='/admin/login'>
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

export default AdminRegister