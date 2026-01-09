require('dotenv').config()

const express = require('express')
const cors = require('cors')
const { createClient } = require('@supabase/supabase-js')
const { signup, signin, signout, getCurrentUser } = require('./authentication/authentication')

// ==================== Configuration ====================
const app = express()
const PORT = process.env.PORT || 3001

// ==================== Middleware ====================
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json())

// ==================== Supabase Setup ====================
const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)
app.locals.supabase = supabase

// ==================== Routes ====================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Authentication routes
app.post('/api/auth/signup', signup)
app.post('/api/auth/signin', signin)
app.post('/api/auth/signout', signout)
app.get('/api/auth/me', getCurrentUser)

// ==================== Error Handling ====================
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

// ==================== Server Start ====================
app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`)
  console.log(`CORS enabled for: ${process.env.CORS_ORIGIN || 'http://localhost:5173'}`)
})

