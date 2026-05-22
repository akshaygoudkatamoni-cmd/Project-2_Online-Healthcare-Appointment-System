import {
  useEffect,
  useState
} from 'react'

import toast from 'react-hot-toast'

import PatientLayout
from '../../layouts/PatientLayout'

import {
  getPatientPrescriptionsService
} from '../../services/prescriptionService'

import {
  downloadPrescriptionService
} from '../../services/prescriptionService'

function PatientPrescriptions() {

  const [prescriptions, setPrescriptions] =
    useState([])

  const fetchPrescriptions =
    async () => {
      try {

        const data =
          await getPatientPrescriptionsService()

        setPrescriptions(
          data.prescriptions
        )

      } catch (error) {

        toast.error(
          error.response.data.message
        )

      }
    }

  useEffect(() => {
    fetchPrescriptions()
  }, [])

  return (
    <PatientLayout>

      <h1>Prescriptions</h1>

      <div className='doctor-grid'>

        {prescriptions.map(
          (prescription) => (

            <div
              className='doctor-card'
              key={prescription.id}
            >

              <h3>
                {prescription.doctor.name}
              </h3>

              <p>
                Medicines:
              </p>

              <p>
                {prescription.medicines}
              </p>

              <p>
                Instructions:
              </p>

              <p>
                {prescription.instructions}
              </p>

              <button
                onClick={() =>
                    downloadPrescriptionService(
                    prescription.id
                    )
                }
              >
                Download PDF
              </button>

            </div>

          )
        )}

      </div>

    </PatientLayout>
  )
}

export default PatientPrescriptions