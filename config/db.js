const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root123",
    database: "creative_thought"
});

db.connect((err) => {
    if (err) console.error('Error connecting to the database:', err);
   else console.log('Connected to the MySQL database.');
    
});

module.exports = db;