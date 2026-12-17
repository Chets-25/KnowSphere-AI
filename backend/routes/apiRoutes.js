const express = require("express");

const router = express.Router();

const Document = require("../models/Document");
const authMiddleware = require("../middleware/authMiddleware");

// Welcome API
router.get("/", function (req, res) {
  res.json({
    message: "Welcome to KnowSphere AI API!",
  });
});

// Save Document API
router.post("/documents", authMiddleware, async function (req, res) {
  try {
    const newDocument = new Document({
      fileName: req.body.fileName,
      filePath: req.body.filePath,
    });

    const savedDocument = await newDocument.save();

    res.status(201).json({
      message: "Document saved successfully!",
      document: savedDocument,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to save document",
      error: error.message,
    });
  }
});

// Get All Documents API
router.get("/documents", authMiddleware, async function (req, res) {
  try {
    const documents = await Document.find();

    res.status(200).json({
      message: "Documents fetched successfully!",
      documents: documents,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch documents",
      error: error.message,
    });
  }
});

// Delete Document API
router.delete("/documents/:id", authMiddleware, async function (req, res) {
  try {
    const deletedDocument = await Document.findByIdAndDelete(req.params.id);

    if (!deletedDocument) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    res.status(200).json({
      message: "Document deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete document",
      error: error.message,
    });
  }
});

// Update Document API
router.put("/documents/:id", authMiddleware, async function (req, res) {
  try {
    const updatedDocument = await Document.findByIdAndUpdate(
      req.params.id,
      {
        fileName: req.body.fileName,
        filePath: req.body.filePath,
      },
      { new: true, runValidators: true },
    );

    if (!updatedDocument) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    res.status(200).json({
      message: "Document updated successfully!",
      document: updatedDocument,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update document",
      error: error.message,
    });
  }
});

module.exports = router;
