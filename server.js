require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB Error:", err));

// Appointment Schema
const appointmentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    service: { type: String, required: true },
    date: { type: String, required: true }
}, { timestamps: true });

const Appointment = mongoose.model("Appointment", appointmentSchema);

// Save Appointment
app.post("/book", async (req, res) => {
    try {
        const newAppointment = new Appointment(req.body);
        await newAppointment.save();
        res.json({ message: "Appointment Saved Successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error saving appointment" });
    }
});

// Get All Appointments (Admin Panel)
app.get("/appointments", async (req, res) => {
    try {
        const data = await Appointment.find().sort({ createdAt: -1 });
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Error fetching appointments" });
    }
});

// Delete All Appointments
app.delete("/clear", async (req, res) => {
    try {
        await Appointment.deleteMany({});
        res.json({ message: "All appointments deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting appointments" });
    }
});

// Delete Single Appointment
app.delete("/delete/:id", async (req, res) => {
    try {
        await Appointment.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting appointment" });
    }
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});