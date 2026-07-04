const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Register User
router.post("/register", async (req, res) => {

    try {

        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const user = new User({
            username: req.body.username,
            email: req.body.email,
            password: hashedPassword
        });

        const newUser = await user.save();

        res.status(201).json({
            message: "User registered successfully",
            user: newUser
        });

    } catch (err) {

        res.status(400).json({
            message: err.message
        });

    }

});
// Login User
router.post("/login", async (req, res) => {

    const user = await User.findOne({
        email: req.body.email
    });

    if (!user) {
        return res.status(400).json({
            message: "User not found"
        });
    }

    try {

        const validPassword = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!validPassword) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.json({
            message: "Login successful",
            token: token
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});
module.exports = router;