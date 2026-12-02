export const profile = {
  name: 'Muhammad Zain Sohail',
  role: 'MERN Stack Developer',
  positioning: 'Full-Stack Web Developer',
  location: 'Karachi',
  email: 'zsezain@gmail.com',
  phoneDisplay: '0321-8156356',
  phoneHref: 'tel:+923218156356',
  availability: 'Available for freelance and client projects',
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const aboutLead =
  'I build websites and web applications that feel considered and work properly — clear interfaces, dependable engineering, and a product a client can actually hand to their audience.';

export const aboutParagraphs = [
  'I am a MERN stack developer with a focused interest in frontend engineering, interactive interfaces, and complete application development. The work starts with the idea, then becomes a responsive product people can use without friction.',
  'I began by building websites, then moved into modern JavaScript, React, backend services, databases, and the full path from interface to deployed application. A MERN Stack development course at HNS last year sharpened how those pieces connect: data, APIs, and the screen in one workflow.',
  'I now take on real client projects. That means understanding the requirement, planning the interface, building a custom solution, and delivering a website or application that serves a practical purpose.',
];

export const approach = [
  'Clean, maintainable code',
  'Responsive and accessible interfaces',
  'Performance that stays out of the way',
  'Careful user experience',
  'Applications that behave reliably',
  'Continuous learning',
];

export const experienceIntro = [
  'I work with clients to transform their ideas into polished, functional digital experiences.',
  'From understanding business requirements and planning interfaces to implementing responsive frontend systems and complete web solutions, I approach every project with attention to detail, technical precision, and a commitment to quality.',
  'My goal is not just to build websites that look good, but to create digital experiences that serve real purposes and deliver meaningful value.',
];

export const capabilities = [
  'Understanding client requirements',
  'Project planning and implementation',
  'Custom website development',
  'Frontend and backend integration',
  'Responsive design',
  'UI and UX refinement',
  'Testing and debugging',
  'Deployment and delivery',
];

export const clientExamples = [
  {
    id: 'yarnistry',
    title: 'Yarnistry by Shaiza',
    note: 'A brand website and shop for a handmade crochet studio.',
  },
  {
    id: 'zylunera',
    title: 'Zylunera',
    note: 'A product-focused frontend for a botanical hair-oil brand.',
  },
  {
    id: 'zia-homeopathic',
    title: 'ZIA Homeopathic Clinic',
    note: 'A clinic presence with a doctor profile, appointments, and contact.',
  },
];

export const services = [
  {
    title: 'Full-Stack Web Development',
    text: 'Modern web applications built with the MERN stack, from interface to data and API.',
  },
  {
    title: 'Frontend Development',
    text: 'Responsive, elegant, and interactive interfaces with careful structure and motion.',
  },
  {
    title: 'Business Website Development',
    text: 'Professional websites that give a practice or brand a clear, credible presence.',
  },
  {
    title: 'E-commerce Development',
    text: 'User-friendly shopping experiences and customized storefronts, scoped to what the product needs.',
  },
  {
    title: 'Website Optimization',
    text: 'Improvements to performance, responsiveness, and the way a site feels in use.',
  },
];

export const education = [
  {
    title: 'HSC-1',
    place: 'The Smart College',
    meta: 'Ongoing',
    points: ['Currently pursuing Higher Secondary Certificate, Part 1.'],
  },
  {
    title: 'MERN Stack Development',
    place: 'HNS',
    meta: 'Completed last year',
    points: [
      'Modern full-stack web development with MongoDB, Express.js, React.js, and Node.js.',
      'Frontend and backend integration, including databases, APIs, and complete application workflows.',
    ],
  },
  {
    title: 'Matriculation',
    place: 'Science',
    meta: 'Completed',
    points: ['Academic background in science.'],
  },
];

export type SkillIcon =
  | 'html'
  | 'css'
  | 'javascript'
  | 'react'
  | 'vite'
  | 'tailwind'
  | 'layout'
  | 'design'
  | 'node'
  | 'express'
  | 'api'
  | 'integration'
  | 'auth'
  | 'architecture'
  | 'mongodb'
  | 'firebase'
  | 'git'
  | 'github'
  | 'vscode'
  | 'cursor'
  | 'vercel';

export type SkillGroup = {
  title: string;
  items: { name: string; icon: SkillIcon }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend Development',
    items: [
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React.js', icon: 'react' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Responsive Web Design', icon: 'layout' },
      { name: 'Modern UI/UX Implementation', icon: 'design' },
    ],
  },
  {
    title: 'Backend Development',
    items: [
      { name: 'Node.js', icon: 'node' },
      { name: 'Express.js', icon: 'express' },
      { name: 'REST APIs', icon: 'api' },
      { name: 'API Integration', icon: 'integration' },
      { name: 'Authentication', icon: 'auth' },
      { name: 'Backend Architecture', icon: 'architecture' },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Firebase', icon: 'firebase' },
    ],
  },
  {
    title: 'Development Tools',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Cursor', icon: 'cursor' },
      { name: 'Vercel', icon: 'vercel' },
    ],
  },
];
