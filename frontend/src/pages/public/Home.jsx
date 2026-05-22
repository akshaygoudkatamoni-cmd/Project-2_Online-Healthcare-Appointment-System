import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className='home-page'>

      {/* Navbar */}

      <nav className='home-navbar'>

        <div className='home-logo'>
          <h2>
            HealthCare Appointment System
          </h2>
        </div>

        <div className='home-nav-buttons'>

          <Link to='/patient/login'>
            <button className='outline-btn'>
              Login
            </button>
          </Link>

          <Link to='/patient/register'>
            <button className='primary-btn'>
              Sign Up
            </button>
          </Link>

        </div>

      </nav>

      {/* Hero Section */}

      <section className='hero-section'>

        <div className='hero-left'>

          <h1>
            Easy Healthcare
            <br />
            Appointment Booking
          </h1>

          <p>
            Book appointments with trusted
            clinics and doctors easily.
            Manage appointments, prescriptions,
            and healthcare services in one place.
          </p>

          <div className='hero-buttons'>

            <Link to='/patient/register'>
              <button className='primary-btn'>
                Get Started
              </button>
            </Link>

            <Link to='/patient/login'>
              <button className='outline-btn'>
                Login
              </button>
            </Link>

          </div>

        </div>

        <div className='hero-right'>

          <div className='hero-card'>

            <h3>
              ✔ Book Appointments
            </h3>

            <h3>
              ✔ View Prescriptions
            </h3>

            <h3>
              ✔ Doctor Availability
            </h3>

            <h3>
              ✔ Healthcare Assistance
            </h3>

          </div>

        </div>

      </section>

      {/* Services */}

      <section className='services-section'>

        <h2>
          Our Services
        </h2>

        <div className='services-grid'>

          <div className='service-card'>

            <h3>
              Appointment Booking
            </h3>

            <p>
              Book appointments with clinics
              and doctors quickly.
            </p>

          </div>

          <div className='service-card'>

            <h3>
              Prescription Management
            </h3>

            <p>
              Download and manage medical
              prescriptions online.
            </p>

          </div>

          <div className='service-card'>

            <h3>
              Doctor Availability
            </h3>

            <p>
              View doctor schedules and
              available appointment slots.
            </p>

          </div>

          <div className='service-card'>

            <h3>
              Health Assistant
            </h3>

            <p>
              Get healthcare guidance using
              our chatbot assistant.
            </p>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Home