const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, 'requests.json');

const ALLOWED_PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];
const ALLOWED_STATUSES = ['Open', 'In Progress', 'Resolved'];

app.use(express.json());
const STATIC_DIR = path.join(__dirname, 'helpdesk-public');
app.use(express.static(STATIC_DIR));

app.get('/', (req, res) => {
  res.sendFile(path.join(STATIC_DIR, 'index.html'));
});

// Helper: Read all requests from requests.json
function readRequests() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]', 'utf-8');
    return [];
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf-8').trim();
  return raw ? JSON.parse(raw) : [];
}

// Helper: Save all requests to requests.json
function writeRequests(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// GET /api/requests - Fetch all requests
app.get('/api/requests', (req, res) => {
  try {
    const requests = readRequests();
    res.status(200).json(requests);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read requests data' });
  }
});

// GET /api/requests/:id - Fetch a single request by ID
app.get('/api/requests/:id', (req, res) => {
  try {
    const requests = readRequests();
    const requestItem = requests.find(
      (item) => String(item.id) === String(req.params.id)
    );
    if (!requestItem) {
      return res.status(404).json({ error: 'Request not found' });
    }
    res.status(200).json(requestItem);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch request' });
  }
});

// POST /api/requests - Create a new request
app.post('/api/requests', (req, res) => {
  try {
    const studentName = String(req.body.studentName || '').trim();
    const email = String(req.body.email || '').trim();
    const category = String(req.body.category || '').trim();
    const description = String(req.body.description || '').trim();
    const priority = String(req.body.priority || '').trim();

    if (!studentName || !email || !category || !description || !priority) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (!ALLOWED_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: 'Invalid priority value' });
    }

    const requests = readRequests();
    const newRequest = {
      id: Date.now().toString(),
      studentName,
      email,
      category,
      description,
      priority,
      status: 'Open',
      createdAt: new Date().toISOString(),
    };

    requests.unshift(newRequest);
    writeRequests(requests);

    res.status(201).json(newRequest);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create request' });
  }
});

// PUT /api/requests/:id - Update an existing request
app.put('/api/requests/:id', (req, res) => {
  try {
    const requests = readRequests();
    const index = requests.findIndex(
      (item) => String(item.id) === String(req.params.id)
    );

    if (index === -1) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const current = requests[index];

    const studentName =
      req.body.studentName !== undefined
        ? String(req.body.studentName).trim()
        : current.studentName;
    const email =
      req.body.email !== undefined
        ? String(req.body.email).trim()
        : current.email;
    const category =
      req.body.category !== undefined
        ? String(req.body.category).trim()
        : current.category;
    const description =
      req.body.description !== undefined
        ? String(req.body.description).trim()
        : current.description;
    const priority =
      req.body.priority !== undefined
        ? String(req.body.priority).trim()
        : current.priority;
    const status =
      req.body.status !== undefined
        ? String(req.body.status).trim()
        : current.status || 'Open';

    if (!studentName || !email || !category || !description || !priority) {
      return res.status(400).json({ error: 'Fields cannot be empty' });
    }

    if (!ALLOWED_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: 'Invalid priority value' });
    }

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    requests[index] = {
      ...current,
      studentName,
      email,
      category,
      description,
      priority,
      status,
      updatedAt: new Date().toISOString(),
    };

    writeRequests(requests);
    res.status(200).json(requests[index]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update request' });
  }
});

// DELETE /api/requests/:id - Delete a request
app.delete('/api/requests/:id', (req, res) => {
  try {
    const requests = readRequests();
    const index = requests.findIndex(
      (item) => String(item.id) === String(req.params.id)
    );

    if (index === -1) {
      return res.status(404).json({ error: 'Request not found' });
    }

    const deleted = requests.splice(index, 1)[0];
    writeRequests(requests);

    res.status(200).json({ message: 'Request deleted successfully', deleted });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete request' });
  }
});

app.listen(PORT, () => {
  console.log(`Campus Help Desk running at http://localhost:${PORT}`);
});