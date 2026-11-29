import type { FaqItem } from '@/data/industryFaqs';

/** Homepage questions. Also feeds the homepage FAQPage schema. */
export const homeFaqs: FaqItem[] = [
  {
    question: 'Can Centience replace our current IT provider?',
    answer:
      'Yes. Fully managed covers your help desk, devices, Microsoft 365 and cloud, backup and recovery, and security operations, with the governance program built in. We plan the transition with you so access, documentation and open issues are handed over in order.',
  },
  {
    question: 'Can we keep our current IT provider?',
    answer:
      'Yes. Co-managed adds security, AI and data governance and the evidence program alongside your existing provider. Who does what is written into the scope, so nothing falls between the two teams.',
  },
  {
    question: 'Does Centience replace our CCO or compliance consultant?',
    answer:
      'No. Your CCO and advisers make compliance decisions and interpret the rules. We run the technology, check the controls and keep the evidence they need to make those decisions.',
  },
  {
    question: 'How do you protect our data, including AI activity records?',
    answer:
      'Customer data is hosted in the United States and encrypted in transit and at rest. Control checks use read-only connections, every staff account uses multi-factor authentication, and we do not use customer data to train AI models. Our SOC 2 audit is in progress. The Trust & Security page lists where data is stored and which providers process it.',
  },
  {
    question: 'Is the Governance Score a technical assessment?',
    answer:
      'No. The Governance Score is a self-reported questionnaire that helps you decide where to look first. A review of your actual systems is a separate, scoped piece of work.',
  },
  {
    question: 'What drives pricing?',
    answer:
      'The number of users and locations, the systems in scope, which services you choose (fully managed, co-managed or governance only) and the support coverage you need. We quote after a short review of your environment.',
  },
];
