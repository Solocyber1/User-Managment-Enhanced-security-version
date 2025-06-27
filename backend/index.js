const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const helmet = require('helmet'); // ✅ Helmet for security headers
const app = express();
app.disable('x-powered-by');
const PORT = 5000;

const allowedOrigins = ['http://localhost:3000']; // ✅ replace with your actual frontend URL

app.use(cors({
  origin: function (origin, callback) {
    // Allow no origin (like curl or Postman) and whitelisted origins
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    callback(new Error('Not allowed by CORS'));
  }
}));

app.use(helmet()); // Enables important security headers
app.use(bodyParser.json());

let users = []; // In-memory user storage

// GET users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// POST user
app.post('/api/users', (req, res) => {
  const { name, email, role } = req.body;


  if (
  typeof name !== 'string' || 
  typeof email !== 'string' || 
  typeof role !== 'string' ||
  name.trim() === '' || 
  email.trim() === '' || 
  role.trim() === ''
) {
  return res.status(400).json({ error: 'All fields must be non-empty strings' });
}


  // Length checks
  if (name.length > 30 || email.length > 100 || role.length > 20) {
    return res.status(400).json({ error: 'Input too long' });
  }

  // Email format check
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
if (!emailRegex.test(email)) {
  return res.status(400).json({ error: 'Invalid email format' });
}


  // Check for duplicate
  const emailExists = users.some(user => user.email === email);
  if (emailExists) {
    return res.status(409).json({ error: 'Email already exists' });
  }

  const newUser = { name, email, role };
  users.push(newUser);

  console.log('New user added:', newUser);
  res.status(201).json(newUser);
});

// DELETE user by email (you'll switch to ID-based later)
app.delete('/api/users/:email', (req, res) => {
  const { email } = req.params;
  const userIndex = users.findIndex(user => user.email === email);

  if (userIndex !== -1) {
    users.splice(userIndex, 1);
    res.status(200).json({ message: 'User deleted successfully' });
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
