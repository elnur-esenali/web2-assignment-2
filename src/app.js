const express = require('express')

const app = express()

app.use(express.json())

const profileRoutes = require('./routes/profileRoutes')

app.use('/api/profiles', profileRoutes)

module.exports = app

