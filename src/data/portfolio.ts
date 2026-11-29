import { SERVICES, type ServiceItem } from './services';
import { SKILL_CATEGORIES, ALL_SKILLS, type SkillCategory, type SkillItem } from './skills';
import { WORKFLOW_STAGES, type WorkflowStage } from './workflow';

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  enabled: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  url?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export interface PortfolioConfig {
  identity: {
    displayName: string;
    fullName: string;
    role: string;
    experienceYears: number;
    experienceLabel: string;
    experienceShort: string;
    education: string;
    tagline: string;
    year: string;
    domains: string[];
    domainsSubtitle: string;
    email: string;
  };
  company: {
    name: string;
    position: string;
    positionShort: string;
    website: string;
    headline: string;
    description: string;
  };
  about: {
    paragraphs: string[];
    stats: Array<{ value: string; label: string }>;
  };
  portraitAssets: {
    outlineSvg: string;
    filledSvg: string;
    silhouettePng: string;
    photo: string;
  };
  socials: SocialLink[];
  services: ServiceItem[];
  skillCategories: SkillCategory[];
  allSkills: SkillItem[];
  workflow: WorkflowStage[];
  sectionVisibility: {
    about: boolean;
    services: boolean;
    technicalStack: boolean;
    workflow: boolean;
    company: boolean;
    contact: boolean;
    projects: boolean;
    certifications: boolean;
    awards: boolean;
  };
  projects: ProjectItem[];
  certifications: CertificationItem[];
  awards: AwardItem[];
  cinematic: {
    defaultMode: 'auto' | 'scroll';
    durationSeconds: number;
  };
}

export const PORTFOLIO_CONFIG: PortfolioConfig = {
  identity: {
    displayName: 'GOWTHAMAN',
    fullName: 'Gowthaman',
    role: 'FULL STACK DEVELOPER',
    experienceYears: 1,
    experienceLabel: '1 YEAR',
    experienceShort: '1 YEAR',
    education: 'B.E. Computer Science and Engineering (Cybersecurity)',
    tagline: 'Building ideas into digital reality.',
    year: '2026',
    domains: ['WEB', 'APP', 'AI'],
    domainsSubtitle: 'FULL STACK · MOBILE · ARTIFICIAL INTELLIGENCE',
    email: 'gowthaman@crearemind.in',
  },
  company: {
    name: 'CREARE MIND',
    position: 'Founder & Chief Technology Officer',
    positionShort: 'FOUNDER & CTO — CREARE MIND',
    website: 'https://www.crearemind.in',
    headline: 'Digital ideas. Real solutions.',
    description:
      'Creare Mind is a digital development agency focused on transforming ambitious concepts into reliable, scalable products across web, mobile, UI/UX design, software engineering, e-commerce, and AI automation.',
  },
  about: {
    paragraphs: [
      "I'm Gowthaman, a Full Stack Developer and the Founder & Chief Technology Officer of Creare Mind. I work across web development, mobile applications, software engineering and AI automation, combining technology and design to build functional digital experiences.",
      'My academic background is in Computer Science and Engineering with a specialization in Cybersecurity. I focus on continuous learning, practical problem-solving and transforming ideas into digital solutions.',
    ],
    stats: [
      { value: '1 Year', label: 'Experience' },
      { value: '7', label: 'Services' },
      { value: '23', label: 'Technologies' },
      { value: 'Founder & CTO', label: 'Creare Mind' },
    ],
  },
  portraitAssets: {
    outlineSvg: '/assets/portrait/portrait-outline.svg',
    filledSvg: '/assets/portrait/portrait-filled.svg',
    silhouettePng: '/assets/portrait/silhouette.png',
    photo: '/assets/portrait/gowthaman-photo.jpg',
  },
  socials: [
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:gowthaman@crearemind.in',
      enabled: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/gowthaman-pr',
      enabled: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/gowtham_.tgx',
      enabled: true,
    },
    {
      id: 'company',
      label: 'Creare Mind',
      url: 'https://www.crearemind.in',
      enabled: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      url: '',
      enabled: false, // Disabled until profile URL is provided
    },
  ],
  services: SERVICES,
  skillCategories: SKILL_CATEGORIES,
  allSkills: ALL_SKILLS,
  workflow: WORKFLOW_STAGES,
  sectionVisibility: {
    about: true,
    services: true,
    technicalStack: true,
    workflow: true,
    company: true,
    contact: true,
    projects: false,
    certifications: false,
    awards: false,
  },
  projects: [],
  certifications: [],
  awards: [],
  cinematic: {
    defaultMode: 'scroll',
    durationSeconds: 28,
  },
};
