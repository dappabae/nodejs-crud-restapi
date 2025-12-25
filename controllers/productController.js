const db = require('../config/database');

exports.createProduct = (req, res) => {
  const { category_id, name, price } = req.body;
  db.query(
    'INSERT INTO products (category_id, name, price) VALUES (?, ?, ?)',
    [category_id, name, price],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: 'Product created', id: result.insertId });
    }
  );
};

exports.getAllProducts = (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getProductById = (req, res) => {
  db.query('SELECT * FROM products WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results[0] || {});
  });
};

exports.updateProduct = (req, res) => {
  const { category_id, name, price } = req.body;
  db.query(
    'UPDATE products SET category_id = ?, name = ?, price = ? WHERE id = ?',
    [category_id, name, price, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Product updated' });
    }
  );
};

exports.deleteProduct = (req, res) => {
  db.query('DELETE FROM products WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Product deleted' });
  });
};
