const profileModel = require('../models/profileModel')

function getAllProfiles(req, res){
    const profiles = profileModel.getAllProfiles()
    res.status(200).json(profiles)
}


module.exports = { getAllProfiles }