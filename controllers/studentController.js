const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/students.json");

// Register a student
exports.addStudent = (req, res) => {
    const { id, name, age, department, score } = req.body;

    if (!id || !name || !age || !department || score === undefined) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const students = JSON.parse(fs.readFileSync(filePath));

    const exists = students.find(student => student.id === id);

    if (exists) {
        return res.status(400).json({
            message: "Student ID already exists"
        });
    }

    const newStudent = {
        id,
        name,
        age,
        department,
        score
    };

    students.push(newStudent);

    fs.writeFileSync(filePath, JSON.stringify(students, null, 2));

    res.status(201).json({
        message: "Student registered successfully",
        student: newStudent
    });
};