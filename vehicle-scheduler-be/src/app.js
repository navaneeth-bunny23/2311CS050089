const express = require("express");

const schedulerRoutes = require("./routes/schedulerRoutes");

const app = express();

app.use(express.json());

app.get("/test", (req, res) => {
    res.send("Vehicle Scheduler is working!");
});

app.use("/api", schedulerRoutes);

module.exports = app;