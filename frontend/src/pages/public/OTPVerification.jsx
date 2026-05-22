import { useState } from 'react'

import {
  useNavigate,
  useLocation
} from 'react-router-dom'

import toast from 'react-hot-toast'

import otpImage from '../../assets/images/sign-in-image.png'

import {
  verifyOTP
} from '../../services/authService'

function OTPVerification() {

  const navigate = useNavigate()

  const location = useLocation()

  const [otp, setOtp] =
    useState('')

  const handleSubmit =
    async (e) => {

      e.preventDefault()

      try {

        const data =
            await verifyOTP({
                otp,

                tempToken:
                    localStorage.getItem(
                    'tempToken'
                    )
            })

        toast.success(data.message)

        localStorage.removeItem(
            'tempToken'
        )

        if (location.state?.role === 'ADMIN') {

            navigate('/admin/login')

        } else {

            navigate('/patient/login')

        }

      } catch (error) {

        toast.error(
          error.response?.data?.message || 'Something went wrong'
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
            src={otpImage}
            alt='otp'
          />

        </div>

        {/* Title */}

        <h2 className='auth-title'>
          OTP Verification
        </h2>

        <p className='otp-description'>

          Enter the OTP sent to your
          registered email address.

        </p>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className='auth-form'
        >

          <div className='input-group'>

            <label>OTP Code</label>

            <input
              type='text'
              placeholder='Enter OTP'
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value)
              }
              maxLength={6}
              className='otp-input'
            />

          </div>

          <button
            type='submit'
            className='auth-btn'
          >
            Verify OTP
          </button>

        </form>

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

export default OTPVerification