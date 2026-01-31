const express = require('express');
const router = express.Router();
const { borrowBook, returnBook, getIssuedBooks } = require('../Controller/issueController');

// Borrow a book
router.post('/borrow', borrowBook);

// Return a book
router.put('/return/:id', returnBook);

// Get all issued books
router.get('/', getIssuedBooks);

module.exports = router;
