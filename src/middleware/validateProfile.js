function validateProfile(req, res, next){
    const { name, email, profession, biography } = req.body || {}
    const fields = [name, email, profession, biography]

    if (fields.some(field => typeof field !== 'string' || !field.trim())){
        return res.status(400).json({ error: 'All fields are required' })
    }

    next()

}

module.exports = { validateProfile }
