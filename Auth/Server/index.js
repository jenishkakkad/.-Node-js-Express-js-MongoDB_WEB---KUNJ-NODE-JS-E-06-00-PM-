require("dotenv").config()
const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const app = express()
const JWT_SECRET = process.env.JWT_SECRET
const PORT = process.env.PORT || 8080

// Middlewares (3)
app.use(cors({ origin: process.env.VITE_API_URL || "http://localhost:5173" }))
app.use(express.json())

function verifyToken(req, res, next) {
    const authHeader = req.headers["authorization"]
    const token = authHeader && authHeader.split(" ")[1]
    if (!token) return res.status(401).json({ message: "Access denied. No token." })
    try {
        req.user = jwt.verify(token, JWT_SECRET)
        next()
    } catch {
        res.status(403).json({ message: "Invalid or expired token." })
    }
}

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log("DB Error:", err))

// User Schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "user" }
}, { timestamps: true })

const User = mongoose.model("User", userSchema)

// Routes
app.post("/signup", async (req, res) => {
    const { name, email, password } = req.body
    try {
        const existing = await User.findOne({ email })
        if (existing) return res.status(400).json({ message: "Email already registered." })

        const hashed = await bcrypt.hash(password, 10)
        const user = await User.create({ name, email, password: hashed })
        res.status(201).json({ message: "Account created successfully!" })
    } catch (err) {
        res.status(500).json({ message: "Signup failed.", error: err.message })
    }
})

app.post("/login", async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await User.findOne({ email })
        if (!user) return res.status(404).json({ message: "User not found." })

        const match = await bcrypt.compare(password, user.password)
        if (!match) return res.status(401).json({ message: "Invalid credentials." })

        const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "1d" })
        res.json({ message: "Login successful!", token, name: user.name, role: user.role })
    } catch (err) {
        res.status(500).json({ message: "Login failed.", error: err.message })
    }
})

app.get("/user", verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password")
        res.json({ message: "Welcome to your dashboard!", user })
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch user." })
    }
})

app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
