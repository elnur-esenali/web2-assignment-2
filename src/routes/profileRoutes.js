const express = require('express')
const profileController = require('../controllers/profileController')

const router = express.Router()

router.get('/', profileController.getAllProfiles)

router.get('/:id', profileController.getProfileById)

module.exports = router
