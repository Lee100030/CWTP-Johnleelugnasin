import { Link } from 'react-router-dom'
import SiteHeader from '../components/layout/SiteHeader.jsx'

export default function NotFound() {
  return (
    <div className="min-h-svh text-ink">
      <SiteHeader />
      <main className="grid min-h-[70svh] place-items-center px-5">
        <div className="max-w-lg text-center">
          <img
            src="/media/cwtp-logo.png"
            alt="Companion With The Poor"
            className="mx-auto h-20 w-20 object-contain"
          />
          <p className="mt-6 text-sm font-medium tracking-[0.16em] text-brand uppercase">404</p>
          <h1 className="mt-3 font-display text-4xl text-heading">This page is not on the map.</h1>
          <p className="mt-4 text-muted">Return home to the mission journey.</p>
          <Link to="/" className="btn-brand mt-8">
            Back home
          </Link>
        </div>
      </main>
    </div>
  )
}
