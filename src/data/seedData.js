export const profile = {
  id: 'main',
  name: 'Johnlee Lugnasin',
  title: 'Head of ICT at Companion With The Poor',
  tagline: 'Missionary',
  bio: 'I serve as Head of ICT at Companion With The Poor. The work follows the mission field: keeping people, tools, and communication ready for church planting with poor urban communities.',
  location: 'Brgy. Pahati, Montalban',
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
  brandTitle: 'Be part of our mission',
  brandLead: 'I can’t do this alone.',
  brandBody: 'Send us as your missionaries for the poor and share the gospel.',
  brandButton: 'Work with me in mission',
  timelineTitle: 'Mission timeline',
  youthCampEyebrow: 'Youth Camp',
  youthCampTitle: 'Camp videos',
  professionalEyebrow: 'Professional',
  professionalTitle: 'Work and study',
  educationTitle: 'Education',
  rolesTitle: 'Roles',
  stackTitle: 'Software and IT stack',
  projectTitle: 'Featured software project',
  creativeTitle: 'Featured creative work',
  footerOrg: 'Companion With The Poor',
}

export const missionSupport = {
  id: 'main',
  goalPesos: 30000,
  partnersNeeded: 6,
  verse: '“The harvest is plentiful, but the workers are few.”',
  verseRef: '(Matthew 9:37)',
  invitation:
    'I’m inviting you to be part of my mission journey. I am currently raising ₱30,000 to help cover my needs as I continue serving in the mission field and finishing my studies. Right now, I am praying and looking for 6 people willing to partner with me at ₱5,000 each to reach the full goal. Whether you can give, share, or pray, your support means so much. Thank you for walking this journey with me!',
  questionPrompt: 'If you have another question, please contact me on',
  facebookUrl: 'https://www.facebook.com/johnlee.lugnasin.2024',
  donateButton: 'Donate',
  bank: {
    name: 'BANCO DE ORO',
    accountName: 'Companion with the Poor, Inc.',
    accountType: 'Peso (PhP) Savings Account',
    accountNumber: '00-6780-8944-69',
  },
}

export const missionTimeline = [
  {
    id: 'mit-graduation',
    years: '2018 – 2020',
    title: 'MIT Graduation',
    story: 'Missionary in Training graduation.',
    photos: [
      {
        url: '/media/mission/mit-graduation-01.png',
        alt: 'MIT Graduation — class in teal',
        span: true,
        ratio: '3/2',
      },
      {
        url: '/media/mission/mit-graduation-02.png',
        alt: 'MIT Graduation — certificate presentation',
        span: true,
        ratio: '3/2',
      },
    ],
    order: 0,
  },
  {
    id: 'cavite-pugad-ibon',
    years: '2018 – 2021',
    title: 'Cavite, Pugad Ibon',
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
    title: 'Montalban — AFP/PNP Area',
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
        span: true,
      },
      {
        url: '/media/mission/afp-pnp-03.jpg',
        alt: 'Montalban, AFP/PNP Area — children’s gathering',
        span: true,
      },
    ],
    order: 2,
  },
  {
    id: 'montalban-manggahan',
    years: '2023 – 2025',
    title: 'Montalban — Manggahan',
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
        span: true,
      },
      {
        url: '/media/mission/manggahan-03.png',
        alt: 'Montalban, Manggahan — circle gathering',
        wide: true,
      },
    ],
    order: 3,
  },
  {
    id: 'maly',
    years: '2025 – Present',
    title: 'Maly',
    story:
      'Current assignment in Maly, Brgy. Pahati, Montalban. These photos are from that area.',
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

export const professionalItems = [
  {
    id: 'edu-bsit',
    type: 'education',
    title: '4th-Year BSIT Student (BSIT 4-B)',
    subtitle: 'Colegio de Montalban · Graduating 2027',
    description: 'Class Mayor & Section Focal Person',
    url: '',
    imageUrl: '',
    tags: ['BSIT 4-B', 'Class Mayor', 'Section Focal Person'],
    order: 1,
  },
  {
    id: 'role-cwtp-ict',
    type: 'role',
    title: 'Head of ICT Department',
    subtitle: 'Companion With The Poor (CWTP)',
    description:
      'Leads ICT for Companion With The Poor, a nonprofit that plants holistic churches with poor urban communities.',
    url: 'https://companionwiththepoor.org/',
    imageUrl: '',
    tags: [],
    order: 2,
  },
  {
    id: 'role-meraki',
    type: 'role',
    title: 'Founder',
    subtitle: 'Meraki Frame Film Production',
    description: 'Film and photography production for aerial work, campus stills, and short films.',
    url: '',
    imageUrl: '',
    tags: [],
    order: 3,
  },
  {
    id: 'role-drone',
    type: 'role',
    title: 'Registered DJI Air 3S Drone Pilot',
    subtitle: 'Aerial cinematography',
    description: 'Registered DJI Air 3S pilot for aerial stills and film work.',
    url: '',
    imageUrl: '',
    tags: [],
    order: 4,
  },
  { id: 'skill-flutter', type: 'skill', title: 'Flutter', subtitle: '', description: '', url: '', imageUrl: '', tags: [], order: 10 },
  { id: 'skill-dart', type: 'skill', title: 'Dart', subtitle: '', description: '', url: '', imageUrl: '', tags: [], order: 11 },
  { id: 'skill-react', type: 'skill', title: 'React JS', subtitle: '', description: '', url: '', imageUrl: '', tags: [], order: 12 },
  { id: 'skill-razor', type: 'skill', title: 'ASP.NET Core Razor Pages', subtitle: '', description: '', url: '', imageUrl: '', tags: [], order: 13 },
  { id: 'skill-maui', type: 'skill', title: '.NET MAUI', subtitle: '', description: '', url: '', imageUrl: '', tags: [], order: 14 },
  { id: 'skill-laravel', type: 'skill', title: 'Laravel', subtitle: '', description: '', url: '', imageUrl: '', tags: [], order: 15 },
  { id: 'skill-mysql', type: 'skill', title: 'MySQL', subtitle: '', description: '', url: '', imageUrl: '', tags: [], order: 16 },
  { id: 'skill-firebase', type: 'skill', title: 'Firebase', subtitle: '', description: '', url: '', imageUrl: '', tags: [], order: 17 },
  { id: 'skill-linux', type: 'skill', title: 'Linux (Ubuntu/Kali)', subtitle: '', description: '', url: '', imageUrl: '', tags: [], order: 18 },
  { id: 'skill-cisco', type: 'skill', title: 'Cisco Networking', subtitle: '', description: '', url: '', imageUrl: '', tags: [], order: 19 },
  {
    id: 'project-hiraya',
    type: 'project',
    title: 'HIRAYA System',
    subtitle: 'Multi-platform capstone · Hiraya Kids Learning Center',
    description:
      'Featured software project: multi-platform capstone for Hiraya Kids Learning Center, with web, mobile, and desktop surfaces.',
    url: 'https://hirayakidslearningcenter.com/',
    imageUrl: '/media/hiraya-logo.png',
    tags: ['ASP.NET Core Razor Pages', '.NET MAUI', 'Firebase', 'MySQL'],
    order: 30,
  },
  {
    id: 'creative-aerial',
    type: 'creative',
    title: 'Aerial cinematography',
    subtitle: 'Registered DJI Air 3S',
    description: 'Featured creative work: aerial cinematography, including flights around Montalban.',
    url: '',
    imageUrl: '/media/montalban-campus-aerial.jpg',
    tags: ['DJI Air 3S'],
    order: 40,
  },
  {
    id: 'creative-films',
    type: 'creative',
    title: 'Short films',
    subtitle: 'Meraki Frame Film Production',
    description:
      'Featured creative work: short film adaptations of Noli Me Tángere and El Filibusterismo.',
    url: '',
    imageUrl: '',
    tags: ['Noli Me Tángere', 'El Filibusterismo'],
    order: 41,
  },
]
