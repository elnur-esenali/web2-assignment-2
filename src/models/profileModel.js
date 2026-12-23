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

module.exports = { getAllProfiles, getProfileById }

