const Book = require('../Model/bookModel');

exports.addBook = (req, res) => {
  Book.addBook(req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Book added successfully' });
  });
};

exports.getBooks = (req, res) => {
  Book.getAllBooks((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.getSingleBook = (req, res) => {
  Book.getBookById(req.params.id, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
};

exports.deleteBook = (req, res) => {
  Book.deleteBook(req.params.id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Book deleted' });
  });
};

exports.updateBook = (req, res) => {
  Book.updateBook(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Book updated' });
  });
};
