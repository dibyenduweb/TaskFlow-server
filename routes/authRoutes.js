const express = require('express')
const router = express.Router()
const admin = require('../config/firebaseConfig')

router.post('/verify-token', async (req, res) => {
  try {
    const { token } = req.body
    const decodedToken = await admin.auth().verifyIdToken(token)
    res.json({ uid: decodedToken.uid, email: decodedToken.email })
  } catch (error) {
    res.status(401).json({ message: 'Unauthorized' })
  }
})

module.exports = router