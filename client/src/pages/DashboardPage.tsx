import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getBookings, getCurrentSession, getSession, isDemoLogin, isDemoMode, signOut, updateBookingStatus } from '../services/api'
import type { Booking, UserRole } from '../types/app'
import './PortalPages.css'

const roleLabels: Record<UserRole, string> = { customer: 'Customer', business: 'Business owner', admin: 'Admin' }

export default function DashboardPage() {
  const { pathname } = useLocation()
  const roleSegment = pathname.split('/').filter(Boolean).pop()
  const role: UserRole = roleSegment === 'business' || roleSegment === 'admin' ? roleSegment : 'customer'
  const navigate = useNavigate()
  const [session, setSession] = useState(() => getSession())
  const sessionEmail = session?.email
  const [bookings, setBookings] = useState<Booking[]>([])
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState('')
  const [welcomeDate] = useState(() => new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }))
  const customerBookings = role === 'customer' && sessionEmail ? bookings.filter((booking) => booking.email === sessionEmail) : bookings

  useEffect(() => {
    let active = true
    getCurrentSession()
      .then((user) => {
        if (!active) return
        setSession(user)
        if (user.role !== role) {
          navigate(`/dashboard/${user.role}`, { replace: true })
          return
        }
        getBookings().then((result) => { if (active) setBookings(result) })
          .catch((caught: unknown) => {
            if (active) setError(caught instanceof Error ? caught.message : 'Could not load bookings.')
          })
      })
      .catch((caught: unknown) => {
        if (!active) return
        setError(caught instanceof Error ? caught.message : 'Could not load your account.')
        navigate('/login', { replace: true })
      })
    return () => { active = false }
  }, [navigate, role])

  async function handleConfirm(booking: Booking) {
    setUpdatingId(booking.id)
    setError('')
    try {
      const updated = await updateBookingStatus(booking.id, 'Confirmed')
      setBookings((current) => current.map((item) => item.id === updated.id ? updated : item))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not update booking.')
    } finally {
      setUpdatingId('')
    }
  }

  async function handleSignOut() {
    try {
      await signOut()
      navigate('/')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not sign out.')
    }
  }

  const pageTitle = role === 'customer' ? 'Your services, at a glance.' : role === 'business' ? 'Keep every job moving.' : 'A clear view of the platform.'
  const pageSubtitle = role === 'customer' ? 'See upcoming visits and keep your requests together.' : role === 'business' ? 'Review requests, confirm work, and stay on top of your day.' : 'Monitor service activity across ServiceFlow.'
  const pendingCount = bookings.filter((booking) => booking.status === 'Pending').length
  const confirmedCount = bookings.filter((booking) => booking.status === 'Confirmed').length
  const completedCount = bookings.filter((booking) => booking.status === 'Completed').length
  const displayBookings = role === 'customer' ? customerBookings : bookings

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <Link className="brand" to="/"><span className="brand-mark">S</span><span>serviceflow<span className="brand-ai">.ai</span></span></Link>
        <p className="sidebar-label">WORKSPACE</p>
        <Link className="side-link side-link-active" to={`/dashboard/${role}`}><span>▦</span> Overview</Link>
        <Link className="side-link" to="/book"><span>＋</span> New booking</Link>
        <p className="sidebar-label side-label-spaced">VIEW AS</p>
        <Link className={`side-link ${role === 'customer' ? 'side-link-selected' : ''}`} to="/dashboard/customer"><span>◉</span> Customer</Link>
        <Link className={`side-link ${role === 'business' ? 'side-link-selected' : ''}`} to="/dashboard/business"><span>⌂</span> Business</Link>
        <Link className={`side-link ${role === 'admin' ? 'side-link-selected' : ''}`} to="/dashboard/admin"><span>▤</span> Admin</Link>
        <div className="sidebar-bottom"><span className="provider-avatar">{(session?.name ?? 'SF').slice(0, 2).toUpperCase()}</span><span><strong>{session?.name ?? 'Demo workspace'}</strong><small>{session?.email ?? roleLabels[role]}</small></span><button className="signout-button" onClick={handleSignOut} aria-label="Sign out">↗</button></div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>{roleLabels[role]} dashboard</span></div><Link className="button button-small" to="/book">＋ New booking</Link></header>
        <section className="dashboard-content">
          {isDemoMode && <p className="demo-notice dashboard-notice">Demo bookings · changes are saved in this browser only.</p>}
          {isDemoLogin && <p className="demo-notice dashboard-notice">Demo sign-in · identity and role access are not secured yet.</p>}
          <div className="dashboard-welcome"><div><p className="eyebrow">{roleLabels[role].toUpperCase()} WORKSPACE</p><h1>{pageTitle}</h1><p>{pageSubtitle}</p></div><div className="welcome-date">{welcomeDate}</div></div>

          <div className="metric-grid">
            <article className="metric-card"><span className="metric-label">{role === 'customer' ? 'My bookings' : 'Total bookings'}</span><strong>{role === 'customer' ? customerBookings.length : bookings.length}</strong><span className="metric-caption">Across your workspace</span></article>
            <article className="metric-card"><span className="metric-label">Pending requests</span><strong>{role === 'customer' ? customerBookings.filter((booking) => booking.status === 'Pending').length : pendingCount}</strong><span className="metric-caption">Need a response</span></article>
            <article className="metric-card"><span className="metric-label">Confirmed</span><strong>{role === 'customer' ? customerBookings.filter((booking) => booking.status === 'Confirmed').length : confirmedCount}</strong><span className="metric-caption">Ready to go</span></article>
            <article className="metric-card metric-card-soft"><span className="metric-label">Completed jobs</span><strong>{completedCount}</strong><span className="metric-caption">Service history</span></article>
          </div>

          <section className="dashboard-panel">
            <div className="panel-heading"><div><p className="eyebrow">RECENT ACTIVITY</p><h2>{role === 'customer' ? 'Your bookings' : role === 'business' ? 'Service requests' : 'Platform bookings'}</h2></div><Link className="text-link" to="/book">Create booking <span aria-hidden="true">→</span></Link></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            {displayBookings.length === 0 ? <div className="empty-state"><span>✦</span><h3>No bookings yet</h3><p>Your next service request will appear here.</p><Link className="button button-small" to="/book">Book a service <span aria-hidden="true">→</span></Link></div> : (
              <div className="booking-table-wrap"><table className="booking-table"><thead><tr><th>Service</th><th>{role === 'customer' ? 'Date & time' : 'Customer'}</th><th>Status</th><th>Address</th>{role === 'business' && <th>Action</th>}</tr></thead><tbody>{displayBookings.map((booking) => <tr key={booking.id}><td><strong>{booking.service}</strong><small>{booking.id}</small></td><td><strong>{role === 'customer' ? new Date(`${booking.date}T00:00:00`).toLocaleDateString() : booking.customerName}</strong><small>{role === 'customer' ? booking.time : booking.email}</small></td><td><span className={`status-badge status-${booking.status.toLowerCase().replace(' ', '-')}`}>{booking.status}</span></td><td>{booking.address}</td>{role === 'business' && <td>{booking.status === 'Pending' ? <button className="table-action" onClick={() => handleConfirm(booking)} disabled={updatingId === booking.id}>{updatingId === booking.id ? 'Saving…' : 'Confirm'}</button> : <span className="table-dash">—</span>}</td>}</tr>)}</tbody></table></div>
            )}
          </section>

          {role === 'admin' && <section className="dashboard-panel admin-panel"><div className="panel-heading"><div><p className="eyebrow">PLATFORM HEALTH</p><h2>Business overview</h2></div><span className="status-badge status-confirmed">All systems ready</span></div><div className="business-list"><div><span className="business-avatar">HC</span><span><strong>Home Care Collective</strong><small>Cleaning · 12 active providers</small></span><span className="status-badge status-confirmed">Active</span></div><div><span className="business-avatar business-avatar-blue">FP</span><span><strong>Flow Plumbing Co.</strong><small>Plumbing · 8 active providers</small></span><span className="status-badge status-confirmed">Active</span></div></div></section>}
        </section>
      </main>
    </div>
  )
}
