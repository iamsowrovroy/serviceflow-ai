import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { isDemoLogin, signIn } from '../services/api'
import type { UserRole } from '../types/app'
import './PortalPages.css'

export default function LoginPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const initialRole = params.get('role') === 'business' ? 'business' : 'customer'
  const [role, setRole] = useState<UserRole>(initialRole)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      await signIn(email, password, role)
      navigate(`/dashboard/${role}`)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not sign in. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="portal-page auth-layout">
      <Link className="brand portal-brand" to="/"><span className="brand-mark">S</span><span>serviceflow<span className="brand-ai">.ai</span></span></Link>
      <section className="auth-card">
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Sign in to ServiceFlow</h1>
        <p className="form-intro">Manage your services and bookings in one place.</p>
        {isDemoLogin && <p className="demo-notice">Demo sign-in: use any valid email and a password of at least 6 characters. This does not verify identity.</p>}
        <form onSubmit={handleSubmit}>
          <label className="form-field">I am signing in as
            <select value={role} onChange={(event) => setRole(event.target.value as UserRole)}>
              <option value="customer">Customer</option><option value="business">Business owner</option><option value="admin">Admin</option>
            </select>
          </label>
          <label className="form-field">Email address
            <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
          </label>
          <label className="form-field">Password
            <input type="password" autoComplete="current-password" minLength={6} required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button form-submit" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'} <span aria-hidden="true">→</span></button>
        </form>
        <p className="form-footnote">New to ServiceFlow? <Link to="/book">Book a service</Link></p>
      </section>
      <p className="auth-caption">A calmer way to manage home services.</p>
    </main>
  )
}
