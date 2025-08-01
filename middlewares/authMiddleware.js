const admin = require('../config/firebaseConfig')

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    const token = authHeader.split(' ')[1]
    const decodedToken = await admin.auth().verifyIdToken(token)
    req.user = { 
      uid: decodedToken.uid, 
      email: decodedToken.email 
    }
    next()
  } catch (error) {
    console.error('Error verifying token:', error)
    res.status(401).json({ message: 'Unauthorized' })
  }
}

module.exports = authMiddleware