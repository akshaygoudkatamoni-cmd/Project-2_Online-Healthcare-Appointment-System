import {
  useEffect,
  useState
} from 'react'

import toast from 'react-hot-toast'

import AdminLayout
from '../../layouts/AdminLayout'

import {
  getProfileService,
  uploadProfileImageService
} from '../../services/profileService'

function AdminProfile() {

  const [profile, setProfile] =
    useState(null)

  const [image, setImage] =
    useState(null)

  const fetchProfile =
    async () => {
      try {

        const data =
          await getProfileService()

        setProfile(data.profile)

      } catch (error) {

        toast.error(
          error.response.data.message
        )

      }
    }

  const handleUpload =
    async () => {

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

  useEffect(() => {
    fetchProfile()
  }, [])

  return (
    <AdminLayout>

      <h1>Clinic Profile</h1>

      {profile && (

        <div className='profile-card'>

          <img
            src={
              profile.clinicImage ||
              'https://via.placeholder.com/150'
            }
            alt='profile'
            className='profile-image'
          />

          <h2>
            {profile.clinicName}
          </h2>

          <p>{profile.email}</p>

          <p>{profile.city}</p>

        </div>

      )}

      <input
        type='file'
        onChange={(e) =>
          setImage(e.target.files[0])
        }
      />

      <button onClick={handleUpload}>
        Upload
      </button>

    </AdminLayout>
  )
}

export default AdminProfile