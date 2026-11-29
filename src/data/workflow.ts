export interface WorkflowStage {
  step: string;
  number: string;
  title: string;
  description: string;
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: 'STEP 01',
    number: '01',
    title: 'Research',
    description:
      'Understanding business goals, user pain points, technical constraints, and security requirements before writing a line of code.',
  },
  {
    step: 'STEP 02',
    number: '02',
    title: 'Planning',
    description:
      'Architecting data models, API contracts, technology stack selection, and clear delivery milestones.',
  },
  {
    step: 'STEP 03',
    number: '03',
    title: 'UI/UX Design',
    description:
      'Crafting wireframes, visual hierarchy, interactive prototypes, and motion direction for intuitive user journeys.',
  },
  {
    step: 'STEP 04',
    number: '04',
    title: 'Development',
    description:
      'Building clean, modular frontend, backend, mobile, and AI automation systems with production-grade standards.',
  },
  {
    step: 'STEP 05',
    number: '05',
    title: 'Testing',
    description:
      'Verifying functionality, responsiveness, edge cases, performance budgets, and security posture across devices.',
  },
  {
    step: 'STEP 06',
    number: '06',
    title: 'Deployment',
    description:
      'Shipping reliably to cloud infrastructure with CI/CD pipelines, environment hardening, and zero-downtime releases.',
  },
  {
    step: 'STEP 07',
    number: '07',
    title: 'Maintenance',
    description:
      'Continuous monitoring, iterative improvements, dependency updates, and long-term technical support.',
  },
];
