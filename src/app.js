const express = require('express')

const app = express()

app.use(express.json())

const profileRoutes = require('./routes/profileRoutes')

app.use('/api/profiles', profileRoutes)

app.use((req, res, next) => {
    return res.status(404).json({ error: 'Route not found' })
})

app.use((err, req, res, next) => {
    console.error(err)

    const status = err.status || 500

    if (status === 400){
        return res.status(400).json({ error: 'Invalid request data' })
    }

    res.status(status).json({ error: status >= 500 ? 'Internal Server Error' : err.message })
})


module.exports = app

