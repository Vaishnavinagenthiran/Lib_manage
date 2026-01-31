const db = require('../Db/db');

// Create a new user
exports.createUser = (userData, callback) => {
  const sql = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
  const values = [userData.name, userData.email, userData.password, userData.role || 'student'];
  db.query(sql, values, callback);
};

// Find user by email
exports.findUserByEmail = (email, callback) => {
  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], callback);
};
