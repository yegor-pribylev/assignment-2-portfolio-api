function validateProfile(req, res, next) {
    const body = req.body;
    if (!body) {
        return res.status(400).json({ error: "name is required" });
    }
    const data = { skills: [] };
    for (const field of ["name", "email", "title", "biography"]) {
        const value = body[field];
        if (typeof value !== "string" || value.trim() === "") {
            return res.status(400).json({ error: field + " is required" });
        }
        data[field] = value.trim();
    }
    // Expect name@domain.com with no spaces.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email)) {
        return res.status(400).json({ error: "Invalid email" });
    }
    if (body.skills !== undefined) {
        const errorMessage = "Skills must be a list of nonempty strings";
        if (!Array.isArray(body.skills)) {
            return res.status(400).json({ error: errorMessage });
        }
        for (const skill of body.skills) {
            if (typeof skill !== "string" || skill.trim() === "") {
                return res.status(400).json({ error: errorMessage });
            }
            data.skills.push(skill.trim());
        }
    }
    req.profileData = data;
    next();
}

module.exports = validateProfile;
