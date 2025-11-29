const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const NOTES_FILE = path.join(__dirname, 'notes.json');
const FRONTEND_PATH = path.join(__dirname, '../frontend');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(FRONTEND_PATH));

// Helper function to read notes from JSON file
const readNotes = () => {
    try {
        const data = fs.readFileSync(NOTES_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

// Helper function to write notes to JSON file
const writeNotes = (notes) => {
    fs.writeFileSync(NOTES_FILE, JSON.stringify(notes, null, 2));
};

// Initialize notes file if it doesn't exist
if (!fs.existsSync(NOTES_FILE)) {
    writeNotes([]);
}

// GET all notes
app.get('/api/notes', (req, res) => {
    const notes = readNotes();
    res.json(notes);
});

// GET single note by ID
app.get('/api/notes/:id', (req, res) => {
    const notes = readNotes();
    const note = notes.find(n => n.id === parseInt(req.params.id));
    if (!note) {
        return res.status(404).json({ error: 'Note not found' });
    }
    res.json(note);
});

// POST create new note
app.post('/api/notes', (req, res) => {
    const { title, content } = req.body;
    
    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' });
    }

    const notes = readNotes();
    const newNote = {
        id: notes.length > 0 ? Math.max(...notes.map(n => n.id)) + 1 : 1,
        title,
        content,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    notes.push(newNote);
    writeNotes(notes);
    res.status(201).json(newNote);
});

// PUT update existing note
app.put('/api/notes/:id', (req, res) => {
    const { title, content } = req.body;
    
    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' });
    }

    const notes = readNotes();
    const noteIndex = notes.findIndex(n => n.id === parseInt(req.params.id));
    
    if (noteIndex === -1) {
        return res.status(404).json({ error: 'Note not found' });
    }

    notes[noteIndex] = {
        ...notes[noteIndex],
        title,
        content,
        updatedAt: new Date().toISOString()
    };

    writeNotes(notes);
    res.json(notes[noteIndex]);
});

// DELETE note by ID
app.delete('/api/notes/:id', (req, res) => {
    const notes = readNotes();
    const filteredNotes = notes.filter(n => n.id !== parseInt(req.params.id));
    
    if (notes.length === filteredNotes.length) {
        return res.status(404).json({ error: 'Note not found' });
    }

    writeNotes(filteredNotes);
    res.status(204).send();
});

// Serve frontend for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(FRONTEND_PATH, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});