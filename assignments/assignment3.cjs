const express = require('express');
const path = require('path');

const app = express();
const PORT = 4000;

// public folder ke static files (HTML, CSS) serve karein
app.use(express.static(path.join(__dirname, 'public')));

// Root route par index.html bhejein
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Portfolio server is running at http://localhost:${PORT}`);
});