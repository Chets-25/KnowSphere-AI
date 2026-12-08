const express = require("express");

const router = express.Router();

// Welcome API
router.get("/", function (req, res) {
  res.json({
    message: "Welcome to KnowSphere AI API!",
  });
});

module.exports = router;
