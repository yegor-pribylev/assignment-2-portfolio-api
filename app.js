const express = require("express");
const profileRoutes = require("./routes/profileRoutes");
const app = express();

app.use(express.json());
app.use("/api/profiles", profileRoutes);

app.use(function (req, res) {
    res.status(404).json({ error: "Route not found" });
});

app.use(function (err, req, res, next) {
    if (!err.status || err.status === 500) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
    res.status(err.status).json({ error: "Invalid request body" });
});

app.listen(3000, function () {
    console.log("Portfolio API: http://localhost:3000/api/profiles");
});
