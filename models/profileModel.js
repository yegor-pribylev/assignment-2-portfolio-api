const profiles = [];
let nextId = 1;

function getAll() {
    return profiles;
}

function findById(id) {
    for (const profile of profiles) {
        if (profile.id === id) {
            return profile;
        }
    }
    return null;
}

function create(data) {
    data.id = nextId;
    nextId = nextId + 1;
    profiles.push(data);
    return data;
}

function update(id, data) {
    const profile = findById(id);
    if (!profile) {
        return null;
    }
    profile.name = data.name;
    profile.email = data.email;
    profile.title = data.title;
    profile.biography = data.biography;
    profile.skills = data.skills;
    return profile;
}

function remove(id) {
    for (let index = 0; index < profiles.length; index++) {
        if (profiles[index].id === id) {
            profiles.splice(index, 1);
            return true;
        }
    }
    return false;
}

module.exports = { getAll, findById, create, update, remove };
