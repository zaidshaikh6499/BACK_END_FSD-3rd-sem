const http = require('http');
const fs = require('fs');
const querystring = require('querystring');
const PORT = 3000;
const DATA_FILE = './students.json';
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

const server = http.createServer((req, res) => {
  const { method, url } = req;

  
  if (method === 'GET' && url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Student Records</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 30px; }
          .form-group { margin-bottom: 12px; }
          label { display: inline-block; width: 120px; }
          input { padding: 6px; width: 220px; }
          button { padding: 8px 16px; cursor: pointer; }
        </style>
      </head>
      <body>
        <h2>Welcome to the Student Management System</h2>
        <form action="/add-student" method="POST">
          <div class="form-group">
            <label>Student Name:</label>
            <input type="text" name="name" required />
          </div>
          <div class="form-group">
            <label>Roll Number:</label>
            <input type="text" name="rollNumber" required />
          </div>
          <div class="form-group">
            <label>Course:</label>
            <input type="text" name="course" required />
          </div>
          <div class="form-group">
            <label>Email:</label>
            <input type="email" name="email" required />
          </div>
          <button type="submit">Add Student</button>
        </form>
        <br>
        <a href="/students">View All Students</a>
      </body>
      </html>
    `);
  }

  else if (method === 'POST' && url === '/add-student') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const parsedData = querystring.parse(body);

      
      fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        let students = [];
        if (!err && data) {
          try {
            students = JSON.parse(data);
          } catch (e) {
            students = [];
          }
        }

        
        students.push({
          name: parsedData.name,
          rollNumber: parsedData.rollNumber,
          course: parsedData.course,
          email: parsedData.email
        });

      
        fs.writeFile(DATA_FILE, JSON.stringify(students, null, 2), writeErr => {
          if (writeErr) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Failed to save student record.');
            return;
          }

        
          res.writeHead(302, { Location: '/students' });
          res.end();
        });
      });
    });
  }

  
  else if (method === 'GET' && url === '/students') {
    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error reading records.');
        return;
      }

      let students = [];
      try {
        students = JSON.parse(data);
      } catch (e) {
        students = [];
      }

      res.writeHead(200, { 'Content-Type': 'text/html' });

      let rows = students
        .map(
          s => `
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">${s.name}</td>
            <td style="border: 1px solid #ddd; padding: 8px;">${s.rollNumber}</td>
            <td style="border: 1px solid #ddd; padding: 8px;">${s.course}</td>
            <td style="border: 1px solid #ddd; padding: 8px;">${s.email}</td>
          </tr>
        `
        )
        .join('');

      res.end(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Student Records</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 30px; }
            table { border-collapse: collapse; width: 80%; }
            th { border: 1px solid #ddd; padding: 8px; background-color: #f2f2f2; text-align: left; }
          </style>
        </head>
        <body>
          <h2>Registered Students</h2>
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>Course</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              ${rows || '<tr><td colspan="4" style="text-align: center; padding: 8px;">No records found.</td></tr>'}
            </tbody>
          </table>
          <br>
          <a href="/">Add Another Student</a>
        </body>
        </html>
      `);
    });
  }

  // Handle 404
  else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Page Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});