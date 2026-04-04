const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
const authRoutes = require('./routes/auth')
const productRoutes = require('./routes/products')

app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)

// Base route
app.get('/', (req, res) => {
  res.json({ message: '🚀 PricePulse API is running!' })
})

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`)
})