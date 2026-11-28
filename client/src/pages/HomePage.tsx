import { Link } from 'react-router-dom'
import '../App.css'

const services = [
  { icon: '✦', name: 'House cleaning', detail: 'A fresh start, room by room' },
  { icon: '⌁', name: 'Plumbing', detail: 'Repairs that keep life flowing' },
  { icon: 'ϟ', name: 'Electrical', detail: 'Safe help from skilled pros' },
  { icon: '❄', name: 'Heating & cooling', detail: 'Comfort in every season' },
]

export default function HomePage() {
  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="ServiceFlow AI home"><span className="brand-mark">S</span><span>serviceflow<span className="brand-ai">.ai</span></span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#services">Services</a><a href="#how-it-works">How it works</a><a href="#for-businesses">For businesses</a>
        </nav>
        <div className="header-actions">
          <Link className="sign-in" to="/login">Sign in</Link>
          <Link className="button button-small" to="/book">Get started <span aria-hidden="true">↗</span></Link>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> A better way to get things done</p>
            <h1>Good help makes<br />a <span>happy home.</span></h1>
            <p className="hero-description">Find trusted local pros, book a time that works, and keep every service detail in one simple place.</p>
            <div className="hero-actions"><Link className="button" to="/book">Explore services <span aria-hidden="true">↗</span></Link><a className="text-link" href="#how-it-works">See how it works <span aria-hidden="true">→</span></a></div>
            <div className="trust-note"><div className="avatar-stack" aria-hidden="true"><span>M</span><span>A</span><span>J</span></div><p><strong>Local pros, real people.</strong><br />Here when your home needs a hand.</p></div>
          </div>
          <div className="hero-art" aria-label="A sample upcoming home service booking">
            <div className="sun-shape" /><div className="floating-label label-top"><span className="label-check">✓</span> Your day, back on track</div>
            <article className="booking-card">
              <div className="booking-card-top"><span>UPCOMING SERVICE</span><span className="status-pill">Confirmed</span></div>
              <div className="booking-service"><div className="service-symbol">✦</div><div><h2>Home refresh</h2><p>Cleaning · 2 hours</p></div></div>
              <div className="booking-divider" />
              <div className="booking-details"><span className="detail-icon">◷</span><div><strong>Tomorrow, 9:30 AM</strong><small>Your provider will arrive on time</small></div></div>
              <div className="booking-details"><span className="detail-icon pin-icon">⌖</span><div><strong>At your place</strong><small>All the details in one spot</small></div></div>
              <div className="booking-footer"><span className="provider-avatar">JL</span><span><strong>Jamie Lee</strong><small>Home care professional</small></span><span className="rating">★ 4.9</span></div>
            </article>
            <div className="floating-label label-bottom"><span className="sparkle">✳</span> One less thing to worry about</div>
          </div>
        </section>

        <section className="service-section" id="services">
          <div className="section-heading"><div><p className="eyebrow">YOUR HOME, TAKEN CARE OF</p><h2>What can we help with?</h2></div><Link className="text-link" to="/book">View all services <span aria-hidden="true">→</span></Link></div>
          <div className="service-grid">{services.map((service) => <Link className="service-card" to={`/book?service=${encodeURIComponent(service.name)}`} key={service.name}><span className="service-icon">{service.icon}</span><span className="service-name">{service.name}</span><span className="service-detail">{service.detail}</span><span className="card-arrow" aria-hidden="true">↗</span></Link>)}</div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="how-intro"><p className="eyebrow">SIMPLE FROM THE START</p><h2>More time for<br />what matters.</h2><p>Getting the help you need should feel easy. We make it simple to find a pro and plan the work.</p></div>
          <div className="steps-list"><article className="step"><span className="step-number">01</span><div><h3>Tell us what you need</h3><p>Choose a service and share a few details about the job.</p></div></article><article className="step"><span className="step-number">02</span><div><h3>Choose a time that fits</h3><p>Find an appointment that works with your schedule.</p></div></article><article className="step"><span className="step-number">03</span><div><h3>Leave the rest to your pro</h3><p>Keep updates and service details together in one place.</p></div></article></div>
        </section>

        <section className="business-cta" id="for-businesses"><div><p className="eyebrow">FOR SERVICE BUSINESSES</p><h2>Spend less time juggling.<br /><span>More time doing great work.</span></h2></div><Link className="button button-light" to="/login?role=business">Grow with ServiceFlow <span aria-hidden="true">↗</span></Link></section>
      </main>
      <footer className="site-footer"><Link className="brand" to="/"><span className="brand-mark">S</span><span>serviceflow<span className="brand-ai">.ai</span></span></Link><p>Good service starts with a better flow.</p><span>© 2026 ServiceFlow AI</span></footer>
    </div>
  )
}
