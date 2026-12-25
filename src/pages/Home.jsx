import HeroProfile from '../components/layout/HeroProfile.jsx'
import SiteFooter from '../components/layout/SiteFooter.jsx'
import SiteHeader from '../components/layout/SiteHeader.jsx'
import StorySection from '../components/sections/StorySection.jsx'
import SupportSection from '../components/sections/SupportSection.jsx'
import TimelineSection from '../components/sections/TimelineSection.jsx'
import YouthCampSection from '../components/sections/YouthCampSection.jsx'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { usePortfolioData } from '../hooks/usePortfolioData.js'

const sectionIds = ['story', 'timeline', 'videos', 'support']

export default function Home() {
  const { profile, siteContent, missionSupport, missionTimeline, youthCampVideos } = usePortfolioData()
  const activeId = useActiveSection(sectionIds)

  return (
    <div className="min-h-svh text-ink">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader profile={profile} siteContent={siteContent} activeId={activeId} onHome />

      <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <HeroProfile profile={profile} />
        <main id="main">
          <StorySection profile={profile} siteContent={siteContent} support={missionSupport} />
          <TimelineSection timeline={missionTimeline} siteContent={siteContent} />
          <YouthCampSection videos={youthCampVideos} siteContent={siteContent} />
          <SupportSection support={missionSupport} profile={profile} />
        </main>
        <SiteFooter profile={profile} siteContent={siteContent} />
      </div>
    </div>
  )
}
