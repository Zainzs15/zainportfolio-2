export type ProjectFilter = 'all' | 'client' | 'web' | 'creative';

export type ProjectItem = {
  id: string;
  title: string;
  summary: string;
  overview: string;
  purpose: string;
  features: string[];
  contribution: string;
  url: string;
  tags: string[];
  filters: Exclude<ProjectFilter, 'all'>[];
  category: string;
};

export const filters: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'client', label: 'Client Projects' },
  { id: 'web', label: 'Web Applications' },
  { id: 'creative', label: 'Creative Projects' },
];

export const projects: ProjectItem[] = [
  {
    id: 'yarnistry',
    title: 'Yarnistry by Shaiza',
    summary:
      'A brand website for a handmade crochet studio, with an editorial homepage and a shop built around the collection.',
    overview:
      'Yarnistry by Shaiza is a storefront for small-batch crochet — flowers, bags, accessories, gifts, and home pieces. The site leads with the studio’s voice, then opens into a shop where each piece can be browsed, filtered, and viewed in detail.',
    purpose:
      'Give the studio a calm, brand-led presence and a clear way for visitors to explore handmade work, save pieces, and enquire about custom orders.',
    features: [
      'Editorial homepage with collection categories and studio storytelling',
      'Shop with category filters, search, and sorting',
      'Product pages with colour choices, quantity, details, and related pieces',
      'Wishlist and shopping bag',
      'Custom orders, our story, and contact pages',
    ],
    contribution:
      'I designed and developed the website: the brand interface, responsive layouts, shop interactions, product pages, wishlist, and shopping bag.',
    url: 'https://crochetbyshaiza.vercel.app/',
    tags: ['React', 'Responsive UI', 'Storefront'],
    filters: ['client', 'web'],
    category: 'Client Project',
  },
  {
    id: 'zylunera',
    title: 'Zylunera',
    summary:
      'A product-focused frontend for a botanical hair-oil brand, presenting three formulas with a consistent visual system.',
    overview:
      'Zylunera introduces a beauty brand through its first launch: three botanical hair oils. The interface keeps the identity quiet and precise, then gives each oil its own page for ingredients, benefits, size, and use.',
    purpose:
      'Present the brand and its hair-oil collection clearly, so a visitor can compare formulas and move pieces into a cart.',
    features: [
      'Brand homepage with collection, ritual, and product storytelling',
      'Hair-oil catalog with category filters',
      'Product pages covering ingredients, benefits, size, quantity, and how to use',
      'Shopping cart',
      'About, FAQs, contact, shipping, returns, and policy pages',
    ],
    contribution:
      'I developed the frontend: brand presentation, responsive product layouts, catalog filtering, product detail pages, and the cart experience.',
    url: 'https://zylunera-frontend.vercel.app/',
    tags: ['React', 'Product UI', 'Responsive'],
    filters: ['client', 'web'],
    category: 'Client Project',
  },
  {
    id: 'zia-homeopathic',
    title: 'ZIA Homeopathic Clinic',
    summary:
      'A clinic website for Dr. Farzana, introducing the practice, her background, and a direct path to book.',
    overview:
      'ZIA Homeopathic Clinic is a patient-facing site for a homeopathic practice. It introduces natural, personalized care, presents Dr. Farzana, and keeps education, appointments, and contact within easy reach.',
    purpose:
      'Give the clinic a trustworthy online presence and make it straightforward for patients to understand the practice and request an appointment.',
    features: [
      'Practice introduction and doctor profile',
      'Education and medical background',
      'Appointment calls to action',
      'Contact details and clinic hours',
    ],
    contribution:
      'I designed and developed the clinic website, including the layout, doctor profile, education section, appointment prompts, and contact information.',
    url: 'https://www.ziahomeopethic.online/',
    tags: ['HTML', 'CSS', 'Responsive'],
    filters: ['client'],
    category: 'Client Project',
  },
  {
    id: 'avernus',
    title: 'AvernusCorp',
    summary:
      'A corporate website for a healthcare revenue-cycle consultancy, covering services, specialties, and the team.',
    overview:
      'AvernusCorp presents a healthcare management practice: medical billing, coding, credentialing, RCM, and related services. The site walks through the founder and team, specialty areas, and a contact path for practices that want to talk.',
    purpose:
      'Establish a clear corporate presence and give healthcare providers a structured way to understand the services and get in touch.',
    features: [
      'Service and specialty navigation',
      'Founder and team storytelling',
      'Practice areas across clinical specialties',
      'Contact form with address, phone, and email',
    ],
    contribution:
      'I designed and developed the corporate website, including service storytelling, team presentation, and the contact pathway.',
    url: 'https://avernusbyzain.vercel.app/',
    tags: ['Landing', 'Corporate UI', 'Responsive'],
    filters: ['client'],
    category: 'Client Project',
  },
  {
    id: 'quiz-portal',
    title: 'Zain Quiz App',
    summary:
      'A quiz application with sign-in, guest access, an admin panel, and results shown as a bar chart.',
    overview:
      'Zain Quiz App is a secure quiz portal. Visitors can log in, sign up, or enter with a guest key, while an admin panel sits alongside a results view that charts outcomes.',
    purpose:
      'Provide a complete quiz flow — access, administration, and a readable view of results — inside one animated interface.',
    features: [
      'Log in, sign up, and guest access',
      'Admin panel',
      'Results visualization with a bar chart',
      'Animated interface throughout the flow',
    ],
    contribution:
      'I designed and developed the application, including the access flows, admin entry, and the results view.',
    url: 'https://quizbyzain.vercel.app/',
    tags: ['React', 'Auth', 'Charts'],
    filters: ['web'],
    category: 'Web Application',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe AI',
    summary:
      'A two-mode tic-tac-toe game with a minimax opponent, difficulty tiers, and saved local preferences.',
    overview:
      'Tic Tac Toe AI lets a player face the computer or a second person on the same device. The hardest setting uses minimax. Two-player names and colours are kept in local storage.',
    purpose:
      'Turn a familiar game into a polished browser experience with a serious opponent and a comfortable local two-player mode.',
    features: [
      'AI mode and local two-player mode',
      'Difficulty tiers from easy through an unbeatable minimax setting',
      'High-contrast board interface',
      'Names and colours saved locally for two-player games',
    ],
    contribution:
      'I designed and built the game, including the interface, difficulty system, minimax opponent, and saved preferences.',
    url: 'https://tictacbyzain.vercel.app/',
    tags: ['JavaScript', 'Minimax', 'Game UI'],
    filters: ['creative'],
    category: 'Creative Project',
  },
  {
    id: 'word-circle',
    title: 'Word Circle',
    summary:
      'A timed word challenge: guess as many words as you can in 100 seconds.',
    overview:
      'Word Circle is a browser word game with a single, clear brief. A round lasts 100 seconds, and the goal is to find as many words as possible before the clock ends.',
    purpose:
      'Offer a fast, focused word game that is immediate to start and easy to replay.',
    features: [
      '100-second timed rounds',
      'Word guessing as the core mechanic',
      'A direct start-and-play flow',
    ],
    contribution:
      'I designed and built the game, including the round structure, interface, and play flow.',
    url: 'https://wordcirclezain.vercel.app/',
    tags: ['JavaScript', 'Word Game', 'Timer'],
    filters: ['creative'],
    category: 'Creative Project',
  },
  {
    id: 'test-tube',
    title: 'Test Tube',
    summary:
      'A level-based liquid puzzle with move tracking, hints, and a clear path from one stage to the next.',
    overview:
      'Test Tube is a pouring puzzle played in the browser. Each level asks for a careful sequence of moves. The interface tracks those moves and offers a hint or a reset when a board gets stuck.',
    purpose:
      'Build a progressive puzzle with readable controls and enough levels to reward patient play.',
    features: [
      'Level selection and progressive stages',
      'Move tracking',
      'Hint and reset controls',
      'A level-complete step into the next stage',
    ],
    contribution:
      'I designed and built the puzzle, including the level flow, move logic, and interface.',
    url: 'https://testtubebyzain.vercel.app/',
    tags: ['React', 'Game Logic', 'Levels'],
    filters: ['creative'],
    category: 'Creative Project',
  },
  {
    id: 'flappy',
    title: 'Flappy Bird',
    summary:
      'An arcade flapper with day and night themes, three difficulties, and keyboard, click, or tap controls.',
    overview:
      'Flappy Bird is a tight arcade game in the browser. Players choose day or night, pick easy, medium, or hard, and flap with a tap, click, or the space bar. The screen keeps a round score and a session total.',
    purpose:
      'Rebuild a familiar arcade loop with theme options, difficulty, and controls that feel immediate.',
    features: [
      'Day and night themes',
      'Easy, medium, and hard difficulties',
      'Tap, click, and space-bar controls',
      'Round score and session total',
    ],
    contribution:
      'I designed and built the game, including themes, difficulty, controls, and scoring.',
    url: 'https://flappybirdzain.vercel.app/',
    tags: ['Canvas', 'Arcade', 'Themes'],
    filters: ['creative'],
    category: 'Creative Project',
  },
];

export function projectById(id: string) {
  return projects.find((project) => project.id === id);
}
