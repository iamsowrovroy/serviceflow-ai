import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import BookingPage from './pages/BookingPage'
import DashboardPage from './pages/DashboardPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'

function NotFoundPage() {
  return <main className="portal-page not-found"><p className="eyebrow">PAGE NOT FOUND</p><h1>Let's get you back on track.</h1><Link className="button" to="/">Back to ServiceFlow <span aria-hidden="true">→</span></Link></main>
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/dashboard/customer" element={<DashboardPage />} />
        <Route path="/dashboard/business" element={<DashboardPage />} />
        <Route path="/dashboard/admin" element={<DashboardPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
