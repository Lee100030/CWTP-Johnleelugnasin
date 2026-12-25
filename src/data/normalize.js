import {
  missionSupport as seedSupport,
  missionTimeline as seedTimeline,
  profile as seedProfile,
  siteContent as seedSiteContent,
} from './seedData.js'

const staleProfileTitles = new Set(['Head of ICT at Companion With The Poor', 'Missionary'])
const staleTimelineTitles = {
  'cavite-pugad-ibon': ['Cavite, Pugad Ibon', 'MIT 1st area - Cavite, Pugad Ibon'],
  'montalban-afp-pnp': ['Montalban — AFP/PNP Area', 'Montalban - AFP/PNP Area'],
  'montalban-manggahan': ['Montalban — Manggahan', 'Montalban - Manggahan'],
}

export function formatPesos(value) {
  const amount = Number(value) || 0
  return `₱${amount.toLocaleString('en-PH')}`
}

export function normalizeProfile(profile = {}) {
  const next = { ...seedProfile, ...profile }
  if (!profile.subtitle || staleProfileTitles.has(profile.title)) {
    next.title = seedProfile.title
    next.subtitle = seedProfile.subtitle
    next.tagline = seedProfile.tagline
  }
  if (!profile.location || profile.location === 'Brgy. Pahati, Montalban') {
    next.location = seedProfile.location
  }
  if (!profile.bio || profile.bio.startsWith('I serve as Head of ICT at Companion With The Poor.')) {
    next.bio = seedProfile.bio
  }
  next.photoMono = profile.photoMono === true
  next.coverUrl = profile.coverUrl || seedProfile.coverUrl
  next.socials = Array.isArray(profile.socials) && profile.socials.length ? profile.socials : seedProfile.socials
  return next
}

export function normalizeSiteContent(siteContent = {}) {
  return {
    ...seedSiteContent,
    ...siteContent,
    storyEyebrow: siteContent.storyEyebrow || seedSiteContent.storyEyebrow,
    storyTitle: siteContent.storyTitle || seedSiteContent.storyTitle,
    storyBody: siteContent.storyBody || seedSiteContent.storyBody,
  }
}

function paymentsFromSupport(support) {
  if (Array.isArray(support.payments) && support.payments.length) {
    return seedSupport.payments.map((seedPayment) => {
      const current = support.payments.find((item) => item.id === seedPayment.id) || {}
      return { ...seedPayment, ...current }
    })
  }

  return seedSupport.payments.map((payment) => {
    if (payment.id !== 'bdo') return payment
    return {
      ...payment,
      accountName: support.bank?.accountName || payment.accountName,
      accountNumber: support.bank?.accountNumber || payment.accountNumber,
    }
  })
}

export function normalizeSupport(support = {}) {
  const invitationLooksStale =
    !support.invitation ||
    support.invitation.includes('I’m inviting you to be part of my mission journey')

  return {
    ...seedSupport,
    ...support,
    heading: support.heading || seedSupport.heading,
    goalPesos: Number(support.goalPesos) || seedSupport.goalPesos,
    currentAmount: Number(support.currentAmount) || 0,
    partnersNeeded: Number(support.partnersNeeded) || seedSupport.partnersNeeded,
    partnersFilled: Number(support.partnersFilled) || 0,
    partnerAmount: Number(support.partnerAmount) || seedSupport.partnerAmount,
    invitation: invitationLooksStale ? seedSupport.invitation : support.invitation,
    bank: {
      ...seedSupport.bank,
      ...(support.bank || {}),
    },
    payments: paymentsFromSupport(support),
  }
}

export function normalizeTimeline(timeline = []) {
  const seedById = Object.fromEntries(seedTimeline.map((era) => [era.id, era]))

  return timeline
    .filter((era) => era.id !== 'mit-graduation')
    .map((era) => {
      const seed = seedById[era.id]
      if (!seed) {
        return { ...era, photos: Array.isArray(era.photos) ? era.photos : [] }
      }

      const staleTitles = staleTimelineTitles[era.id] || []
      const staleStories = {
        maly: 'Current assignment in Maly, Brgy. Pahati, Montalban. These photos are from that area.',
      }
      const useSeedCopy = !era.title || staleTitles.includes(era.title)
      const useSeedStory = useSeedCopy || era.story === staleStories[era.id]

      return {
        ...seed,
        ...era,
        title: useSeedCopy ? seed.title : era.title,
        story: useSeedStory ? seed.story : era.story || seed.story,
        years: era.years || seed.years,
        photos: Array.isArray(era.photos) ? era.photos : seed.photos,
      }
    })
}
