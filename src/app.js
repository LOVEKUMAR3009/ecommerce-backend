const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const routes = require("./routes");
const errorHandler = require("./middlewares/error.middleware");
const requestLogger = require("./middlewares/requestLogger");


const app = express();

// Request Logger
app.use(requestLogger);

// Security
app.use(helmet());

// CORS
app.use(cors());

// Parse JSON
app.use(express.json());

// Routes
app.use("/api/v1", routes);

// Health
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// 404
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

app.use(errorHandler);

module.exports = app;
