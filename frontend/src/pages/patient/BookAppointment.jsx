import { useState, useRef, useEffect } from 'react'
import toast from 'react-hot-toast'

import PatientLayout from '../../layouts/PatientLayout'

import {
  searchDoctorsService,
  bookAppointmentService
} from '../../services/appointmentService'

import { getAvailableSlotsService } from '../../services/appointmentService'

import {
  getCities,
  getSpecializations
} from '../../services/clinicService'

function BookAppointment() {

  const [searchData, setSearchData] = useState({
    city: '',
    specialization: ''
  })

  const [doctors, setDoctors] = useState([])

	const [cities, setCities] = useState([])

  const [specializations, setSpecializations] = useState([])

  const [selectedDate, setSelectedDate] = useState('')

	const [selectedDoctor, setSelectedDoctor] = useState(null)

	const [slots, setSlots] = useState([])

	const [selectedSlot, setSelectedSlot] = useState('')

	const slotsRef = useRef(null)

	const confirmBookingRef = useRef(null)

	useEffect(() => {fetchDropdownData()}, [])

	const fetchDropdownData = async () => {

    try {

      const cityData =
        await getCities()

      const specializationData =
        await getSpecializations()

      setCities(cityData.cities)

      setSpecializations(
        specializationData.specializations
      )

    } catch (error) {

      toast.error(
        'Failed to load filters'
      )

    }

  }

  const handleChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    })
  }

  const handleSearch = async (e) => {
    e.preventDefault()

    try {

      const data =
        await searchDoctorsService(
          searchData.city,
          searchData.specialization
        )

      setDoctors(data.doctors)

    } catch (error) {

      toast.error(error.response.data.message)

    }
  }

 const handleGetSlots = async (doctor) => {

		if (!selectedDate) {
			return toast.error(
				'Please select a date first'
			)
		}

		try {

			const data =
				await getAvailableSlotsService(
					doctor.id,
					selectedDate
				)

			setSlots(data.slots)

			setSelectedDoctor(doctor)

			setTimeout(() => {

  			slotsRef.current?.scrollIntoView({
    			behavior: 'smooth',
    			block: 'start'
  			})

			}, 200)

		} catch (error) {

			toast.error(error.response.data.message)

		}
	}

  const handleBook = async () => {

		try {

			const appointmentData = {
				doctorId: selectedDoctor.id,
				adminId: selectedDoctor.adminId,
				appointmentDate: selectedDate,
				appointmentTime: selectedSlot,
				symptoms: 'General Checkup'
			}

			const data =
				await bookAppointmentService(
					appointmentData
				)

			toast.success(data.message)

			setSelectedSlot('')
			setSlots([])

		} catch (error) {

			toast.error(error.response.data.message)

		}

	}

  return (
    <PatientLayout>

      <h1 className='patient-dashboard-title'>
				Book Appointment
			</h1>

      <form
				onSubmit={handleSearch}
				className='appointment-search-form'
			>

				<select
					name='city'
					value={searchData.city}
					onChange={handleChange}
				>

					<option value=''>
						Select City
					</option>

					{cities.map((city) => (

						<option
							key={city}
							value={city}
						>
							{city}
						</option>

					))}

				</select>

				<select
					name='specialization'
					value={
						searchData.specialization
					}

					onChange={handleChange}
				>

					<option value=''>
						Select Specialization
					</option>

					{specializations.map(
						(specialization) => (

							<option
								key={specialization}
								value={specialization}
							>
								{specialization}
							</option>

						)
					)}

				</select>

				<button
					type='submit'
					className='appointment-search-btn'
				>
					Search Doctors
				</button>

			</form>

			<div className='appointment-date-section'>

				<input
					type='date'
					className='appointment-date-input'
					onChange={(e) => {

						setSelectedDate(
							e.target.value
						)

						/* CLEAR OLD SLOTS */

						setSlots([])

						setSelectedSlot('')

						setSelectedDoctor(null)

					}}
				/>

			</div>

      <div className='appointment-doctor-grid'>

        {doctors.map((doctor) => (

          <div
						className='modern-doctor-card'
						key={doctor.id}
					>

						<div className='doctor-card-top'>

							<img
								src={
									doctor.profilePic ||
									'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
								}
								alt='doctor'
								className='doctor-profile-image'
							/>

							<div>

								<h3>
									Dr. {doctor.name}
								</h3>

								<p>
									{doctor.specialization}
								</p>

							</div>

						</div>

						<div className='doctor-card-details'>

							<p>
								<strong>Clinic:</strong>
								{' '}
								{doctor.admin.clinicName}
							</p>

							<p>
								<strong>City:</strong>
								{' '}
								{doctor.admin.city}
							</p>

							<p>
								<strong>Location:</strong>
								{' '}
								{doctor.admin.address}
							</p>

							<p>
								<strong>Experience:</strong>
								{' '}
								{doctor.experience || 0}
								{' '}
								years
							</p>

							<p>
								<strong>Fee:</strong>
								{' '}
								₹
								{doctor.consultationFee || 0}
							</p>

						</div>

						<button
							className='view-slots-btn'
							onClick={() =>
								handleGetSlots(doctor)
							}
						>
							View Slots
						</button>

					</div>

        ))}

      </div>

			{selectedDoctor && (

				<div ref={slotsRef}>

					<div style={{ marginTop: '30px' }}>

						<h2>
							Available Slots for
							{' '}
							{selectedDoctor.name}
						</h2>

						<div className='modern-slots-container'>

							{slots.map((slot) => (

								<button
									key={slot}
									className={
										selectedSlot === slot
											? 'modern-slot-btn active-modern-slot'
											: 'modern-slot-btn'
									}
									onClick={() => {
										setSelectedSlot(slot)

										setTimeout(() => {

											confirmBookingRef.current?.scrollIntoView({
												behavior: 'smooth',
												block: 'center'
											})

										}, 150)
									}
									}
								>
									{slot}
								</button>

							))}

						</div>

						{selectedSlot && (

							<div ref={confirmBookingRef}>

								<button
									className='confirm-booking-btn'
									onClick={handleBook}
								>
									Confirm Booking
								</button>

							</div>

						)}

					</div>

				</div>

			)}

    </PatientLayout>
  )
}

export default BookAppointment