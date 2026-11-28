import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { OAuth2Client } from 'google-auth-library'
import User from '../models/User.js'
import { authEnabled, clearSession, issueSession, publicUser, requireAuth, requireDatabase } from '../middleware/auth.js'

const router = Router()
const googleClient = new OAuth2Client()
const allowedRoles = ['customer', 'business']
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function requireAuthEnabled(_request, response, next) {
  if (!authEnabled()) return response.status(503).json({ error: 'Real authentication is not enabled. Configure the server environment first.' })
  next()
}

router.use(requireAuthEnabled)

router.post('/register', requireDatabase, async (request, response) => {
  const { name, email, password, role } = request.body ?? {}
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 120) {
    return response.status(400).json({ error: 'Enter your name (2 to 120 characters).' })
  }
  if (typeof email !== 'string' || !emailPattern.test(email) || email.length > 254) {
    return response.status(400).json({ error: 'Enter a valid email address.' })
  }
  if (typeof password !== 'string' || password.length < 10 || password.length > 128) {
    return response.status(400).json({ error: 'Password must be 10 to 128 characters.' })
  }
  if (!allowedRoles.includes(role)) return response.status(400).json({ error: 'Choose a customer or business account.' })

  const normalizedEmail = email.trim().toLowerCase()
  if (await User.exists({ email: normalizedEmail })) {
    return response.status(409).json({ error: 'An account with this email already exists.' })
  }

  let user
  try {
    user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: await bcrypt.hash(password, 12),
      role,
    })
  } catch (error) {
    if (error.code === 11000) return response.status(409).json({ error: 'An account with this email already exists.' })
    throw error
  }
  issueSession(response, user)
  response.status(201).json({ user: publicUser(user) })
})

router.post('/login', requireDatabase, async (request, response) => {
  const { email, password } = request.body ?? {}
  if (typeof email !== 'string' || typeof password !== 'string') {
    return response.status(400).json({ error: 'Enter your email and password.' })
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash')
  const matches = user?.passwordHash ? await bcrypt.compare(password, user.passwordHash) : false
  if (!matches) return response.status(401).json({ error: 'Email or password is incorrect.' })

  issueSession(response, user)
  response.json({ user: publicUser(user) })
})

router.post('/google', requireDatabase, async (request, response) => {
  const { credential, role } = request.body ?? {}
  const clientId = process.env.GOOGLE_CLIENT_ID
  if (!clientId) return response.status(503).json({ error: 'Google sign-in is not configured on the server yet.' })
  if (typeof credential !== 'string' || credential.length > 10_000) {
    return response.status(400).json({ error: 'Google did not provide a valid sign-in credential.' })
  }

  const ticket = await googleClient.verifyIdToken({ idToken: credential, audience: clientId })
  const profile = ticket.getPayload()
  if (!profile?.sub || !profile.email || profile.email_verified !== true) {
    return response.status(401).json({ error: 'Use a verified Google account to sign in.' })
  }

  let user = await User.findOne({ googleSubject: profile.sub }).select('+googleSubject')
  if (!user) {
    const email = profile.email.toLowerCase()
    user = await User.findOne({ email }).select('+googleSubject')
    if (user) {
      if (user.googleSubject && user.googleSubject !== profile.sub) {
        return response.status(409).json({ error: 'This email is linked to a different Google account.' })
      }
      user.googleSubject = profile.sub
      await user.save()
    } else {
      if (!allowedRoles.includes(role)) return response.status(400).json({ error: 'Choose a customer or business account.' })
      try {
        user = await User.create({
          name: profile.name?.trim().slice(0, 120) || email.split('@')[0],
          email,
          googleSubject: profile.sub,
          role,
        })
      } catch (error) {
        if (error.code !== 11000) throw error
        user = await User.findOne({ $or: [{ email }, { googleSubject: profile.sub }] }).select('+googleSubject')
        if (!user) throw error
      }
    }
  }

  issueSession(response, user)
  response.json({ user: publicUser(user) })
})

router.get('/me', requireDatabase, requireAuth, (request, response) => {
  response.json({ user: publicUser(request.user) })
})

router.post('/logout', (_request, response) => {
  clearSession(response)
  response.status(204).end()
})

export default router
