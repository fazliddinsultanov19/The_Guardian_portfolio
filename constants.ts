import { Skill, ExperienceItem, LanguageItem } from './types';

export const COLORS = {
  background: '#050505',
  textPrimary: '#ffffff',
  textSecondary: '#777777',
  accent: '#ffffff', 
};

export const PORTFOLIO_SOURCES = [
  {
    platform: 'Pinterest',
    url: 'https://www.pinterest.com/fazliddin_designs/',
    title: 'Tactical Visuals',
    description: 'A classified vault of visual research and high-fidelity aesthetics. The foundation of every mission.'
  },
  {
    platform: 'Behance',
    url: 'https://www.behance.net/fazliddinsultanov',
    title: 'Strategic Cases',
    description: 'System-driven design logic and architectural branding. Analyzing patterns in the chaos.'
  },
  {
    platform: 'Telegram',
    url: 'https://t.me/fazliddin_designs',
    title: 'Encrypted Stream',
    description: 'Live feed of design experiments and daily operational outputs. Constant evolution.'
  }
];

export const DESIGN_TOOLS: Skill[] = [
  { name: 'Photoshop Intelligence', level: 90 },
  { name: 'Illustrator Systems', level: 75 },
  { name: 'CorelDRAW Logistics', level: 70 },
  { name: 'InDesign Frameworks', level: 60 },
  { name: 'Figma Architecture', level: 55 },
];

export const SOFT_SKILLS: string[] = [
  'Creativity',
  'Critical thinking',
  'Time management',
  'Problem solving',
  'Public speaking',
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2024 – PRESENT',
    role: 'Freelance Graphic Designer',
    description: 'Engineering visual identity systems for social media platforms and large-scale outdoor advertising deployments.',
  },
  {
    period: '2023',
    role: 'Office Software Instructor – MEGA ZIYO',
    description: 'Training tactical workflows in Microsoft Office Suite with a focus on high-efficiency practical application.',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'Uzbek', level: 'Native (C2)' },
  { name: 'English', level: 'Advanced (C1)' },
  { name: 'Russian', level: 'Upper-Intermediate (B2)' },
  { name: 'Turkish', level: 'Intermediate' },
];

export const EDUCATION: string[] = [
  'Fergana State Technical University — B.S. Computer Engineering [3rd Year]',
  'Secondary School №40',
];
