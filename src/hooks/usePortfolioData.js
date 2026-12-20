import { useEffect, useState } from 'react'
import {
  getMissionSupport,
  getMissionTimeline,
  getProfessionalItems,
  getProfile,
  getSiteContent,
  getYouthCampVideos,
} from '../services/firestoreService.js'
import {
  missionSupport,
  missionTimeline,
  professionalItems,
  profile,
  siteContent,
  youthCampVideos,
} from '../data/seedData.js'

export function usePortfolioData(refreshKey = 0) {
  const [data, setData] = useState({
    profile,
    siteContent,
    missionSupport,
    missionTimeline,
    youthCampVideos,
    professionalItems,
    loading: true,
  })

  useEffect(() => {
    let cancelled = false

    Promise.all([
      getProfile(),
      getSiteContent(),
      getMissionSupport(),
      getMissionTimeline(),
      getYouthCampVideos(),
      getProfessionalItems(),
    ])
      .then(([nextProfile, nextSiteContent, nextSupport, nextTimeline, nextVideos, nextProfessional]) => {
        if (!cancelled) {
          setData({
            profile: nextProfile,
            siteContent: nextSiteContent,
            missionSupport: nextSupport,
            missionTimeline: nextTimeline,
            youthCampVideos: nextVideos,
            professionalItems: nextProfessional,
            loading: false,
          })
        }
      })
      .catch(() => {
        if (!cancelled) {
          setData((current) => ({ ...current, loading: false }))
        }
      })

    return () => {
      cancelled = true
    }
  }, [refreshKey])

  return data
}
