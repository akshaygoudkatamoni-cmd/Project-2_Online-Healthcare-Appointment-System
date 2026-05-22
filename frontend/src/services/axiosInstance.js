import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`
    || 'http://localhost:5000/api',

  withCredentials: true
})

axiosInstance.interceptors.response.use(

  (response) => response,

  (error) => {

    if (
      error.response &&
      error.response.status === 401
    ) {

      localStorage.removeItem('user')

      window.location.href = '/'
    }

    return Promise.reject(error)
  }
)

export default axiosInstance