export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  verb: string;
  keyword: string;
  description: string;
  theme: 'light' | 'purple';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    index: '01 / 07',
    name: 'Website Development',
    verb: 'Developing',
    keyword: 'Websites',
    description:
      'High-performance, responsive web platforms engineered with modern React, Next.js, and clean architectural precision.',
    theme: 'light',
  },
  {
    id: 'mobile-app-development',
    index: '02 / 07',
    name: 'Mobile App Development',
    verb: 'Building',
    keyword: 'Mobile Apps',
    description:
      'Cross-platform iOS and Android applications crafted with Flutter and React Native for smooth native experiences.',
    theme: 'purple',
  },
  {
    id: 'ui-ux-design',
    index: '03 / 07',
    name: 'UI/UX Design',
    verb: 'Designing',
    keyword: 'Interfaces',
    description:
      'Editorial, user-centered interfaces, design systems, and interactive prototypes built in Figma with obsessive attention to detail.',
    theme: 'light',
  },
  {
    id: 'ai-automation',
    index: '04 / 07',
    name: 'AI Automation',
    verb: 'Automating',
    keyword: 'Workflows',
    description:
      'Intelligent end-to-end automation pipelines powered by n8n and modern LLM APIs to eliminate repetitive operational bottlenecks.',
    theme: 'purple',
  },
  {
    id: 'ai-chatbot-development',
    index: '05 / 07',
    name: 'AI Chatbot Development',
    verb: 'Creating',
    keyword: 'AI Chatbots',
    description:
      'Context-aware conversational assistants built on OpenAI, Groq, and Gemini models for fast, reliable customer and team workflows.',
    theme: 'light',
  },
  {
    id: 'ecommerce-development',
    index: '06 / 07',
    name: 'E-commerce Development',
    verb: 'Building',
    keyword: 'E-commerce',
    description:
      'Conversion-focused online storefronts with seamless checkout flows, inventory management, and scalable backend integrations.',
    theme: 'purple',
  },
  {
    id: 'software-development',
    index: '07 / 07',
    name: 'Software Development',
    verb: 'Engineering',
    keyword: 'Software',
    description:
      'Custom full-stack software systems, APIs, and database architectures designed for security, maintainability, and scale.',
    theme: 'light',
  },
];
