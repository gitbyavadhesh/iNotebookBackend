const express = require("express");
const mongoose = require("mongoose");
const { Schema } = mongoose;
const Note = require("../models/Note");
const fetchuser = require("../middleware/fetchuser");
const { body, validationResult } = require("express-validator");
const router = express.Router();

// Route 1: get all the notes using: GET "/api/notes/fetchallnotes".login require
router.get("/fetchallnotes", fetchuser, async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id });

    res.json([notes]);
  } catch (err) {
    console.error(err.message); // 💥 Add logging for debugging
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

// Route 2: Add a new notes using: post "/api/notes/addnote".login require
router.post(
  "/addnote",
  fetchuser,
  [
    body("title", "Enter a valid Name").isLength({ min: 3 }),
    body("description", "description must be at least 5 characters").isLength({
      min: 5,
    }),
  ],
  async (req, res) => {
    try {
      const { title, description, tag } = req.body;
      const result = validationResult(req);
      if (!result.isEmpty()) {
        return res.status(400).json({ error: error.array() });
      }
      const note = new Note({
        title,
        description,
        tag,
        user: req.user.id,
      });
      const saveNote = await note.save();
      res.json(saveNote);
    } catch (err) {
      console.error(err.message); // 💥 Add logging for debugging
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
);

// Route 3: update an existing notes using: post "/api/notes/updatenote".login require
router.put("/updatenote/:id", fetchuser, async (req, res) => {
  const { title, description, tag } = req.body;
  // create new note object
  try {
    const newNote = {};
    if (title) {
      newNote.title = title;
    }
    if (description) {
      newNote.description = description;
    }
    if (tag) {
      newNote.tag = tag;
    }

    // find the note to be updated and update it
    let note = await Note.findById(req.params.id);
    if (!note) {
      res.status(400).send("Not Found");
    }
    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("Not Allowed");
    }
    note = await Note.findByIdAndUpdate(
      req.params.id,
      { $set: newNote },
      { new: true }
    );
    res.json({ note });
  } catch (err) {
    console.error(err.message); // 💥 Add logging for debugging
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

// Route 4: delete a note using: DELETE "/api/notes/deletenote".login require

router.delete("/deletenote/:id", fetchuser, async (req, res) => {
  // const {title, description, tag} = req.body;
  //  // create new note object
  // //  const newNote = {};
  try {
    if (title) {
      newNote.title = title;
    }
    if (description) {
      newNote.description = description;
    }
    if (tag) {
      newNote.tag = tag;
    }

    // find the note to be deleted and delete it
    let note = await Note.findById(req.params.id);
    if (!note) {
      res.status(404).send("Not Found");
    }
    // allow deletion only if user owns this note
    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("Not Allowed");
    }
    note = await Note.findByIdAndDelete(req.params.id);
    res.json({ success: "Note has been deleted", note: note });
  } catch (err) {
    console.error(err.message); // 💥 Add logging for debugging
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
