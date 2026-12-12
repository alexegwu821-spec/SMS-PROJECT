const express = require("express");

const app = express();

app.use(express.json());

app.use(express.static("public"));

app.get("/api", (req, res) => {
    res.send("Student Management System is running!");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

const studentRoutes = require("./routes/studentRoutes");

app.use("/api/students", studentRoutes);