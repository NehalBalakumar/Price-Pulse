const express = require('express')
const router = express.Router()
const db = require('../db/database')
const authMiddleware = require('../middleware/authMiddleware')

// Get all products for logged in user
router.get('/', authMiddleware, (req, res) => {
  try {
    const products = db.prepare(
      'SELECT * FROM products WHERE user_id = ? ORDER BY created_at DESC'
    ).all(req.user.id)
    res.json(products)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// Add a new product
router.post('/', authMiddleware, (req, res) => {
  const { name, url, image, current_price, original_price, target_price, currency, courier } = req.body

  if (!name || !url || !current_price) {
    return res.status(400).json({ message: 'Name, URL and price are required' })
  }

  try {
    const result = db.prepare(
      `INSERT INTO products 
       (user_id, name, url, image, current_price, original_price, target_price, currency, courier) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      req.user.id, name, url, image,
      current_price, original_price,
      target_price, currency || 'INR',
      courier || 'Amazon'
    )

    // Save first price history entry
    db.prepare(
      'INSERT INTO price_history (product_id, price) VALUES (?, ?)'
    ).run(result.lastInsertRowid, current_price)

    const product = db.prepare(
      'SELECT * FROM products WHERE id = ?'
    ).get(result.lastInsertRowid)

    res.status(201).json({ message: 'Product added successfully', product })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// Get single product with price history
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const product = db.prepare(
      'SELECT * FROM products WHERE id = ? AND user_id = ?'
    ).get(req.params.id, req.user.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    const history = db.prepare(
      'SELECT * FROM price_history WHERE product_id = ? ORDER BY checked_at ASC'
    ).all(req.params.id)

    res.json({ product, history })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// Delete a product
router.delete('/:id', authMiddleware, (req, res) => {
  try {
    db.prepare(
      'DELETE FROM price_history WHERE product_id = ?'
    ).run(req.params.id)

    db.prepare(
      'DELETE FROM products WHERE id = ? AND user_id = ?'
    ).run(req.params.id, req.user.id)

    res.json({ message: 'Product deleted successfully' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

module.exports = router