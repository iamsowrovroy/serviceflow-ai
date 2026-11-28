import { parseCookie, stringifySetCookie } from 'cookie'
import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import User from '../models/User.js'

export const sessionCookieName = 'serviceflow_session'

export function authEnabled() {
  return process.env.AUTH_ENABLED === 'true'
}

export function requireDatabase(_request, response, next) {
  if (mongoose.connection.readyState !== 1) {
    return response.status(503).json({ error: 'Authentication requires a connected MongoDB database.' })
  }
  next()
}

export async function requireAuth(request, response, next) {
  try {
    const token = parseCookie(request.headers.cookie ?? '')[sessionCookieName]
    if (!token) return response.status(401).json({ error: 'Please sign in to continue.' })

    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(payload.sub)
    if (!user) return response.status(401).json({ error: 'Please sign in to continue.' })

    request.user = user
    next()
  } catch {
    response.status(401).json({ error: 'Your session has expired. Please sign in again.' })
  }
}

export function issueSession(response, user) {
  const jwtSecret = process.env.JWT_SECRET
  if (!jwtSecret || jwtSecret.length < 32) {
    throw new Error('JWT_SECRET must be set to a random value with at least 32 characters.')
  }

  const maxAge = 7 * 24 * 60 * 60
  const token = jwt.sign({ sub: user.id }, jwtSecret, { expiresIn: maxAge })
  response.setHeader('Set-Cookie', stringifySetCookie({ name: sessionCookieName, value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge,
  }))
}

export function clearSession(response) {
  response.setHeader('Set-Cookie', stringifySetCookie({ name: sessionCookieName, value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  }))
}

export function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role }
}
