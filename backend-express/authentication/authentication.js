// Sign up
const signup = async (req, res) => {
  const supabase = req.app.locals.supabase
  try {
    const { email, password, full_name, role } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    // Sign up user with Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: full_name || email,
          role: role || 'customer',
        },
      },
    })

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    return res.json({
      message: 'User created successfully',
      user: data.user,
      session: data.session,
    })
  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

// Sign in
const signin = async (req, res) => {
  const supabase = req.app.locals.supabase
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Missing email or password' })
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      return res.status(401).json({ error: error.message })
    }

    return res.json({
      message: 'Signed in successfully',
      user: data.user,
      session: data.session,
    })
  } catch (error) {
    console.error('Sign in error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

// Sign out
const signout = async (req, res) => {
  const supabase = req.app.locals.supabase
  try {
    const { error } = await supabase.auth.signOut()

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    return res.json({ message: 'Signed out successfully' })
  } catch (error) {
    console.error('Sign out error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

// Get current user
const getCurrentUser = async (req, res) => {
  const supabase = req.app.locals.supabase
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    if (!token) {
      return res.status(401).json({ error: 'Missing authorization token' })
    }

    const { data, error } = await supabase.auth.getUser(token)

    if (error || !data.user) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    // Return user with metadata (full_name, role stored in user metadata)
    return res.json({
      user: data.user,
      profile: {
        full_name: data.user.user_metadata?.full_name || data.user.email,
        role: data.user.user_metadata?.role || 'customer',
      },
    })
  } catch (error) {
    console.error('Get user error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

module.exports = {
  signup,
  signin,
  signout,
  getCurrentUser,
}
