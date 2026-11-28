import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { googleClientId, isDemoLogin, registerAccount, signIn, signInWithGoogle } from '../services/api'
import type { UserRole } from '../types/app'
import GoogleSignInButton from './GoogleSignInButton'
import './PortalPages.css'

type AuthMode = 'login' | 'register'

export default function LoginPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const initialRole = params.get('role') === 'business' ? 'business' : 'customer'
  const postLoginPath = () => params.get('next') === '/book' ? '/book' : null
  const [role, setRole] = useState<UserRole>(initialRole)
  const [mode, setMode] = useState<AuthMode>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const user = mode === 'register'
        ? await registerAccount(name, email, password, role)
        : await signIn(email, password, role)
      navigate(postLoginPath() ?? `/dashboard/${user.role}`)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not sign in. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  async function handleGoogleCredential(credential: string) {
    setError('')
    setBusy(true)
    try {
      const user = await signInWithGoogle(credential, role)
      navigate(postLoginPath() ?? `/dashboard/${user.role}`)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Google sign-in failed. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode)
    setError('')
  }

  function explainGoogleSetup() {
    setError(!googleClientId
      ? 'Google sign-in is not connected yet. Add the Google Web Client ID to client/.env.local and server/.env.'
      : 'Demo login is enabled. Turn off VITE_DEMO_LOGIN after MongoDB and server authentication are configured.')
  }

  return (
    <main className="portal-page auth-layout">
      <Link className="brand portal-brand" to="/"><span className="brand-mark">S</span><span>serviceflow<span className="brand-ai">.ai</span></span></Link>
      <section className="auth-card">
        <p className="eyebrow">{mode === 'login' ? 'WELCOME BACK' : 'GET STARTED'}</p>
        <h1>{mode === 'login' ? 'Sign in to ServiceFlow' : 'Create your account'}</h1>
        <p className="form-intro">{mode === 'login' ? 'Manage your services and bookings in one place.' : 'A few details to get your service workspace ready.'}</p>
        {isDemoLogin && <p className="demo-notice">Demo mode: email and password sign-in are local only. Google sign-in needs database and OAuth setup.</p>}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && <label className="form-field">Your name
            <input autoComplete="name" minLength={2} maxLength={120} required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your full name" />
          </label>}
          <label className="form-field">I am a
            <select value={role} onChange={(event) => setRole(event.target.value as UserRole)}>
              <option value="customer">Customer</option>
              <option value="business">Business owner</option>
              {isDemoLogin && <option value="admin">Admin (demo)</option>}
            </select>
          </label>
          <label className="form-field">Email address
            <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
          </label>
          <label className="form-field">Password
            <input type="password" autoComplete={mode === 'register' ? 'new-password' : 'current-password'} minLength={mode === 'register' ? 10 : 1} maxLength={128} required value={password} onChange={(event) => setPassword(event.target.value)} placeholder={mode === 'register' ? 'At least 10 characters' : 'Your password'} />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button form-submit" type="submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'register' ? 'Create account' : 'Sign in'} <span aria-hidden="true">→</span></button>
        </form>

        <div className="auth-divider"><span>or continue with</span></div>
        {googleClientId && !isDemoLogin
          ? <GoogleSignInButton clientId={googleClientId} onCredential={handleGoogleCredential} />
          : <button className="google-signin-fallback" type="button" onClick={explainGoogleSetup}><span aria-hidden="true">G</span> Continue with Google</button>}
        {(!googleClientId || isDemoLogin) && <p className="auth-setup-note">Setup required: Google Web Client ID, MongoDB, and real authentication.</p>}

        <p className="form-footnote">
          {mode === 'login' ? 'New to ServiceFlow?' : 'Already have an account?'}{' '}
          <button type="button" onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Create an account' : 'Sign in'}
          </button>
        </p>
      </section>
      <p className="auth-caption">A calmer way to manage home services.</p>
    </main>
  )
}
