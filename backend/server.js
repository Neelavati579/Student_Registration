

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());

// ------------------
// MongoDB Connection
// ------------------
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Atlas Connected"))
    .catch(err => {
        console.error("MongoDB connection error:", err);
        process.exit(1);
    });

// ------------------
// Schema & Model
// ------------------
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    course: { type: String, required: true, trim: true }
});

const Student = mongoose.model("Student", studentSchema);

// ------------------
// ROUTES
// ------------------

// GET ALL STUDENTS
app.get("/api/students", async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// CREATE STUDENT
app.post("/api/students", async (req, res) => {
    try {
        const { name, email, course } = req.body;
        if (!name || !email || !course) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newStudent = await Student.create({ name, email, course });
        res.status(201).json(newStudent);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// DELETE STUDENT
app.delete("/api/students/:id", async (req, res) => {
    try {
        const deleted = await Student.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Student not found" });
        res.json({ message: "Deleted successfully" });
    } catch (err) {
        res.status(400).json({ message: "Invalid ID" });
    }
});

// ------------------
// START SERVER
// ------------------
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});