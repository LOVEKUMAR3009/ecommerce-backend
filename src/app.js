const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");



const routes = require("./routes");
const {errorHandler,requestLogger} = require("./middlewares");

const app = express();

// Request Logger
app.use(requestLogger);

// Security
app.use(helmet());

// CORS
app.use(cors());

// Parse JSON
app.use(express.json());
app.use(cookieParser());

// Health
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// Routes
app.use("/api/v1", routes);


// 404
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

app.use(errorHandler);

module.exports = app;
