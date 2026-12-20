import { useState } from 'react'
import CoverHero from '../components/layout/CoverHero.jsx'
import MissionBrand from '../components/layout/MissionBrand.jsx'
import SiteFooter from '../components/layout/SiteFooter.jsx'
import SiteHeader from '../components/layout/SiteHeader.jsx'
import MissionWorkTab from '../components/tabs/MissionWorkTab.jsx'
import ProfessionalTab from '../components/tabs/ProfessionalTab.jsx'
import { usePortfolioData } from '../hooks/usePortfolioData.js'

export default function Home() {
  const { profile, siteContent, missionSupport, missionTimeline, youthCampVideos, professionalItems } =
    usePortfolioData()
  const [tab, setTab] = useState('mission')

  return (
    <div className="min-h-svh text-ink">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader tab={tab} onTabChange={setTab} profile={profile} siteContent={siteContent} />
      <CoverHero profile={profile} />
      <MissionBrand profile={profile} siteContent={siteContent} support={missionSupport} />

      <main
        id="main"
        className={
          tab === 'professional'
            ? 'professional-dark mt-10'
            : 'mx-auto max-w-5xl px-5 py-10 sm:py-14'
        }
      >
        {tab === 'mission' ? (
          <MissionWorkTab
            timeline={missionTimeline}
            videos={youthCampVideos}
            siteContent={siteContent}
          />
        ) : (
          <div className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
            <ProfessionalTab items={professionalItems} siteContent={siteContent} />
          </div>
        )}
      </main>

      <SiteFooter profile={profile} siteContent={siteContent} />
    </div>
  )
}
