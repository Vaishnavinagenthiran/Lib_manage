const express = require('express');
const router = express.Router();

const {
  addBook,
  getBooks,
  getSingleBook,
  deleteBook,
  updateBook
} = require('../Controller/bookController');

router.post('/add', addBook);          // Add book
router.get('/', getBooks);             // Get all books
router.get('/:id', getSingleBook);     // Get book by ID
router.delete('/:id', deleteBook);     // Delete book
router.put('/:id', updateBook);        // Update book

module.exports = router;
