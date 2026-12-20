import { useState } from 'react'
import { Link } from 'react-router-dom'
import ProfessionalManager from '../components/admin/ProfessionalManager.jsx'
import ProfileEditor from '../components/admin/ProfileEditor.jsx'
import SiteContentEditor from '../components/admin/SiteContentEditor.jsx'
import SupportEditor from '../components/admin/SupportEditor.jsx'
import TimelineManager from '../components/admin/TimelineManager.jsx'
import VideoManager from '../components/admin/VideoManager.jsx'
import { inputClass } from '../components/admin/fields.jsx'
import SiteHeader from '../components/layout/SiteHeader.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { usePortfolioData } from '../hooks/usePortfolioData.js'
import { seedFirestoreFromLocal } from '../services/firestoreService.js'

const tabs = [
  { id: 'profile', label: 'Profile' },
  { id: 'landing', label: 'Landing page' },
  { id: 'support', label: 'Mission support' },
  { id: 'timeline', label: 'Mission Timeline' },
  { id: 'videos', label: 'Youth Camp Videos' },
  { id: 'professional', label: 'Professional Info' },
]

export default function Admin() {
  const { user, ready, login, logout, firebaseReady } = useAuth()
  const [reloadKey, setReloadKey] = useState(0)
  const data = usePortfolioData(reloadKey)
  const [tab, setTab] = useState('profile')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [seedStatus, setSeedStatus] = useState('')

  async function onLogin(event) {
    event.preventDefault()
    const result = await login(email, password)
    setLoginError(result.ok ? '' : result.error)
  }

  async function publishSeed() {
    const result = await seedFirestoreFromLocal()
    setSeedStatus(result.ok ? 'Local seed data was written to Firestore.' : result.error)
    if (result.ok) setReloadKey((value) => value + 1)
  }

  if (!ready) {
    return <main className="grid min-h-svh place-items-center text-ink">Loading admin…</main>
  }

  return (
    <div className="min-h-svh text-ink">
      <SiteHeader />
      <main className="px-5 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm tracking-[0.16em] text-brand uppercase">Admin</p>
              <h1 className="mt-2 text-3xl font-medium text-heading">Live editor</h1>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <Link to="/" className="text-brand underline-offset-4 hover:underline">
                View site
              </Link>
              {user ? (
                <button type="button" onClick={logout}>
                  Sign out
                </button>
              ) : null}
            </div>
          </div>

          {!firebaseReady ? (
            <div className="mt-6 border border-line bg-panel p-4 text-sm text-muted">
              Firebase keys are not connected. Copy `.env.example` to `.env.local`, paste the
              `VITE_FIREBASE_*` values, then restart `npm run dev`. The public site is running on local
              seed data. Saving and uploads stay disabled until Firebase is connected.
            </div>
          ) : null}

          {firebaseReady && !user ? (
            <form className="mt-8 max-w-md space-y-4 border border-line bg-panel p-6" onSubmit={onLogin}>
              <h2 className="text-xl font-medium text-heading">Admin sign-in</h2>
              <p className="text-sm text-muted">
                Use the Email/Password user created in Firebase Authentication. Public sign-up is not
                offered on this site.
              </p>
              <input
                className={inputClass}
                type="email"
                autoComplete="username"
                placeholder="Email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <input
                className={inputClass}
                type="password"
                autoComplete="current-password"
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button type="submit" className="btn-brand">
                Sign in
              </button>
              {loginError ? <p className="text-sm text-brand">{loginError}</p> : null}
            </form>
          ) : null}

          {firebaseReady && user ? (
            <>
              <div className="mt-6 flex flex-wrap gap-2">
                {tabs.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`px-4 py-2 text-sm ${
                      tab === item.id ? 'bg-brand text-white' : 'border border-line text-ink'
                    }`}
                    onClick={() => setTab(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="border border-line px-4 py-2 text-sm"
                  onClick={publishSeed}
                >
                  Publish local seed data
                </button>
                {seedStatus ? <p className="text-sm text-muted">{seedStatus}</p> : null}
              </div>

              <div className="mt-8">
                {tab === 'profile' ? (
                  <ProfileEditor
                    key={`profile-${reloadKey}`}
                    profile={data.profile}
                    onSaved={() => setReloadKey((value) => value + 1)}
                  />
                ) : null}
                {tab === 'landing' ? (
                  <SiteContentEditor
                    key={`landing-${reloadKey}`}
                    siteContent={data.siteContent}
                    onSaved={() => setReloadKey((value) => value + 1)}
                  />
                ) : null}
                {tab === 'support' ? (
                  <SupportEditor
                    key={`support-${reloadKey}`}
                    support={data.missionSupport}
                    onSaved={() => setReloadKey((value) => value + 1)}
                  />
                ) : null}
                {tab === 'timeline' ? (
                  <TimelineManager
                    key={`timeline-${reloadKey}`}
                    timeline={data.missionTimeline}
                    onChanged={() => setReloadKey((value) => value + 1)}
                  />
                ) : null}
                {tab === 'videos' ? (
                  <VideoManager
                    key={`videos-${reloadKey}`}
                    videos={data.youthCampVideos}
                    onChanged={() => setReloadKey((value) => value + 1)}
                  />
                ) : null}
                {tab === 'professional' ? (
                  <ProfessionalManager
                    key={`professional-${reloadKey}`}
                    items={data.professionalItems}
                    onChanged={() => setReloadKey((value) => value + 1)}
                  />
                ) : null}
              </div>
            </>
          ) : null}

          {!firebaseReady ? (
            <div className="mt-8 border border-line bg-panel p-5 text-sm text-muted">
              Preview of the current seed content is available on the public site. Connect Firebase and
              sign in to edit the landing page, mission support, timeline, videos, and professional items.
            </div>
          ) : null}
        </div>
      </main>
    </div>
  )
}
