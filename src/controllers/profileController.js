const profileModel = require('../models/profileModel')

function getAllProfiles(req, res){
    const profiles = profileModel.getAllProfiles()
    res.status(200).json(profiles)
}



function getProfileById(req, res){
    const id = Number(req.params.id)
    const profile = profileModel.getProfileById(id)

    if(!profile){
        return res.status(404).json({error: "Profile not found"})
    }

    res.status(200).json(profile)
}

function createProfile(req, res){
    const profile = profileModel.createProfile(req.body)
    res.status(201).json(profile)
}

function updateProfile(req, res){
    const id = Number(req.params.id)
    const profile = profileModel.updateProfile(id, req.body)

    if (!profile){
        return res.status(404).json({ error: 'Profile not found' })
    }

    res.status(200).json(profile)
}

function deleteProfile(req, res){
    const id = Number(req.params.id)
    const deleted = profileModel.deleteProfile(id)

    if (!deleted){
        return res.status(404).json({ error: 'Profile not found' })
    }

    res.status(200).json({ message: 'Profile deleted' })
}


module.exports = { getAllProfiles, getProfileById, createProfile, updateProfile, deleteProfile }