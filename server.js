const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
const DB_FILE = path.join(__dirname, 'db.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Initialize database if it doesn't exist
if (!fs.existsSync(DB_FILE)) {
  const initialData = {
    dreams: [],
    memories: [],
    letters: [],
    warmMessages: [],
    windowMessages: [],
    birdCount: 2,
    timeline: []
  };
  fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
}

// Helper function to read database
const readDB = () => {
  const data = fs.readFileSync(DB_FILE, 'utf8');
  return JSON.parse(data);
};

// Helper function to write database
const writeDB = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// DREAMS ENDPOINTS
app.get('/dreams', (req, res) => {
  try {
    const db = readDB();
    res.json(db.dreams);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dreams' });
  }
});

app.post('/dreams', (req, res) => {
  try {
    const db = readDB();
    const newDream = {
      id: Date.now(),
      text: req.body.text,
      date: new Date().toISOString()
    };
    db.dreams.push(newDream);
    writeDB(db);
    res.status(201).json(newDream);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add dream' });
  }
});

// MEMORIES ENDPOINTS
app.get('/memories', (req, res) => {
  try {
    const db = readDB();
    res.json(db.memories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch memories' });
  }
});

app.post('/memories', (req, res) => {
  try {
    const db = readDB();
    const newMemory = {
      id: Date.now(),
      title: req.body.title,
      description: req.body.description,
      date: req.body.date || new Date().toISOString()
    };
    db.memories.push(newMemory);
    writeDB(db);
    res.status(201).json(newMemory);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add memory' });
  }
});

// LETTERS ENDPOINTS
app.get('/letters', (req, res) => {
  try {
    const db = readDB();
    res.json(db.letters);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch letters' });
  }
});

app.post('/letters', (req, res) => {
  try {
    const db = readDB();
    const newLetter = {
      id: Date.now(),
      title: req.body.title,
      content: req.body.content,
      date: new Date().toISOString()
    };
    db.letters.push(newLetter);
    writeDB(db);
    res.status(201).json(newLetter);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add letter' });
  }
});

// WARM MESSAGES ENDPOINTS
app.get('/warm-messages', (req, res) => {
  try {
    const db = readDB();
    res.json(db.warmMessages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch warm messages' });
  }
});

app.post('/warm-messages', (req, res) => {
  try {
    const db = readDB();
    const newMessage = {
      id: Date.now(),
      text: req.body.text,
      date: new Date().toISOString()
    };
    db.warmMessages.push(newMessage);
    writeDB(db);
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add warm message' });
  }
});

// WINDOW MESSAGES ENDPOINTS
app.get('/window-messages', (req, res) => {
  try {
    const db = readDB();
    res.json(db.windowMessages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch window messages' });
  }
});

app.post('/window-messages', (req, res) => {
  try {
    const db = readDB();
    const newMessage = {
      id: Date.now(),
      text: req.body.text,
      date: new Date().toISOString()
    };
    db.windowMessages.push(newMessage);
    writeDB(db);
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add window message' });
  }
});

// BIRD COUNT ENDPOINTS
app.get('/bird-count', (req, res) => {
  try {
    const db = readDB();
    res.json({ count: db.birdCount });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bird count' });
  }
});

app.post('/bird-count/increment', (req, res) => {
  try {
    const db = readDB();
    db.birdCount += 1;
    writeDB(db);
    res.json({ count: db.birdCount });
  } catch (error) {
    res.status(500).json({ error: 'Failed to increment bird count' });
  }
});

// TIMELINE ENDPOINTS
app.get('/timeline', (req, res) => {
  try {
    const db = readDB();
    res.json(db.timeline);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch timeline' });
  }
});

app.post('/timeline', (req, res) => {
  try {
    const db = readDB();
    const newEntry = {
      id: Date.now(),
      date: req.body.date,
      title: req.body.title,
      description: req.body.description
    };
    db.timeline.push(newEntry);
    writeDB(db);
    res.status(201).json(newEntry);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add timeline entry' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🌟 Romantic Website Server running on http://localhost:${PORT}`);
  console.log(`📁 Database file: ${DB_FILE}`);

});

