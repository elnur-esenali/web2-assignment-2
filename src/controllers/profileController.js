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

module.exports = { getAllProfiles, getProfileById }