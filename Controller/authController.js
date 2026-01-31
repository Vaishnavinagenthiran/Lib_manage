const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../Model/userModel');

// Register a new user
exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  User.createUser({ name, email, password: hashedPassword }, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'User registered successfully' });
  });
};

// Login user
exports.login = (req, res) => {
  const { email, password } = req.body;

  User.findUserByEmail(email, async (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.length === 0) return res.status(401).json({ message: 'Invalid email' });

    const validPassword = await bcrypt.compare(password, results[0].password);
    if (!validPassword) return res.status(401).json({ message: 'Invalid password' });

    // Generate JWT token
    const token = jwt.sign(
      { id: results[0].id, role: results[0].role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token });
  });
};
