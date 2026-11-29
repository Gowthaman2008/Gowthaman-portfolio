import {
  siReact,
  siNodedotjs,
  siExpress,
  siMongodb,
  siMysql,
  siSupabase,
  siFirebase,
  siFlutter,
  siAndroidstudio,
  siGooglegemini,
  siN8n,
  siGit,
  siGithub,
  siDocker,
  siVercel,
  siFigma,
} from 'simple-icons';

export interface SkillItem {
  name: string;
  svgPath: string;
  viewBox?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillItem[];
}

// Crisp custom SVG paths for technologies not bundled in simple-icons
const CUSTOM_PATHS = {
  nextjs:
    'M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.8 14.55L9.55 7.2H8v9.6h1.35V9.35l6.35 8.15c.38-.28.74-.6 1.1-.95zM16 7.2h-1.35v6.4l1.35 1.7V7.2z',
  openai:
    'M20.5 9.2a4.8 4.8 0 0 0-.41-3.95 4.86 4.86 0 0 0-5.23-2.33A4.82 4.82 0 0 0 11.24 1.3a4.86 4.86 0 0 0-4.64 3.36 4.82 4.82 0 0 0-3.22 2.33 4.86 4.86 0 0 0 .6 5.69 4.8 4.8 0 0 0 .41 3.95 4.86 4.86 0 0 0 5.23 2.33 4.82 4.82 0 0 0 3.62 1.62 4.86 4.86 0 0 0 4.64-3.36 4.82 4.82 0 0 0 3.22-2.33 4.86 4.86 0 0 0-.6-5.69zM13.24 19.3a3.6 3.6 0 0 1-2.31-.84l.11-.06 3.84-2.22a.62.62 0 0 0 .31-.54v-5.42l1.62.94v4.48a3.62 3.62 0 0 1-3.57 3.66zM5.62 16.05a3.58 3.58 0 0 1-.43-2.42l.11.07 3.84 2.22a.62.62 0 0 0 .62 0l4.69-2.71v1.87l-3.88 2.24a3.62 3.62 0 0 1-4.95-1.27zM4.63 7.82A3.58 3.58 0 0 1 6.51 6.24v4.57a.62.62 0 0 0 .31.54l4.69 2.71-1.62.94-3.88-2.24A3.62 3.62 0 0 1 4.63 7.82zm13.34 3.1-4.69-2.71 1.62-.94 3.88 2.24a3.62 3.62 0 0 1-.56 6.53v-4.58a.62.62 0 0 0-.25-.54zm1.61-2.43-.11-.07-3.84-2.22a.62.62 0 0 0-.62 0L10.32 8.91V7.04l3.88-2.24a3.62 3.62 0 0 1 5.38 3.69zM9.42 12.16l-1.62-.94V6.74a3.62 3.62 0 0 1 5.93-2.78l-.11.06-3.84 2.22a.62.62 0 0 0-.36.54v5.38zm.88-1.9 2.09-1.21 2.09 1.21v2.41l-2.09 1.21-2.09-1.21v-2.41z',
  groq: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 16.2a6.2 6.2 0 1 1 6.2-6.2h-2.4a3.8 3.8 0 1 0-3.8 3.8v2.4z',
  antigravity:
    'M12 2L3 20h3.6l1.8-4h7.2l1.8 4H21L12 2zm0 6.2L14.4 14H9.6L12 8.2z',
  vscode:
    'M17.5 2.5L9.2 10.2 4.7 6.8 2.5 7.9v8.2l2.2 1.1 4.5-3.4 8.3 7.7 4-1.9V4.4l-4-1.9zm0 4.3v10.4l-5.7-5.2 5.7-5.2z',
  aws: 'M6.8 14.3c-.7.5-1.6.8-2.5.8-1.5 0-2.5-.9-2.5-2.3 0-1.5 1.1-2.4 2.9-2.4.7 0 1.4.1 2 .3v-.5c0-.9-.6-1.4-1.7-1.4-.7 0-1.4.2-2 .5l-.5-1.3c.8-.4 1.8-.6 2.8-.6 2 0 3.1 1 3.1 2.8v4.8H6.9l-.1-.7zm-.1-2.3c-.5-.2-1-.3-1.6-.3-.9 0-1.5.4-1.5 1.1 0 .6.4 1 1.1 1 .8 0 1.5-.4 2-.9V12zm5.6 3-1.9-7.4h1.7l1.1 5.2 1.4-5.2h1.5l1.4 5.2 1.1-5.2h1.7L18.4 15h-1.6l-1.4-5.1L14 15h-1.7zm9.5-1.6c0 1.1-.9 1.8-2.3 1.8-.9 0-1.8-.2-2.4-.6l.5-1.3c.6.3 1.2.5 1.9.5.6 0 1-.2 1-.6s-.4-.6-1.2-.8c-1.2-.3-2-.9-2-2 0-1.1.9-1.9 2.3-1.9.8 0 1.6.2 2.1.5l-.4 1.3c-.5-.3-1.1-.4-1.6-.4-.6 0-.9.2-.9.6 0 .4.4.6 1.2.8 1.2.3 1.8.9 1.8 2.1zM3.2 17.6c4.9 3.1 12.6 3.2 17.8.2.4-.2.8.2.5.5-5.3 3.4-13.7 3.3-18.8-.2-.4-.3 0-.8.5-.5z',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { name: 'Next.js', svgPath: CUSTOM_PATHS.nextjs },
      { name: 'React.js', svgPath: siReact.path },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      { name: 'Node.js', svgPath: siNodedotjs.path },
      { name: 'Express.js', svgPath: siExpress.path },
    ],
  },
  {
    id: 'database',
    title: 'Database & Backend Services',
    items: [
      { name: 'MongoDB', svgPath: siMongodb.path },
      { name: 'MySQL', svgPath: siMysql.path },
      { name: 'Supabase', svgPath: siSupabase.path },
      { name: 'Firebase', svgPath: siFirebase.path },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    items: [
      { name: 'Flutter', svgPath: siFlutter.path },
      { name: 'React Native', svgPath: siReact.path },
      { name: 'Android Studio', svgPath: siAndroidstudio.path },
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence & Automation',
    items: [
      { name: 'OpenAI API', svgPath: CUSTOM_PATHS.openai },
      { name: 'Groq API', svgPath: CUSTOM_PATHS.groq },
      { name: 'Gemini API', svgPath: siGooglegemini.path },
      { name: 'n8n', svgPath: siN8n.path },
    ],
  },
  {
    id: 'devops',
    title: 'Development, Design & Cloud',
    items: [
      { name: 'Git', svgPath: siGit.path },
      { name: 'GitHub', svgPath: siGithub.path },
      { name: 'Docker', svgPath: siDocker.path },
      { name: 'Vercel', svgPath: siVercel.path },
      { name: 'Antigravity', svgPath: CUSTOM_PATHS.antigravity },
      { name: 'Figma', svgPath: siFigma.path },
      { name: 'VS Code', svgPath: CUSTOM_PATHS.vscode },
      { name: 'AWS', svgPath: CUSTOM_PATHS.aws },
    ],
  },
];

export const ALL_SKILLS: SkillItem[] = SKILL_CATEGORIES.flatMap((c) => c.items);
