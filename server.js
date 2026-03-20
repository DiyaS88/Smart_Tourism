const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

// Initialize the Express application
const app = express();

// Middleware
app.use(cors()); // Allows React to connect
app.use(express.json()); // Allows the server to read JSON data (for login/register later)

// 1. Create the Database Connection to XAMPP
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // Default XAMPP username
  password: '',      // Default XAMPP password is blank
  database: 'smart_tourism' // The database we created earlier
});

// 2. Connect to the Database
db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL Database:', err.message);
    return;
  }
  console.log('Successfully connected to the XAMPP MySQL Database!');
});

// 3. --- API ROUTES ---

// A simple test route to make sure the server is alive
app.get('/', (req, res) => {
  res.send('BharatHeritage API Server is Running!');
});

// Route to fetch ALL heritage sites from the database
app.get('/api/sites', (req, res) => {
  const sqlQuery = "SELECT * FROM heritage_sites";
  
  db.query(sqlQuery, (err, results) => {
    if (err) {
      console.error("Failed to fetch sites:", err);
      res.status(500).json({ error: "Database error" });
    } else {
      res.json(results); // Send the database rows to the React frontend
    }
  });
});



// NEW: Route to fetch a SINGLE heritage site by its ID
app.get('/api/sites/:id', (req, res) => {
  const siteId = req.params.id;
  const sqlQuery = "SELECT * FROM heritage_sites WHERE id = ?";
  
  db.query(sqlQuery, [siteId], (err, results) => {
    if (err) {
      console.error("Failed to fetch site:", err);
      res.status(500).json({ error: "Database error" });
    } else if (results.length === 0) {
      res.status(404).json({ error: "Site not found" });
    } else {
      res.json(results[0]); // Send just the one specific site
    }
  });
});

// ... existing code ...
// 4. Start the Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend Server is running on http://localhost:${PORT}`);
});

// --- AUTHENTICATION ROUTES ---

// 1. REGISTER ROUTE
app.post('/api/register', (req, res) => {
  const { fullName, email, password } = req.body;

  // First, check if the email is already registered
  const checkEmailQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkEmailQuery, [email], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    
    if (results.length > 0) {
      return res.status(400).json({ error: "Email is already registered. Please login." });
    }

    // If email is new, insert the user into the database
    // (Note: In a production app, you would hash this password using bcrypt!)
    const insertQuery = "INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)";
    db.query(insertQuery, [fullName, email, password], (err, result) => {
      if (err) return res.status(500).json({ error: "Failed to register user" });
      res.status(201).json({ message: "Registration successful!" });
    });
  });
});

// 2. LOGIN ROUTE
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  // Look for a user with this exact email and password
  const loginQuery = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(loginQuery, [email, password], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });

    if (results.length === 0) {
      // No match found
      return res.status(401).json({ error: "Invalid email or password." });
    }

    // Match found! Send back the user's name
    res.status(200).json({ 
      message: "Login successful", 
      user: { name: results[0].full_name, email: results[0].email } 
    });
  });
});