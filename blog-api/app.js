
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const postRoutes = require("./routes/postRoutes");
const errorHandler = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Health check route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Blog REST API is running!"
    });
});

// Blog routes
app.use("/posts", postRoutes);

// Handle unknown routes
app.use(notFound);

// Centralized error handling (must be last)
app.use(errorHandler);

module.exports = app;
