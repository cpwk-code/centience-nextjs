import type { FaqItem } from '@/data/industryFaqs';

/**
 * Questions for the Managed IT (/infrastructure) and Managed Cybersecurity
 * (/cybersecurity) pages. Also feed each page's FAQPage schema.
 *
 * Keep regulatory references scoped: where an obligation depends on
 * registration type, say so instead of implying it applies to everyone.
 */

export const managedItFaqs: FaqItem[] = [
  {
    question: 'What does fully managed IT from Centience include?',
    answer:
      'Help desk and user support, device and endpoint management, Microsoft 365 and cloud administration, backup and recovery with tested restores, network and office technology, onboarding and offboarding, and vendor and license management. The governance program is built in, so the work produces records your CCO can use.',
  },
  {
    question: 'We already have an MSP. Is our infrastructure covered?',
    answer:
      'Operationally, usually yes. Evidentially, usually not. Most managed service agreements are written around uptime, response time and ticket resolution, none of which produce the records an examiner asks for. The common gap is not a missing control but that nobody can show when it was applied, to which systems, and what the exceptions were. If you want to keep your provider, co-managed adds that layer alongside them.',
  },
  {
    question: 'What infrastructure evidence do examiners typically ask for?',
    answer:
      'An inventory of systems holding regulated data, proof that access is provisioned and removed on a defined process, evidence that multi-factor authentication is in place where it is claimed with documented exceptions, backup restores that were tested rather than merely scheduled, and logs kept long enough to reconstruct an incident. They usually want evidence that a control operated over a period, not a screenshot from today.',
  },
  {
    question: 'How does switching providers work?',
    answer:
      'We start with discovery: systems, access, contracts and open issues. Then documentation and credentials are handed over securely, urgent gaps are fixed and a baseline is set, and the regular reporting rhythm begins. Your current provider stays in place until the handover is complete.',
  },
  {
    question: 'Do you replace our existing systems?',
    answer:
      'Rarely. Most environments need governing more than replacing: configuration corrected, access rationalized, evidence collection made routine. Where a component cannot support the controls you need, we say so and scope the change separately.',
  },
];

export const managedSecurityFaqs: FaqItem[] = [
  {
    question: 'What is the difference between cybersecurity and cybersecurity governance?',
    answer:
      'Cybersecurity is the set of controls. Governance is being able to show they were chosen deliberately, operated over time and reviewed when something changed. Firms rarely struggle in an examination because they lacked a tool. They struggle because nobody can show the tool was configured as the policy claimed, or that exceptions were approved by someone with the authority to approve them. We run both.',
  },
  {
    question: 'Our penetration test came back clean. Is that enough?',
    answer:
      'It is useful, and it is a point in time. A penetration test shows what an attacker could reach on the day it ran. It does not show whether access was reviewed the following quarter, whether findings were fixed, or whether a control lapsed in between. Managed security covers the time between tests.',
  },
  {
    question: 'What happens when there is an incident?',
    answer:
      'We contain it and work the technical response with you. Just as important is the record: when it was detected, what was done, who decided, and whether notification obligations were met on time. Under amended Regulation S-P, SEC-registered advisers and broker-dealers need a written incident response program and customer notification procedures; that record has to be built as the incident unfolds.',
  },
  {
    question: 'How does vendor risk fit in?',
    answer:
      'Your obligations do not transfer to a vendor. If a provider handling your data is breached, the questions come to you: what diligence you did, what the contract required and what you did when you found out. That includes AI vendors and any sub-processor behind a feature you turned on, the category firms most often have not inventoried.',
  },
  {
    question: 'Which framework should we align to?',
    answer:
      'It depends on who examines you and what you have committed to elsewhere. NIST CSF is a common default for financial services. Firms licensed by NYDFS have specific requirements under 23 NYCRR Part 500. Healthcare organizations start from the HIPAA Security Rule. Pick a framework you can actually operate and evidence; a modest alignment you meet is better than an ambitious one you do not.',
  },
];
