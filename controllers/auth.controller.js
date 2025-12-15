const db = require('../config/db');
const jwt = require('jsonwebtoken');
//const bcrypt = require('bcrypt');

// User Registration
exports.signup = (req, res) => {
    const { full_name, email, Password, phone } = req.body;
    if (!full_name || !email || !Password || !phone) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Database error', error: err });
        }
        if (results.length > 0) {
            return res.status(409).json({ message: 'Email already exists' });
        }
    
    const query = 'INSERT INTO users (full_name, email, password, phone) VALUES (?, ?, ?, ?)';
    db.query(query, [full_name, email, Password, phone], (err, result) => {
        if (err) {  
            return res.status(500).json({ message: 'Database error', error: err });
        }
        res.status(201).json({ message: 'User registered successfully' });
    });
});
};

// User Login
exports.login = (req, res) => {
    const { email, password } = req.body;
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Database error', error: err });
        }
        if (results.length === 0 || results[0].password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: results[0].id, email: results[0].email }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ message: 'Login successful', token });
    });
};