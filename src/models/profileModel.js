let profiles = [
    { id: 1, name: "Elnur", email: "elnur@gmail.com", profession: "Yandex deliver", biography: "Elnur was born in Shymkent"},
    { id: 2, name: "Beka", email: "beka@gmail.com", profession: "Wolt deliver", biography: "Beka was born in Almaty"},
]

function getAllProfiles(){
    return profiles
}


function getProfileById(id){
    return profiles.find(profile => profile.id === id)
}


let nextId = 3

function createProfile(data) {
    const newProfile = {id: nextId, name: data.name, email: data.email, profession: data.profession, biography: data.biography}
    profiles.push(newProfile)
    nextId++
    return newProfile
}

function updateProfile(id, data){
    const profile = getProfileById(id)

    if(!profile){
        return undefined
    }

    profile.name = data.name
    profile.email = data.email
    profile.profession = data.profession
    profile.biography = data.biography
    return profile
}

function deleteProfile(id){
    const profile = getProfileById(id)

    if(!profile){
        return false
    }

    profiles = profiles.filter(item => item.id !== id)
    return true
}

module.exports = { getAllProfiles, getProfileById, createProfile, updateProfile, deleteProfile }
