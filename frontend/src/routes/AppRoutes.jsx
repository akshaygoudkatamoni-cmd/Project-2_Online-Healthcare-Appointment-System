import { Routes, Route } from 'react-router-dom'

import Home from '../pages/public/Home'
import PatientLogin from '../pages/public/PatientLogin'
import PatientRegister from '../pages/public/PatientRegister'
import AdminLogin from '../pages/public/AdminLogin'
import AdminRegister from '../pages/public/AdminRegister'
import DoctorLogin from '../pages/public/DoctorLogin'
import OTPVerification from '../pages/public/OTPVerification'

import PatientDashboard from '../pages/patient/PatientDashboard'
import AdminDashboard from '../pages/admin/AdminDashboard'
import DoctorDashboard from '../pages/doctor/DoctorDashboard'

import AddDoctor from '../pages/admin/AddDoctor'

import Doctors from '../pages/admin/Doctors'

import BookAppointment from '../pages/patient/BookAppointment'

import ProtectedRoute from './ProtectedRoute'

import PatientHistory from '../pages/patient/PatientHistory'
import DoctorAppointments from '../pages/doctor/DoctorAppointments'

import CreatePrescription from '../pages/doctor/CreatePrescription'

import PatientPrescriptions from '../pages/patient/PatientPrescriptions'

import Profile from '../pages/patient/Profile'

import DoctorProfile from '../pages/doctor/DoctorProfile'

import AdminProfile from '../pages/admin/AdminProfile'

import ChatBotPage from '../pages/patient/ChatBotPage'

import DoctorAvailability from '../pages/doctor/DoctorAvailability'

import RemovedDoctors from '../pages/admin/RemovedDoctors'

function AppRoutes() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />

      <Route path='/patient/login' element={<PatientLogin />} />
      <Route path='/patient/register' element={<PatientRegister />} />

      <Route path='/admin/login' element={<AdminLogin />} />
			<Route path='/admin/register' element={<AdminRegister />}/>

      <Route path='/doctor/login' element={<DoctorLogin />} />

      <Route path='/verify-otp' element={<OTPVerification />} />

      <Route
        path='/patient/dashboard'
        element={
            <ProtectedRoute allowedRole='PATIENT'>
                <PatientDashboard />
            </ProtectedRoute>
        }
      />

      <Route
        path='/admin/dashboard'
        element={
          <ProtectedRoute allowedRole='ADMIN'>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path='/doctor/dashboard'
        element={
          <ProtectedRoute allowedRole='DOCTOR'>
            <DoctorDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path='/admin/add-doctor'
        element={
            <ProtectedRoute allowedRole='ADMIN'>
            <AddDoctor />
            </ProtectedRoute>
        }
      />

			<Route
				path='/admin/doctors'
				element={
						<ProtectedRoute allowedRole='ADMIN'>
						<Doctors />
						</ProtectedRoute>
				}
			/>

			<Route
				path='/patient/book-appointment'
				element={
					<ProtectedRoute allowedRole='PATIENT'>
						<BookAppointment />
					</ProtectedRoute>
				}
			/>

			<Route
				path='/patient/history'
				element={
					<ProtectedRoute allowedRole='PATIENT'>
						<PatientHistory />
					</ProtectedRoute>
				}
			/>

			<Route
				path='/doctor/appointments'
				element={
					<ProtectedRoute allowedRole='DOCTOR'>
						<DoctorAppointments />
					</ProtectedRoute>
				}
			/>

			<Route
				path='/doctor/create-prescription'
				element={
					<ProtectedRoute allowedRole='DOCTOR'>
						<CreatePrescription />
					</ProtectedRoute>
				}
			/>

			<Route
				path='/patient/prescriptions'
				element={
					<ProtectedRoute allowedRole='PATIENT'>
						<PatientPrescriptions />
					</ProtectedRoute>
				}
			/>

			<Route
				path='/patient/profile'
				element={
					<ProtectedRoute allowedRole='PATIENT'>
						<Profile />
					</ProtectedRoute>
				}
			/>

			<Route
				path='/patient/chatbot'
				element={
					<ProtectedRoute allowedRole='PATIENT'>
						<ChatBotPage />
					</ProtectedRoute>
				}
			/>

			<Route
				path='/doctor/profile'
				element={
					<ProtectedRoute allowedRole='DOCTOR'>
						<DoctorProfile />
					</ProtectedRoute>
				}
			/>

			<Route
				path='/admin/profile'
				element={
					<ProtectedRoute allowedRole='ADMIN'>
						<AdminProfile />
					</ProtectedRoute>
				}
			/>

			<Route
				path='/doctor/availability'
				element={
					<ProtectedRoute allowedRole='DOCTOR'>
						<DoctorAvailability />
					</ProtectedRoute>
				}
			/>

			<Route
				path='/admin/removed-doctors'
				element={
					<ProtectedRoute allowedRole='ADMIN'>
						<RemovedDoctors />
					</ProtectedRoute>
				}
			/>
    </Routes>
  )
}

export default AppRoutes