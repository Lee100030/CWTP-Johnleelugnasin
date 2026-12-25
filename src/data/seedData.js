export const profile = {
  id: 'main',
  name: 'Johnlee Lugnasin',
  title: 'Missionary IT',
  subtitle: 'Head of ICT · Companion With The Poor',
  tagline: 'Missionary IT',
  bio: 'I serve as Missionary IT and Head of ICT with Companion With The Poor, keeping people, tools, and communication ready for church planting with poor urban communities.',
  location: 'Montalban, Rizal, Philippines',
  photoUrl: '',
  photoMono: false,
  coverUrl: '/media/cover-mission-walk.jpg',
  missionStatement:
    'I care for the ICT work that supports Companion With The Poor in each assigned area.',
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/Johnleelugnasin30' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/johnlee.lugnasin.2024' },
    { id: 'cwtp', label: 'Companion With The Poor', href: 'https://companionwiththepoor.org/' },
  ],
}

export const siteContent = {
  id: 'main',
  cwtpUrl: 'https://companionwiththepoor.org/',
  storyEyebrow: 'Calling',
  storyTitle: 'Missionary IT with Companion With The Poor',
  storyBody:
    'I serve as Missionary IT with Companion With The Poor. The work follows the mission field: keeping people, tools, and communication ready so the gospel can be shared with poor urban communities.',
  timelineTitle: 'Mission timeline',
  youthCampEyebrow: 'Youth Camp',
  youthCampTitle: 'Camp videos',
  footerOrg: 'Companion With The Poor',
}

export const missionSupport = {
  id: 'main',
  heading: 'Partner with My Mission',
  goalPesos: 30000,
  currentAmount: 0,
  partnersNeeded: 6,
  partnersFilled: 0,
  partnerAmount: 5000,
  verse: '“The harvest is plentiful, but the workers are few.”',
  verseRef: '(Matthew 9:37)',
  invitation:
    'I am currently raising ₱30,000 to support my ongoing needs in mission work and education. I am looking for 6 mission partners to give ₱5,000 each to reach this goal. If you would like to be part of what God is doing through this journey, any support—big or small—makes a meaningful difference. Thank you for your generosity and prayers.',
  questionPrompt: 'If you have another question, please contact me on',
  facebookUrl: 'https://www.facebook.com/johnlee.lugnasin.2024',
  donateButton: 'Give',
  bank: {
    name: 'BANCO DE ORO',
    accountName: 'Companion with the Poor, Inc.',
    accountType: 'Peso (PhP) Savings Account',
    accountNumber: '00-6780-8944-69',
  },
  payments: [
    {
      id: 'gcash',
      label: 'GCash',
      accountName: '',
      accountNumber: '',
      note: 'Add the GCash name and number in /admin.',
    },
    {
      id: 'gotyme',
      label: 'GoTyme Bank',
      accountName: '',
      accountNumber: '',
      note: 'Add the GoTyme Bank name and number in /admin.',
    },
    {
      id: 'bdo',
      label: 'BDO',
      accountName: 'Companion with the Poor, Inc.',
      accountNumber: '00-6780-8944-69',
      note: 'BANCO DE ORO · Peso (PhP) Savings Account. Please note missionary name: Johnlee Lugnasin.',
    },
  ],
}

export const missionTimeline = [
  {
    id: 'cavite-pugad-ibon',
    years: '2018 – 2021',
    title: 'MIT 1st Area · Cavite, Pugad Ibon',
    story:
      'First mission assignment in Cavite, Pugad Ibon. These photos are from that first area.',
    photos: [
      {
        url: '/media/mission/cavite-01.png',
        alt: 'Cavite, Pugad Ibon — gathering with guitar',
      },
      {
        url: '/media/mission/cavite-02.png',
        alt: 'Cavite, Pugad Ibon — community group',
      },
      {
        url: '/media/mission/cavite-03.png',
        alt: 'Cavite, Pugad Ibon — circle gathering',
      },
    ],
    order: 1,
  },
  {
    id: 'montalban-afp-pnp',
    years: '2021 – 2023',
    title: 'Montalban · AFP/PNP Area',
    story:
      'Mission assignment in the Montalban AFP/PNP Area. These photos are from that area.',
    photos: [
      {
        url: '/media/mission/afp-pnp-01.jpg',
        alt: 'Montalban, AFP/PNP Area — river crossing',
      },
      {
        url: '/media/mission/afp-pnp-02.png',
        alt: 'Montalban, AFP/PNP Area — home gathering',
      },
      {
        url: '/media/mission/afp-pnp-03.jpg',
        alt: 'Montalban, AFP/PNP Area — children’s gathering',
      },
    ],
    order: 2,
  },
  {
    id: 'montalban-manggahan',
    years: '2023 – 2025',
    title: 'Montalban · Manggahan',
    story:
      'Mission assignment in Montalban, Manggahan. These photos are from that area.',
    photos: [
      {
        url: '/media/mission/manggahan-01.jpg',
        alt: 'Montalban, Manggahan — neighborhood visit',
      },
      {
        url: '/media/mission/manggahan-02.jpg',
        alt: 'Montalban, Manggahan — community gathering',
      },
      {
        url: '/media/mission/manggahan-03.png',
        alt: 'Montalban, Manggahan — circle gathering',
      },
    ],
    order: 3,
  },
  {
    id: 'maly',
    years: '2025 – Present',
    title: 'Maly',
    story:
      'Current assignment in Maly, Brgy. Pahati, Montalban. Head of ICT, Companion With The Poor.',
    photos: [
      {
        url: '/media/mission/maly-01.jpg',
        alt: 'Maly, Brgy. Pahati — neighborhood gathering',
      },
      {
        url: '/media/mission/maly-02.jpg',
        alt: 'Maly, Brgy. Pahati — community meeting',
      },
      {
        url: '/media/mission/maly-03.jpg',
        alt: 'Maly, Brgy. Pahati — signing',
      },
    ],
    order: 4,
  },
]

export const youthCampVideos = [
  {
    id: 'youth-camp-placeholder-1',
    title: 'Youth Camp video',
    year: '',
    duration: '',
    campName: 'Youth Camp',
    description:
      'Placeholder for a Youth Camp video. Upload an MP4 or paste a YouTube, Vimeo, or Drive link from /admin.',
    thumbnailUrl: '',
    sourceType: 'link',
    videoUrl: '',
    storagePath: '',
    order: 1,
  },
  {
    id: 'youth-camp-placeholder-2',
    title: 'Youth Camp highlight',
    year: '',
    duration: '',
    campName: 'Youth Camp',
    description:
      'Second placeholder card for camp footage. Replace the title, year, and video from /admin when the files are ready.',
    thumbnailUrl: '',
    sourceType: 'link',
    videoUrl: '',
    storagePath: '',
    order: 2,
  },
]
