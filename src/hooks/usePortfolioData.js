import { useEffect, useState } from 'react'
import {
  getMissionSupport,
  getMissionTimeline,
  getProfile,
  getSiteContent,
  getYouthCampVideos,
} from '../services/firestoreService.js'
import { missionSupport, missionTimeline, profile, siteContent, youthCampVideos } from '../data/seedData.js'
import {
  normalizeProfile,
  normalizeSiteContent,
  normalizeSupport,
  normalizeTimeline,
} from '../data/normalize.js'

export function usePortfolioData(refreshKey = 0) {
  const [data, setData] = useState({
    profile: normalizeProfile(profile),
    siteContent: normalizeSiteContent(siteContent),
    missionSupport: normalizeSupport(missionSupport),
    missionTimeline: normalizeTimeline(missionTimeline),
    adminTimeline: missionTimeline,
    youthCampVideos,
    loading: true,
  })

  useEffect(() => {
    let cancelled = false

    if (refreshKey === 0) {
      setData((current) => ({ ...current, loading: true }))
    }

    Promise.all([getProfile(), getSiteContent(), getMissionSupport(), getMissionTimeline(), getYouthCampVideos()])
      .then(([nextProfile, nextSiteContent, nextSupport, nextTimeline, nextVideos]) => {
        if (!cancelled) {
          setData({
            profile: normalizeProfile(nextProfile),
            siteContent: normalizeSiteContent(nextSiteContent),
            missionSupport: normalizeSupport(nextSupport),
            missionTimeline: normalizeTimeline(nextTimeline),
            adminTimeline: nextTimeline,
            youthCampVideos: nextVideos,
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
