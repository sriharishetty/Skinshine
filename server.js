const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect("mongodb+srv://skinadmin:skin123@cluster0.1tdyjbl.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Appointment Schema
const appointmentSchema = new mongoose.Schema({
    name: String,
    phone: String,
    service: String,
    date: String,
    
});

const Appointment = mongoose.model("Appointment", appointmentSchema);

// Save Appointment
app.post("/book", async (req, res) => {
    const newAppointment = new Appointment(req.body);
    await newAppointment.save();
    res.json({ message: "Appointment Saved Successfully" });
});

// Get All Appointments (Admin Panel)
app.get("/appointments", async (req, res) => {
    const data = await Appointment.find();
    res.json(data);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});

app.delete("/clear", async (req, res) => {
    await Appointment.deleteMany({});
    res.json({ message: "All appointments deleted" });
});

app.delete("/delete/:id", async (req, res) => {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted Successfully" });
});

