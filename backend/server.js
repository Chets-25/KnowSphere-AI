require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const apiRoutes = require("./routes/apiRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect API routes
app.use("/api", apiRoutes);
app.use("/api/auth", authRoutes);

// Start server after database connection
const startServer = async () => {
  await connectDB();

  app.listen(5000, function () {
    console.log("Server running on port 5000");
  });
};

startServer();
