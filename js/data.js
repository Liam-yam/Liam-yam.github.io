const email = 'palomoliamm@gmail.com';

const pages = [
  { name: 'home', label: 'Home', note: 'Back to the start.', inMenu: true },
  { name: 'work', label: 'Work', note: "The projects I've built.", inMenu: true },
  { name: 'about', label: 'About', note: 'Who I am and what I study.', inMenu: true },
  { name: 'credentialed', label: 'Credentialed', note: 'All my certifications.', inMenu: true },
  { name: 'talisay', label: 'PUP Talisay computer labs', note: 'How we set up the labs.', inMenu: false },
  { name: 'hire', label: 'Hire me', note: 'Tell me what you need.', inMenu: false }
];

const oldPageNames = {
  projects: 'work',
  skills: 'about',
  certifications: 'credentialed'
};

const socials = [
  { label: 'GitHub', link: 'https://github.com/Liam-yam' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/liam-mathew-palomo-029a48348/' },
  { label: 'Instagram', link: 'https://www.instagram.com/yam_jlp/' }
];

const projects = [
  {
    title: 'survAIval',
    description: 'Residents send a one-tap SOS with live location and follow their reports. Barangay officials manage every incident in one portal, in English and Tagalog.',
    tools: ['PHP', 'MySQL', 'JavaScript'],
    image: 'projects/survaival.jpg',
    link: 'https://github.com/Liam-yam/Smart-Disaster-Risk-Monitoring',
    linkText: 'View code',
    featured: true
  },
  {
    title: 'Cruise Ticketing System',
    description: 'Book a cruise in four steps and download a boarding pass. Staff manage sailings, prices and bookings from an admin panel.',
    tools: ['PHP', 'MySQL', 'JavaScript'],
    image: 'projects/cruise.jpg',
    link: 'https://github.com/Liam-yam/Cruise-Booking',
    linkText: 'View code',
    featured: true
  },
  {
    title: 'Valogall',
    description: 'Valorant gallery of agents, maps and skins, powered by a public API.',
    tools: ['Bootstrap', 'JavaScript', 'API'],
    image: 'projects/valogall.jpg',
    link: 'https://liam-yam.github.io/School_Projects/Web_Dev/MT_01/',
    linkText: 'View live',
    featured: false
  },
  {
    title: 'Lotus Shoe Store',
    description: 'A shoe store page built with JavaScript.',
    tools: ['Bootstrap', 'JavaScript'],
    image: 'projects/lotus.webp',
    link: 'https://liam-yam.github.io/School_Projects/Web_Dev/ATY_02/',
    linkText: 'View live',
    featured: false
  },
  {
    title: 'My Daily Overview',
    description: 'Bento-style dashboard with a clock, music player and weather.',
    tools: ['HTML', 'Bootstrap'],
    image: 'projects/bento.jpg',
    link: 'https://liam-yam.github.io/School_Projects/Web_Dev/ATY_01/',
    linkText: 'View live',
    featured: false
  },
  {
    title: 'Web Portfolio',
    description: 'Personal developer portfolio with an animated portrait and a barn owl pet.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    image: 'projects/portfolio.jpg',
    link: 'https://github.com/Liam-yam/Liam-yam.github.io',
    linkText: 'View code',
    featured: false
  }
];

const documentation = [
  {
    name: 'PUP Talisay computer labs',
    date: 'November 7, 2025',
    place: 'PUP Talisay Campus, Talisay, Batangas',
    summary: 'Our Computer Society team installed systems, ran network cabling and set up internet in two computer labs, the library and the faculty center.',
    highlight: 'One of the project leads',
    link: '#talisay',
    photos: [
      { image: 'documentation/talisay-setup-day.jpg', alt: 'Computer Society members setting up a library computer beside a wall-mounted router' }
    ]
  }
];

const talisayFacts = [
  { label: 'My role', value: 'One of the project leads' },
  { label: 'Team', value: 'Computer Society (ComSoc), PUP Sto. Tomas' },
  { label: 'Setup day', value: 'November 7, 2025' },
  { label: 'Place', value: 'PUP Talisay Campus, Talisay, Batangas' }
];

const talisayTimeline = [
  {
    date: 'Before Nov 7, 2025',
    title: 'Planning the network',
    text: 'I planned a campus viewing first, so the design would fit the real rooms. We laid out the network in Cisco Packet Tracer, then collected the materials we needed.',
    image: '',
    imageAlt: ''
  },
  {
    date: 'Nov 7, 2025',
    title: 'Setup day',
    text: 'We installed systems, ran the network cabling and made sure the computer labs, library and faculty center had internet.',
    image: 'documentation/talisay-setup-day.jpg',
    imageAlt: 'Computer Society members setting up a library computer beside a wall-mounted router'
  },
  {
    date: 'Nov 8, 2025',
    title: 'Thanks from the campus',
    text: 'PUP Talisay thanked the team in a public post, and The Cloud Sentinel, the Computer Society publication, reported on the project.',
    image: '',
    imageAlt: ''
  },
  {
    date: 'Nov 12, 2025',
    title: 'CHED visit',
    text: 'Assessors from the Commission on Higher Education visited the campus for its Certificate of Program Compliance. We asked the campus admins what the visitors thought, and the feedback was good.',
    image: 'documentation/talisay-ched-visit.jpg',
    imageAlt: 'CHED assessors and PUP Talisay staff in the campus library'
  }
];

const talisayReferences = [
  { title: 'PUP Sto. Tomas Computer Society assists in setting up PUP Talisay computer laboratories', source: 'PUP STC Computer Society', date: 'Nov 8, 2025', link: 'https://www.facebook.com/share/p/1JhS89Eufk/' },
  { title: 'PUP Sto. Tomas ComSoc lends a hand in preparing PUP Talisay\'s computer labs', source: 'PUP Talisay Campus', date: 'Nov 8, 2025', link: 'https://www.facebook.com/share/p/1Fczmamw1H/' },
  { title: 'CHED visitation for Certificate of Program Compliance', source: 'PUP Talisay Campus', date: 'Nov 13, 2025', link: 'https://www.facebook.com/share/p/1LSzjFMJbN/' }
];

const leadership = [
  { title: 'Central Student Council', detail: 'Councilor, 2025' },
  { title: 'Computer Society', detail: 'Business manager, 2025' },
  { title: 'Iskonovators Students Club', detail: 'Data analytics lead, 2025' }
];

const skills = [
  { title: 'AI and data', detail: 'Machine learning, Python' },
  { title: 'Networks', detail: 'VLANs, DHCP, routing, switching' },
  { title: 'Web and tools', detail: 'PHP, JavaScript, Bootstrap, Git, Figma' }
];

const cv = {
  title: 'My CV',
  detail: 'Zoom in to read it up close.',
  image: 'cv/cv-page.png',
  alt: 'CV of Liam Mathew Palomo. The Download CV button has the text version.'
};

const certificates = [
  { title: 'Network Addressing and Basic Troubleshooting', issuer: 'Cisco Networking Academy', date: 'Oct 12, 2026', image: 'certificates/cisco-network-addressing.jpg' },
  { title: 'Getting Started with Cisco Packet Tracer', issuer: 'Cisco Networking Academy', date: 'Oct 12, 2026', image: 'certificates/cisco-packet-tracer.jpg' },
  { title: 'Cybersecurity', issuer: 'Asian Development Bank Institute', date: 'Oct 6, 2026', image: 'certificates/adbi-cybersecurity.jpg' },
  { title: 'AI Fluency: AI Capabilities & Limitations', issuer: 'Anthropic', date: 'Jul 2026', image: 'certificates/ai-capabilities-limitations.jpg' },
  { title: 'AI Fluency: Framework & Foundations', issuer: 'Anthropic', date: 'Jul 2026', image: 'certificates/ai-fluency-framework.jpg' },
  { title: 'Introduction to IoT', issuer: 'Cisco Networking Academy', date: 'May 31, 2026', image: 'certificates/cisco-iot.jpg' },
  { title: 'Lean Six Sigma White Belt', issuer: 'Ask Lex PH Academy', date: 'Aug 31, 2025', image: 'certificates/lean-six-sigma-white-belt.jpg' }
];

const events = [
  {
    name: "Hackin' Ka Na Lang 2026",
    theme: 'Human Firewall 2.0: Cyber Hygiene in the Age of A.I.',
    date: 'November 14, 2026',
    place: 'Cultural Center of Lipa City, Batangas',
    organizer: { name: "Sophie's Information Technology Services (SITESPHIL)", link: 'https://www.facebook.com/sitesphil' },
    summary: 'A cybersecurity seminar on how AI is changing online threats, and the everyday habits that protect people and their data.',
    highlight: '4th place in the live CTF game',
    result: 'I joined a capture-the-flag game that Engr. Benjie Zamora created on the spot, and finished in 4th place. I really enjoyed competing, and I was thrilled with how it went.',
    learned: [
      { title: 'Phishing and social engineering', detail: 'Spotting suspicious messages and impersonation tricks, and checking who is really asking before sharing information or sending money.' },
      { title: 'AI and emerging threats', detail: 'How AI is reshaping attacks, from AI-assisted scams to manipulation, and practical ways to stay safe as threats get smarter.' },
      { title: 'Privacy and data protection', detail: 'Protecting accounts and devices, building safer password habits, and lowering the risk of data leaks and oversharing.' }
    ],
    speakers: [
      { title: 'Raymond Friedman, PhD', detail: 'President, Mile2 Cybersecurity Institute. Spoke on governing autonomous AI agents before they become critical infrastructure threats.' },
      { title: 'Ricson Singson Que', detail: 'President and CEO, SQrity Consulting OPC. Spoke on building a cybersecurity career, from certifications to practical skills.' },
      { title: 'Jol Villaviza', detail: 'LPI APC, Linux Professional Institute. Spoke on Linux skills and the LPI certification path.' },
      { title: 'Engr. Benjie Brian A. Zamora, MIS', detail: 'Founder and President, SITESPHIL. Gave the talk "Beyond Every Commit: Securing What Comes Next" and made the CTF game.' }
    ],
    photos: [
      { image: 'events/hknl-2026-ctf.jpg', alt: "The CTF game rules on screen beside the Hackin' Ka Na Lang 2026 banner, with the audience seated", caption: 'The live CTF game being explained on stage.' },
      { image: 'events/hknl-2026-ricson-que.jpg', alt: 'Liam and Ricson Singson Que standing together in the event hall', caption: 'With Ricson Singson Que, one of the speakers.' },
      { image: 'events/hknl-2026-stage.jpg', alt: "The Hackin' Ka Na Lang 2026 banner on stage", caption: 'The stage at the Cultural Center of Lipa City.' }
    ]
  }
];

const hireQuestions = [
  {
    title: 'What do you need?',
    name: 'need',
    type: 'checkbox',
    options: ['AI / Machine Learning', 'Network Design', 'Web App', 'Automation', 'Something else']
  },
  {
    title: 'Budget',
    name: 'budget',
    type: 'radio',
    options: ["Let's discuss"]
  },
  {
    title: 'Timeline',
    name: 'timeline',
    type: 'radio',
    options: ['As soon as possible', 'Within a month', '2–3 months', 'Flexible']
  }
];

const hireFields = [
  { label: 'Your name', name: 'name', type: 'text', example: 'Jane Cruz', autocomplete: 'name' },
  { label: 'Your email', name: 'email', type: 'email', example: 'jane@company.com', autocomplete: 'email' },
  { label: 'About the project', name: 'message', type: 'textarea', example: 'What are you building, and where could I help?', autocomplete: 'off' }
];
