export interface QuinkCapability {
  title: string;
  description: string;
}

export interface QuinkStep {
  number: string;
  title: string;
  description: string;
}

export interface QuinkFaqItem {
  question: string;
  answer: string;
}

export const QUINK_CAPABILITIES: QuinkCapability[] = [
  {
    title: 'Online Upload & Configuration',
    description:
      'Customers upload documents straight from their phone or laptop and select copies, color or monochrome, page ranges, and print preferences upfront.',
  },
  {
    title: 'Digital Payments',
    description:
      'Built-in online payment links order confirmation directly to print execution, eliminating cash handling delays at busy print counters.',
  },
  {
    title: 'Automated Job Management',
    description:
      'Incoming orders enter a structured digital queue automatically instead of relying on USB drives, messaging apps, or manual sorting.',
  },
  {
    title: 'Multi-Printer Allocation',
    description:
      'Route print jobs across multiple printers from one unified workflow so print shops can balance workloads and keep output moving.',
  },
  {
    title: 'Real-Time Status Tracking',
    description:
      'Both customers and print shop operators follow every order from submission through processing until it is ready for pickup.',
  },
  {
    title: 'Streamlined Pickup',
    description:
      'Clear ready-for-collection status turns crowded print desks into fast, organised handover points with less waiting.',
  },
];

export const QUINK_HOW_IT_WORKS: QuinkStep[] = [
  {
    number: '01',
    title: 'Upload Documents',
    description: 'Customers submit PDF or document files online without handing over USB drives.',
  },
  {
    number: '02',
    title: 'Configure & Pay',
    description: 'Choose print settings upfront and confirm the order with digital payment.',
  },
  {
    number: '03',
    title: 'Automated Printing',
    description: 'The print shop receives an organised job queue allocated across available printers.',
  },
  {
    number: '04',
    title: 'Track & Pick Up',
    description: 'Follow real-time progress and collect finished prints once the order is ready.',
  },
];

export const QUINK_FAQS: QuinkFaqItem[] = [
  {
    question: 'What is Quink?',
    answer:
      'Quink is a print automation platform built by Beecon Solutions. It connects online document upload, print configuration, digital payments, automated job queues, multi-printer allocation, real-time status tracking, and streamlined customer pickup in one workflow.',
  },
  {
    question: 'What problem does Quink solve for print shops and customers?',
    answer:
      'Traditional print shops often rely on USB drives, messaging apps, manual file sorting, and cash counters, which creates queues and waiting time. Quink removes manual handover friction so customers submit and pay ahead while shops manage jobs smoothly.',
  },
  {
    question: 'Can Quink manage multiple printers at the same time?',
    answer:
      'Yes. Quink is designed for multi-printer job management, helping print shops allocate incoming print orders across available printers from a single organised workflow.',
  },
  {
    question: 'Do customers need to wait at the counter after uploading files?',
    answer:
      'No. Because customers configure print settings, complete digital payment, and track real-time print status online, they can head to the counter once the order is ready for pickup.',
  },
  {
    question: 'How can a print shop or institution get in touch about Quink?',
    answer:
      'Reach out to Beecon Solutions via our contact page or email beeconsoln@gmail.com to discuss Quink, early access, or collaboration opportunities.',
  },
];
