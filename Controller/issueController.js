const db = require('../Db/db');

// Borrow a book
exports.borrowBook = (req, res) => {
  const { user_id, book_id } = req.body;

  // Check if quantity > 0
  db.query('SELECT quantity FROM books WHERE id = ?', [book_id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (!result.length) return res.status(404).json({ message: 'Book not found' });

    if (result[0].quantity < 1) return res.status(400).json({ message: 'Book not available' });

    // Insert into issued_books
    db.query(
      'INSERT INTO issued_books (user_id, book_id, issue_date, status) VALUES (?, ?, NOW(), "issued")',
      [user_id, book_id],
      (err2) => {
        if (err2) return res.status(500).json(err2);

        // Decrease book quantity
        db.query('UPDATE books SET quantity = quantity - 1 WHERE id = ?', [book_id]);
        res.json({ message: 'Book borrowed successfully' });
      }
    );
  });
};

// Return a book
exports.returnBook = (req, res) => {
  const { id } = req.params;

  db.query('SELECT * FROM issued_books WHERE id = ? AND status="issued"', [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (!result.length) return res.status(404).json({ message: 'Issued book not found' });

    const book_id = result[0].book_id;

    db.query(
      'UPDATE issued_books SET status="returned", return_date=NOW() WHERE id = ?',
      [id],
      (err2) => {
        if (err2) return res.status(500).json(err2);

        // Increase book quantity
        db.query('UPDATE books SET quantity = quantity + 1 WHERE id = ?', [book_id]);
        res.json({ message: 'Book returned successfully' });
      }
    );
  });
};

// Get all issued books
exports.getIssuedBooks = (req, res) => {
  db.query('SELECT * FROM issued_books', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};
