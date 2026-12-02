const express = require("express");
const cors = require("cors");

const app = express();

// Allow frontend requests
app.use(cors());

app.get("/", function (req, res) {
  res.json({
    message: "Welcome to KnowSphere AI!",
  });
});

app.listen(5000, function () {
  console.log("Server running on port 5000");
});
