const express = require("express");
const mongoose = require("mongoose");
const { Schema } = mongoose;
const Note = require("../models/Note");
const fetchuser = require("../middleware/fetchuser");
const { body, validationResult } = require("express-validator");
const router = express.Router();

// Route 3: get all the notes using: GET "/api/auth/fetchallnotes".login require
router.get("/fetchallnotes", fetchuser, async (req, res) => {
    try {
  const notes = await Note.find({ user: req.user.id });

  res.json([notes]);
  } catch (err) {
      console.error(err.message); // 💥 Add logging for debugging
      return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Route 3: Add a new notes using: post "/api/auth/addnote".login require
router.post("/addnote", fetchuser, [
    body("title", "Enter a valid Name").isLength({ min: 3 }),
    body("description", "description must be at least 5 characters").isLength({
      min: 5,
    }),
  ],
  async (req, res) => {
    try {
    const {title, description, tag} = req.body;
    const result = validationResult(req);
    if (!result.isEmpty()) {
      return res.status(400).json({error: error.array() });
    }
    const note = new Note({
        title, description, tag, user: req.user.id
    })
    const saveNote = await note.save()
    res.json(saveNote);
  
  } catch (err) {
      console.error(err.message); // 💥 Add logging for debugging
      return res.status(500).json({ error: "Internal Server Error" }); 
    }
});

module.exports = router;
