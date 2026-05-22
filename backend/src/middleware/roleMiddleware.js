export const verifyAdmin = (req, res, next) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({
      success: false,
      message: 'Admin access only'
    })
  }

  next()
}

export const verifyDoctor = (req, res, next) => {
  if (req.user.role !== 'DOCTOR') {
    return res.status(403).json({
      success: false,
      message: 'Doctor access only'
    })
  }

  next()
}

export const verifyPatient = (req, res, next) => {
  if (req.user.role !== 'PATIENT') {
    return res.status(403).json({
      success: false,
      message: 'Patient access only'
    })
  }

  next()
}