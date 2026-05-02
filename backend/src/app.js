const express = require("express");
const app = express();
const cors = require('cors');
const path = require('path');
const Note = require("./models/notes.model");

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Helps with form-data if needed
app.use(express.static('./public'));

// CREATE
app.post("/notes", async (req, res) => {
    try {
        const { title, desc } = req.body;

        // Simple validation check
        if (!title || !desc) {
            return res.status(400).json({ message: "Title and description are required" });
        }

        const note = await Note.create({ title, desc });
        res.status(201).json({ message: "Note created successfully", note });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// READ
app.get("/notes", async (req, res) => {
    try {
        // Sorting by newest first (-1) is usually better for notes
        const notes = await Note.find().sort({ createdAt: -1 });
        res.status(200).json({ message: "Notes fetched", count: notes.length, notes });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE
app.delete("/notes/:id", async (req, res) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);
        
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({ message: "Note deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// UPDATE
app.patch("/notes/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const updatedData = req.body; 

        // runValidators: true ensures schema rules are checked during update
        const note = await Note.findByIdAndUpdate(id, updatedData, { 
            new: true, 
            runValidators: true 
        });

        if (!note) {
            return res.status(404).json({ message: "Note nahi mila" });
        }

        res.status(200).json({ message: "Note updated", note });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = app;