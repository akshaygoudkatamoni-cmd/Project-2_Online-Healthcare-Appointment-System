import {
  useEffect,
  useState
} from 'react'

import toast from 'react-hot-toast'

import PatientLayout from '../../layouts/PatientLayout'

import {
  getProfileService,
  uploadProfileImageService
} from '../../services/profileService'

import {
  updateProfileService
} from '../../services/profileService'

function Profile() {

  const [profile, setProfile] = useState(null)

  const [image, setImage] = useState(null)

  const [formData, setFormData] = useState({
        name: '',
        phone: '',
        gender: '',
        dob: ''
    })

  const fetchProfile = async () => {
      try {

        const data =
          await getProfileService()

        setProfile(data.profile)

				setFormData({
					name: data.profile.name || '',
					phone: data.profile.phone || '',
					gender: data.profile.gender || '',
					dob: data.profile.dob
						? data.profile.dob.split('T')[0]
						: ''
				})

      } catch (error) {

        toast.error(
          error.response.data.message
        )

      }
    }

  const handleUpload = async () => {

      if (!image) {
        return toast.error(
          'Select an image'
        )
      }

      try {

        const formData =
          new FormData()

        formData.append(
          'image',
          image
        )

        const data =
          await uploadProfileImageService(
            formData
          )

        toast.success(data.message)

        fetchProfile()

      } catch (error) {

        toast.error(
          error.response.data.message
        )

      }
    }

	const handleUpdateProfile = async (e) => {
    e.preventDefault()

    try {

      const data =
        await updateProfileService(
          formData
        )

      toast.success(data.message)

      fetchProfile()

    } catch (error) {

      toast.error(
        error.response.data.message
      )

    }
	}

  useEffect(() => {
    fetchProfile()
  }, [])

  return (
    <PatientLayout>

      <h1>Profile</h1>

      {profile && (

        <div className='profile-card'>

          <img
            src={
              profile.profilePic ||
              'https://via.placeholder.com/150'
            }
            alt='profile'
            className='profile-image'
          />

          <h2>{profile.name}</h2>

          <p>{profile.email}</p>

        </div>

      )}

      <div
        style={{ marginTop: '20px' }}
      >

        <input
          type='file'
          onChange={(e) =>
            setImage(e.target.files[0])
          }
        />

        <button
          onClick={handleUpload}
        >
          Upload Image
        </button>

      </div>

			<form
				onSubmit={handleUpdateProfile}
				style={{ marginTop: '30px' }}
			>

				<input
					type='text'
					placeholder='Name'
					value={formData.name}
					onChange={(e) =>
						setFormData({
							...formData,
							name: e.target.value
						})
					}
				/>

				<input
					type='text'
					placeholder='Phone'
					value={formData.phone}
					onChange={(e) =>
						setFormData({
							...formData,
							phone: e.target.value
						})
					}
				/>

				<select
					value={formData.gender}
					onChange={(e) =>
						setFormData({
							...formData,
							gender: e.target.value
						})
					}
				>
					<option value=''>
						Select Gender
					</option>

					<option value='Male'>
						Male
					</option>

					<option value='Female'>
						Female
					</option>
				</select>

				<input
					type='date'
					value={formData.dob}
					onChange={(e) =>
						setFormData({
							...formData,
							dob: e.target.value
						})
					}
				/>

				<button type='submit'>
					Update Profile
				</button>

			</form>

    </PatientLayout>
  )
}

export default Profile