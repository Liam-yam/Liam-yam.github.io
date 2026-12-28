const email = 'pliampalomo@gmail.com';

const pages = [
  { name: 'home', label: 'Home', note: 'Back to the start.', inMenu: true },
  { name: 'work', label: 'Work', note: "The projects I've built.", inMenu: true },
  { name: 'about', label: 'About', note: 'Who I am and what I study.', inMenu: true },
  { name: 'credentialed', label: 'Credentialed', note: 'All my certifications.', inMenu: true },
  { name: 'hire', label: 'Hire me', note: 'Tell me what you need.', inMenu: false }
];

const oldPageNames = {
  projects: 'work',
  skills: 'about',
  certifications: 'credentialed'
};

const socials = [
  { label: 'GitHub', link: 'https://github.com/Liam-yam' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/liam-palomo-029a48348/' },
  { label: 'Instagram', link: 'https://www.instagram.com/yam_jlp/' }
];

const projects = [
  {
    title: 'survAIval',
    description: 'Residents send a one-tap SOS with live location and follow their reports. Barangay officials manage every incident in one portal, in English and Tagalog.',
    tools: ['PHP', 'MySQL', 'JavaScript'],
    image: 'survaival.jpg',
    link: 'https://github.com/Liam-yam/Smart-Disaster-Risk-Monitoring',
    linkText: 'View code',
    featured: true
  },
  {
    title: 'Cruise Ticketing System',
    description: 'Book a cruise in four steps and download a boarding pass. Staff manage sailings, prices and bookings from an admin panel.',
    tools: ['PHP', 'MySQL', 'JavaScript'],
    image: 'cruise.jpg',
    link: 'https://github.com/Liam-yam/Cruise-Booking',
    linkText: 'View code',
    featured: true
  },
  {
    title: 'Valogall',
    description: 'Valorant gallery of agents, maps and skins, powered by a public API.',
    tools: ['Bootstrap', 'JavaScript', 'API'],
    image: 'valogall.jpg',
    link: 'https://liam-yam.github.io/School_Projects/Web_Dev/MT_01/',
    linkText: 'View live',
    featured: false
  },
  {
    title: 'Lotus Shoe Store',
    description: 'A shoe store page built with JavaScript.',
    tools: ['Bootstrap', 'JavaScript'],
    image: 'lotus.webp',
    link: 'https://liam-yam.github.io/School_Projects/Web_Dev/ATY_02/',
    linkText: 'View live',
    featured: false
  },
  {
    title: 'My Daily Overview',
    description: 'Bento-style dashboard with a clock, music player and weather.',
    tools: ['HTML', 'Bootstrap'],
    image: 'bento.jpg',
    link: 'https://liam-yam.github.io/School_Projects/Web_Dev/ATY_01/',
    linkText: 'View live',
    featured: false
  },
  {
    title: 'Web Portfolio',
    description: 'Personal developer portfolio with an animated portrait and a wizard pet.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    image: 'portfolio.jpg',
    link: 'https://github.com/Liam-yam/Liam-yam.github.io',
    linkText: 'View code',
    featured: false
  }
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

const certificates = [
  { title: 'Introduction to IoT', issuer: 'Cisco Networking Academy', date: 'May 31, 2026', image: '' },
  { title: 'AWS Cloud', issuer: 'Amazon', date: '2026', image: '' },
  { title: 'ML Specialization', issuer: 'DeepLearning.AI', date: '2026', image: '' },
  { title: 'IT Support', issuer: 'Google', date: '2026', image: '' },
  { title: 'Lean Six Sigma White Belt', issuer: 'Ask Lex PH Academy', date: 'Aug 31, 2025', image: '' }
];

const events = [
  { name: 'Workshop name', type: 'Workshop', date: 'Month and year', organizer: 'Organizer name', place: 'Venue or online', learned: 'One line on what you learned goes here.', photo: '' },
  { name: 'Seminar name', type: 'Seminar', date: 'Month and year', organizer: 'Organizer name', place: 'Venue or online', learned: 'One line on what you learned goes here.', photo: '' },
  { name: 'Workshop name', type: 'Workshop', date: 'Month and year', organizer: 'Organizer name', place: 'Venue or online', learned: 'One line on what you learned goes here.', photo: '' },
  { name: 'Seminar name', type: 'Seminar', date: 'Month and year', organizer: 'Organizer name', place: 'Venue or online', learned: 'One line on what you learned goes here.', photo: '' }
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
