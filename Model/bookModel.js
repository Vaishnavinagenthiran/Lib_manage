const db = require('../Db/db');

exports.addBook = (bookData, callback) => {
  const sql = `
    INSERT INTO books (title, author, category, quantity)
    VALUES (?, ?, ?, ?)
  `;
  const values = [
    bookData.title,
    bookData.author,
    bookData.category,
    bookData.quantity
  ];

  db.query(sql, values, callback);
};

exports.getAllBooks = (callback) => {
  db.query('SELECT * FROM books', callback);
};

exports.getBookById = (id, callback) => {
  db.query('SELECT * FROM books WHERE id = ?', [id], callback);
};

exports.deleteBook = (id, callback) => {
  db.query('DELETE FROM books WHERE id = ?', [id], callback);
};

exports.updateBook = (id, data, callback) => {
  const sql = `
    UPDATE books
    SET title=?, author=?, category=?, quantity=?
    WHERE id=?
  `;
  db.query(sql, [
    data.title,
    data.author,
    data.category,
    data.quantity,
    id
  ], callback);
};
