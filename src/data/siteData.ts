import quinkLogo from '../assets/QuinkLogo.webp';
import mascotLaptop from '../assets/mascot/mascot-laptop.webp';
import vaishnavPhoto from '../assets/team/vaishnav.webp';
import madhavPhoto from '../assets/team/madhav.webp';
import sanojPhoto from '../assets/team/sanoj.webp';
import jaganPhoto from '../assets/team/jagan.webp';
import allanPhoto from '../assets/team/allan.webp';
export interface NavItem {
  id: string;
  label: string;
}

export interface CorePrinciple {
  title: string;
  description: string;
  detail: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'layers' | 'brain' | 'workflow' | 'palette' | 'compass';
  focusArea: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  capabilities: string[];
  image?: string; // Optional path/import to full-bleed cover image
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  isComingSoon?: boolean;
  link?: string; // Optional external/case-study URL
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  linkedInUrl: string; // Editable placeholder — empty string renders non-active placeholder state cleanly
  email?: string; // Optional individual email — defaults to COMPANY_INFO.contactEmail
  photo?: string; // Optional full-bleed portrait photo import/URL
  photoWidth?: number;
  photoHeight?: number;
  photoPosition?: string; // Optional CSS object-position to frame faces cleanly
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram';
  label: string;
  handle: string;
  url: string; // Editable placeholder until official URLs are supplied
}

export const COMPANY_INFO = {
  name: 'Beecon Solutions',
  tagline: 'Innovation. Technology. Solutions.',
  message: 'Building technology. Creating impact.',
  location: 'Kerala, India',
  organisationType: 'Emerging, independent technology venture',
  aboutSummary:
    'Beecon Solutions is an emerging technology venture focused on building innovative digital products and practical solutions. We bring together engineering, creativity, and problem-solving to turn ideas into meaningful technology.',
  mission:
    'To develop innovative, reliable, and accessible technology solutions that solve practical problems and create meaningful value.',
  vision:
    'To grow into a technology-driven organisation recognised for building impactful products and contributing to the evolving digital ecosystem.',
  // Official Beecon Solutions contact email
  contactEmail: 'beeconsoln@gmail.com',
  // Set this to your backend endpoint or Formspree URL to enable direct form submission
  contactEndpoint: '',
  copyrightYear: new Date().getFullYear(),
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'products', label: 'Projects' },
  { id: 'team', label: 'Team' },
  { id: 'contact', label: 'Contact' },
];

export const CORE_PRINCIPLES: CorePrinciple[] = [
  {
    title: 'Innovation',
    description: 'Exploring new ideas and better approaches.',
    detail: 'We question default workflows and look for simpler, smarter ways technology can serve people.',
  },
  {
    title: 'Engineering',
    description: 'Building practical, reliable digital solutions.',
    detail: 'Thoughtful architecture, clean code, and dependable systems built to solve real problems.',
  },
  {
    title: 'Impact',
    description: 'Creating meaningful value through technology.',
    detail: 'Every product decision aims to save effort, reduce friction, and leave a useful mark.',
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'software-dev',
    title: 'Software Development',
    description: 'Building modern, scalable web applications and digital platforms.',
    icon: 'code',
    focusArea: 'Web platforms & applications',
  },
  {
    id: 'product-eng',
    title: 'Product Engineering',
    description: 'Transforming concepts into functional, user-focused products.',
    icon: 'layers',
    focusArea: 'Concept to working product',
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Exploring intelligent systems and AI-powered applications.',
    icon: 'brain',
    focusArea: 'Intelligent workflows',
  },
  {
    id: 'automation',
    title: 'Automation',
    description: 'Simplifying workflows and improving operational efficiency.',
    icon: 'workflow',
    focusArea: 'Process simplification',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Designing intuitive, accessible, and engaging user experiences.',
    icon: 'palette',
    focusArea: 'Human-centered interfaces',
  },
  {
    id: 'tech-innovation',
    title: 'Technology Innovation',
    description: 'Researching and developing practical solutions to real-world problems.',
    icon: 'compass',
    focusArea: 'Applied R&D',
  },
];

/**
 * Each object in PROJECTS renders as its own card in the Projects AccordionGallery.
 * Add new projects here — the Coming Soon card is always appended automatically.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'quink',
    name: 'Quink',
    category: 'Print Automation Platform',
    summary: 'Making printing smarter, faster, and more convenient through digital automation.',
    description:
      'Quink is a print automation platform designed to simplify traditional printing workflows — connecting document submission, print preferences, digital payments, queue handling, and pickup into one streamlined experience.',
    capabilities: [
      'Online document upload',
      'Print configuration',
      'Digital payments',
      'Automated print job management',
      'Multi-printer management',
      'Real-time print status',
      'Customer pickup experience',
    ],
    image: quinkLogo,
    imageAlt: 'Quink official logo — Print automation platform',
    imageWidth: 689,
    imageHeight: 556,
  },
];

/**
 * Always appended at the end of the Projects AccordionGallery.
 */
export const COMING_SOON_PROJECT: ProjectItem = {
  id: 'coming-soon',
  name: 'Coming Soon',
  category: 'Next Initiative',
  summary: 'New ideas are currently in exploration and early development.',
  description:
    'We are constantly researching real-world problems and shaping new digital products. Reach out if you have a problem worth solving or want to collaborate on what comes next.',
  capabilities: [
    'Software & web platforms',
    'Workflow automation',
    'Intelligent systems & AI',
    'Human-centered product design',
  ],
  image: mascotLaptop,
  imageAlt: 'Beecon Solutions mascot working on a laptop — upcoming project coming soon',
  imageWidth: 409,
  imageHeight: 480,
  isComingSoon: true,
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the problem and identify opportunities.',
    detail: 'We listen closely to real workflows, surface bottlenecks, and define what truly needs to be solved.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Explore ideas and create intuitive experiences.',
    detail: 'Interfaces and flows are shaped for clarity, accessibility, and practical everyday use.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Engineer practical and reliable solutions.',
    detail: 'We build modular, maintainable systems designed to move cleanly from concept to working product.',
  },
  {
    number: '04',
    title: 'Improve',
    description: 'Test, refine, and continuously evolve.',
    detail: 'Feedback and real usage guide every iteration so solutions stay sharp and relevant.',
  },
];

export const FOUNDING_TEAM: TeamMember[] = [
  {
    name: 'Sanoj Koshy',
    initials: 'SK',
    role: 'Chief Executive Officer',
    linkedInUrl: 'https://www.linkedin.com/in/sanoj-koshy-16ba16319/',
    email: 'Sanojkoshy808@gmail.com',
    photo: sanojPhoto,
    photoWidth: 720,
    photoHeight: 973,
    photoPosition: '50% 28%',
  },
  {
    name: 'Jagan J. P.',
    initials: 'JJ',
    role: 'Co-founder',
    linkedInUrl: 'https://www.linkedin.com/in/jagan-jp-03a38b36a/',
    email: 'jaganjp7620@gmail.com',
    photo: jaganPhoto,
    photoWidth: 707,
    photoHeight: 928,
    photoPosition: '50% 20%',
  },
  {
    name: 'Vaishnav S.',
    initials: 'VS',
    role: 'Co-founder',
    linkedInUrl: 'https://www.linkedin.com/in/1920-vaishnav-s/',
    email: 'vaishnavshalikumar49@gmail.com',
    photo: vaishnavPhoto,
    photoWidth: 720,
    photoHeight: 1280,
    photoPosition: '50% 0%',
  },
  {
    name: 'Allan Varghese Skriah',
    initials: 'AV',
    role: 'Co-founder',
    linkedInUrl: 'https://www.linkedin.com/in/allanvarghese/',
    email: 'allanvarghese2004@gmail.com',
    photo: allanPhoto,
    photoWidth: 720,
    photoHeight: 1135,
    photoPosition: '50% 34%',
  },
  {
    name: 'Madhav S. Pillai',
    initials: 'MP',
    role: 'Co-founder',
    linkedInUrl: 'https://www.linkedin.com/in/madhav-s-pillai/',
    email: 'madhavsp05@gmail.com',
    photo: madhavPhoto,
    photoWidth: 720,
    photoHeight: 960,
    photoPosition: '50% 22%',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@beecon-solutions',
    url: 'https://github.com/beecon-solutions',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'beecon-solutions',
    url: 'https://www.linkedin.com/in/beecon-solutions/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@beecon_solutions',
    url: 'https://www.instagram.com/beecon_solutions/',
  },
];
