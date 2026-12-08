const express = require("express");
const cors = require("cors");

const apiRoutes = require("./routes/apiRoutes");

const app = express();

// Allow frontend requests
app.use(cors());

// Connect API routes
app.use("/api", apiRoutes);

app.listen(5000, function () {
  console.log("Server running on port 5000");
});
