import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { createBooking, getCurrentSession, isDemoLogin, isDemoMode } from '../services/api'
import type { Booking, NewBooking, UserSession } from '../types/app'
import './PortalPages.css'

const serviceOptions = ['House cleaning', 'Plumbing', 'Electrical', 'Heating & cooling']
const today = new Date().toISOString().slice(0, 10)

export default function BookingPage() {
  const [params] = useSearchParams()
  const requestedService = params.get('service')
  const [session, setSession] = useState<UserSession | null>(null)
  const [authState, setAuthState] = useState<'checking' | 'signed-in' | 'signed-out'>(isDemoLogin ? 'signed-in' : 'checking')
  const [form, setForm] = useState<NewBooking>({
    customerName: '', email: '', phone: '',
    service: serviceOptions.includes(requestedService ?? '') ? requestedService! : serviceOptions[0],
    date: '', time: '', address: '', notes: '',
  })
  const [savedBooking, setSavedBooking] = useState<Booking | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (isDemoLogin) return
    let active = true
    getCurrentSession()
      .then((user) => {
        if (!active) return
        setSession(user)
        setForm((current) => ({ ...current, customerName: user.name, email: user.email }))
        setAuthState('signed-in')
      })
      .catch(() => { if (active) setAuthState('signed-out') })
    return () => { active = false }
  }, [])

  function updateField(field: keyof NewBooking, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      setSavedBooking(await createBooking(form))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not create booking. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  if (savedBooking) {
    return <main className="portal-page"><Link className="brand portal-brand" to="/"><span className="brand-mark">S</span><span>serviceflow<span className="brand-ai">.ai</span></span></Link><section className="success-card"><span className="success-mark">✓</span><p className="eyebrow">REQUEST RECEIVED</p><h1>Your booking is on its way.</h1><p>We saved your {savedBooking.service.toLowerCase()} request for {savedBooking.date} at {savedBooking.time}.</p><p className="booking-reference">Reference <strong>{savedBooking.id}</strong> · Status <strong>{savedBooking.status}</strong></p><div className="success-actions"><Link className="button" to="/login">Go to dashboard <span aria-hidden="true">→</span></Link><Link className="text-link" to="/">Back home</Link></div></section></main>
  }

  return (
    <main className="portal-page booking-layout">
      <header className="portal-topbar"><Link className="brand" to="/"><span className="brand-mark">S</span><span>serviceflow<span className="brand-ai">.ai</span></span></Link><Link className="text-link" to="/">Back to home <span aria-hidden="true">↗</span></Link></header>
      <div className="booking-heading"><p className="eyebrow">LET'S GET IT SORTED</p><h1>Request a service</h1><p>Tell us what you need and choose a time that works.</p></div>
      {isDemoMode && <p className="demo-notice booking-notice">Demo mode: this request is stored in this browser only.</p>}
      {authState === 'checking' ? <p className="demo-notice booking-notice">Checking your sign-in…</p>
        : authState === 'signed-out' ? <section className="success-card"><p className="eyebrow">SIGN IN REQUIRED</p><h1>Sign in before booking.</h1><p>Your account keeps this request connected to your service history.</p><Link className="button" to="/login?next=%2Fbook">Sign in or create account <span aria-hidden="true">→</span></Link></section>
          : <form className="booking-form" onSubmit={handleSubmit}>
        <div className="form-section-title"><span>01</span><div><h2>Service details</h2><p>What would you like help with?</p></div></div>
        <label className="form-field">Service<select value={form.service} onChange={(event) => updateField('service', event.target.value)}>{serviceOptions.map((service) => <option key={service}>{service}</option>)}</select></label>
        <div className="form-grid"><label className="form-field">Preferred date<input type="date" min={today} required value={form.date} onChange={(event) => updateField('date', event.target.value)} /></label><label className="form-field">Preferred time<input type="time" required value={form.time} onChange={(event) => updateField('time', event.target.value)} /></label></div>
        <label className="form-field">Service address<input required value={form.address} onChange={(event) => updateField('address', event.target.value)} placeholder="Street address and city" /></label>
        <label className="form-field">Tell us a little more<textarea rows={3} value={form.notes} onChange={(event) => updateField('notes', event.target.value)} placeholder="What should the service professional know?" /></label>
        <div className="form-section-title contact-title"><span>02</span><div><h2>Your contact details</h2><p>So we can confirm the request with you.</p></div></div>
        <div className="form-grid"><label className="form-field">Full name<input autoComplete="name" required value={form.customerName} readOnly={Boolean(session)} onChange={(event) => updateField('customerName', event.target.value)} placeholder="Your name" /></label><label className="form-field">Phone number<input autoComplete="tel" type="tel" required value={form.phone} onChange={(event) => updateField('phone', event.target.value)} placeholder="Your phone number" /></label></div>
        <label className="form-field">Email address<input autoComplete="email" type="email" required value={form.email} readOnly={Boolean(session)} onChange={(event) => updateField('email', event.target.value)} placeholder="you@example.com" /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button form-submit" type="submit" disabled={busy}>{busy ? 'Sending request…' : 'Send booking request'} <span aria-hidden="true">→</span></button>
          </form>}
    </main>
  )
}
