const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Restaurant = require("./models/Restaurant");
const User = require("./models/User");
require("dotenv").config();

const app = express();
mongoose.connect("mongodb://localhost:27017/dinemate")
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log("MongoDB connection error:", err));

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Dine Mate Backend is Running!");
});
// Get Restaurants
app.get("/restaurants", async (req, res) => {
    try {
        const restaurants = await Restaurant.find();
        res.json(restaurants);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// Add Restaurant
app.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const user = new User({
            name,
            email,
            password
        });

        const savedUser = await user.save();

        res.status(201).json({
            message: "Signup successful",
            user: savedUser
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        if (user.password !== password) {
            return res.status(400).json({
                message: "Incorrect password"
            });
        }

        res.json({
            message: "Login successful",
            user: {
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
app.post("/restaurants", async (req, res) => {

    try {
        const restaurant = new Restaurant(req.body);
        const savedRestaurant = await restaurant.save();

        res.status(201).json(savedRestaurant);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});