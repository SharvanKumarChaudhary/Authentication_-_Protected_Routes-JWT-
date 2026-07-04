require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => console.log("Connected to Database"))
  .catch((err) => console.error("Database Error:", err));

// Routes
const subscribersRouter = require("./routes/subscribers");
app.use("/subscribers", subscribersRouter);

const authRouter = require("./routes/auth");
app.use("/auth", authRouter);

// Home Route
app.get("/", (req, res) => {
  res.send("Subscriber Management API is Running...");
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server Started on Port ${PORT}`);
});