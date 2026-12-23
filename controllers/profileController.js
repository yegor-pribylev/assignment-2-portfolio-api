const profiles = require("../models/profileModel");

function list(req, res) {
    const allProfiles = profiles.getAll();
    res.json(allProfiles);
}

function notFound(res) {
    return res.status(404).json({ error: "Profile not found" });
}

function getOne(req, res) {
    const id = Number(req.params.id);
    const profile = profiles.findById(id);
    if (!profile) {
        return notFound(res);
    }
    res.json(profile);
}

function create(req, res) {
    const profile = profiles.create(req.profileData);
    res.status(201).json(profile);
}

function update(req, res) {
    const id = Number(req.params.id);
    const profile = profiles.update(id, req.profileData);
    if (!profile) {
        return notFound(res);
    }
    res.json(profile);
}

function remove(req, res) {
    const id = Number(req.params.id);
    const deleted = profiles.remove(id);
    if (!deleted) {
        return notFound(res);
    }
    res.json({ message: "Profile deleted" });
}

module.exports = { list, getOne, create, update, remove };
