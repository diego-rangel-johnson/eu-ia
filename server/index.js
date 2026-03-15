import express from 'express'
import cors from 'cors'
import crypto from 'crypto'

const app = express()
app.use(cors())
app.use(express.json())

// In-memory stores
const sessions = {}

const USERS = [
  {
    id: '1',
    email: 'demo@bluma.com',
    password: 'demo123',
    firstName: 'Diego',
    lastName: 'Rangel',
    avatar: null,
    workspace: 'My Workspace',
    tokenBalance: 300,
    plan: null,
    settings: {
      theme: 'light',
      autocomplete: false,
    }
  }
]

const PROJECTS = [
  {
    id: 'proj-1',
    userId: '1',
    name: 'New Editor Project',
    files: 1,
    thumbnails: ['#DBEAFE', '#F3F4F6', '#EDE9FE', '#F3F4F6'],
    updatedAt: new Date(Date.now() - 6 * 60 * 1000).toISOString(),
    type: 'video'
  },
  {
    id: 'proj-2',
    userId: '1',
    name: 'Product Launch Campaign',
    files: 3,
    thumbnails: ['#FCE7F3', '#DBEAFE', '#FEF3C7', '#F3F4F6'],
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    type: 'video'
  }
]

const COMMUNITY_ASSETS = Array.from({ length: 50 }, (_, i) => ({
  id: `asset-${i + 1}`,
  name: `Community Asset ${i + 1}`,
  type: 'video',
  tags: ['tiktok', 'video', 'trend'].slice(0, Math.floor(Math.random() * 3) + 1),
  author: `user${Math.floor(Math.random() * 20) + 1}`,
  views: Math.floor(Math.random() * 10000),
  color: ['#DBEAFE', '#FCE7F3', '#EDE9FE', '#FEF3C7', '#D1FAE5'][Math.floor(Math.random() * 5)]
}))

const POPULAR_TAGS = [
  { name: 'tiktok', count: 102 },
  { name: 'video', count: 101 },
  { name: 'tiktok trend', count: 20 },
  { name: 'tutorial', count: 18 },
  { name: 'reselling', count: 16 },
  { name: 'pet', count: 12 },
  { name: 'news', count: 12 },
  { name: 'cat', count: 12 },
  { name: 'animal', count: 11 },
  { name: 'fyp', count: 11 },
  { name: 'cute', count: 10 },
]

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 20,
    features: [
      '2,400 tokens/month',
      'All AI video models',
      'AI talking actors',
      'AI image generation',
      '1 slideshow clone at a time',
      '1 video clone at a time',
      'Remove Bluma watermark',
      '25GB cloud storage'
    ]
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 99,
    popular: true,
    features: [
      '11,880 tokens/month',
      '5 slideshow clones at a time',
      '3 video clones at a time',
      'Remove Bluma watermark',
      '200GB cloud storage',
      'Priority support'
    ]
  },
  {
    id: 'business',
    name: 'Business',
    price: 299,
    features: [
      '35,880 tokens/month',
      '20 slideshow clones at a time',
      '10 video clones at a time',
      'Remove Bluma watermark',
      '1TB cloud storage',
      '10GB max file size'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    features: [
      'Dedicated account team',
      'Full API access',
      'Advanced team controls',
      'Custom integrations',
      'SLA and security reviews'
    ]
  }
]

// Auth middleware
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token || !sessions[token]) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  req.user = sessions[token]
  next()
}

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body
  const user = USERS.find(u => u.email === email && u.password === password)
  if (!user) {
    return res.json({ success: false, error: 'Invalid credentials' })
  }
  const token = crypto.randomUUID()
  const { password: _, ...userData } = user
  sessions[token] = userData
  res.json({ success: true, user: userData, token })
})

app.post('/api/auth/logout', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (token) delete sessions[token]
  res.json({ success: true })
})

app.get('/api/auth/me', authMiddleware, (req, res) => {
  res.json({ success: true, user: req.user })
})

// Projects routes
app.get('/api/projects', authMiddleware, (req, res) => {
  const userProjects = PROJECTS.filter(p => p.userId === req.user.id)
  res.json({ success: true, projects: userProjects })
})

app.post('/api/projects', authMiddleware, (req, res) => {
  const project = {
    id: `proj-${crypto.randomUUID().slice(0, 8)}`,
    userId: req.user.id,
    name: req.body.name || 'Untitled Project',
    files: 0,
    thumbnails: ['#F3F4F6', '#F3F4F6', '#F3F4F6', '#F3F4F6'],
    updatedAt: new Date().toISOString(),
    type: req.body.type || 'video'
  }
  PROJECTS.push(project)
  res.json({ success: true, project })
})

// Assets routes
app.get('/api/assets', authMiddleware, (req, res) => {
  res.json({ success: true, assets: [], total: 0 })
})

app.get('/api/assets/community', (req, res) => {
  const { search, tag } = req.query
  let filtered = COMMUNITY_ASSETS
  if (tag) {
    filtered = filtered.filter(a => a.tags.includes(tag))
  }
  if (search) {
    filtered = filtered.filter(a => a.name.toLowerCase().includes(search.toLowerCase()))
  }
  res.json({
    success: true,
    assets: filtered,
    total: 112,
    showing: filtered.length,
    tags: POPULAR_TAGS
  })
})

// Settings routes
app.get('/api/settings', authMiddleware, (req, res) => {
  res.json({ success: true, settings: req.user.settings })
})

app.put('/api/settings', authMiddleware, (req, res) => {
  const user = USERS.find(u => u.id === req.user.id)
  if (user) {
    user.settings = { ...user.settings, ...req.body }
    sessions[req.headers.authorization.replace('Bearer ', '')].settings = user.settings
  }
  res.json({ success: true, settings: user.settings })
})

// Billing routes
app.get('/api/billing', authMiddleware, (req, res) => {
  res.json({
    success: true,
    billing: {
      currentPlan: req.user.plan,
      status: req.user.plan ? 'active' : 'No subscription',
      tokenBalance: req.user.tokenBalance
    }
  })
})

app.get('/api/plans', (req, res) => {
  res.json({ success: true, plans: PLANS })
})

// Support routes
app.post('/api/support/bug', authMiddleware, (req, res) => {
  const { title, description } = req.body
  if (!title || title.length < 3) {
    return res.json({ success: false, error: 'Title must be at least 3 characters' })
  }
  if (!description || description.length < 10) {
    return res.json({ success: false, error: 'Description must be at least 10 characters' })
  }
  res.json({ success: true, message: 'Bug report submitted' })
})

// Editor routes
app.get('/api/editor/:id', authMiddleware, (req, res) => {
  res.json({
    success: true,
    editor: {
      id: req.params.id,
      name: 'Untitled Editor',
      aspectRatio: '9:16',
      scenes: [],
      timeline: { duration: 0, tracks: [] }
    }
  })
})

app.post('/api/editor', authMiddleware, (req, res) => {
  const editorId = crypto.randomUUID()
  res.json({
    success: true,
    editor: {
      id: editorId,
      name: 'Untitled Editor',
      aspectRatio: '9:16',
      scenes: [],
      timeline: { duration: 0, tracks: [] }
    }
  })
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

const PORT = process.env.PORT || 5001
app.listen(PORT, () => {
  console.log(`Bluma API server running on port ${PORT}`)
  console.log(`Demo credentials: demo@bluma.com / demo123`)
})
