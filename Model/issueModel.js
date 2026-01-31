const db = require('../Db/db');

// Issue a book
exports.issueBook = (data, cb) => {
  const sql = `
    INSERT INTO issued_books (user_id, book_id, issue_date, status)
    VALUES (?, ?, NOW(), 'issued')
  `;
  db.query(sql, [data.user_id, data.book_id], cb);
};

// Return a book
exports.returnBook = (id, cb) => {
  const sql = `
    UPDATE issued_books
    SET status='returned', return_date=NOW()
    WHERE id=? AND status='issued'
  `;
  db.query(sql, [id], cb);
};

// Get all issued books
exports.getIssuedBooks = (cb) => {
  const sql = `
    SELECT ib.id, u.name AS student, b.title AS book, ib.issue_date, ib.return_date, ib.status
    FROM issued_books ib
    JOIN users u ON ib.user_id = u.id
    JOIN books b ON ib.book_id = b.id
  `;
  db.query(sql, cb);
};
