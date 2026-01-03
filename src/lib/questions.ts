import type { InterviewRole } from '@/types';

export const interviewRoles: InterviewRole[] = [
  {
    id: 'software-engineer',
    name: 'Software Engineer',
    description:
      'Tackle technical questions covering data structures, algorithms, and system design.',
    imageId: 'software-engineer',
    questions: [
      'Tell me about a challenging project you worked on.',
      'How do you keep your technical skills up-to-date?',
      'Explain the concept of object-oriented programming.',
      'What is the difference between a list and a tuple in Python?',
      'Describe a time you had a conflict with a team member and how you resolved it.',
    ],
  },
  {
    id: 'product-manager',
    name: 'Product Manager',
    description:
      'Address scenarios on product strategy, prioritization, and user-centric design.',
    imageId: 'product-manager',
    questions: [
      'How would you improve our main product?',
      'Describe your process for prioritizing features.',
      'How do you handle disagreements with stakeholders?',
      'Walk me through how you would launch a new product.',
      'What is your favorite product and why?',
    ],
  },
  {
    id: 'ux-designer',
    name: 'UX Designer',
    description:
      'Explore questions on design process, user research, and collaboration.',
    imageId: 'ux-designer',
    questions: [
      'Walk me through your design process.',
      'How do you incorporate user feedback into your designs?',
      'Tell me about a time you had to balance user needs with business goals.',
      'What design tools are you proficient in?',
      'How do you collaborate with developers and product managers?',
    ],
  },
];
