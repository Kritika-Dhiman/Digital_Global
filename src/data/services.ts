export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  details: string[];
  iconName: 'Wrench' | 'ShieldCheck' | 'Settings' | 'Headphones' | 'Package' | 'Compass';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'installation-setup',
    number: '01',
    title: 'HP Printer & Plotter Installation',
    shortDescription:
      'Assistance with setting up HP printers and large-format plotters to help businesses get started with their printing requirements.',
    details: [
      'Initial setup and placement of HP printing equipment.',
      'Basic printer configuration and connectivity assistance.',
      'Test printing and guidance on basic equipment operation.',
    ],
    iconName: 'Settings',
  },
  {
    id: 'maintenance-servicing',
    number: '02',
    title: 'Maintenance & Servicing',
    shortDescription:
      'Periodic cleaning, inspection, and corrective repairs to keep printers performing reliably.',
    details: [
      'Diagnostic troubleshooting for feed, carriage, fuser, and print-quality issues',
      'Preventive cleaning of optical sensors, rollers, and media paths',
      'Component replacement coordination with clear service reporting',
    ],
    iconName: 'Wrench',
  },
  {
    id: 'amc-services',
    number: '03',
    title: 'Annual Maintenance Contracts (AMC)',
    shortDescription:
      'Structured service agreements designed to protect uptime and simplify annual maintenance budgeting.',
    details: [
      'Scheduled preventive maintenance visits across the contract term',
      'Priority breakdown response for critical business print environments',
      'Customizable coverage options tailored to equipment count and usage',
    ],
    iconName: 'ShieldCheck',
  },
  {
    id: 'technical-support',
    number: '04',
    title: 'Technical Assistance',
    shortDescription:
      'Practical remote and on-site troubleshooting for workflow, driver, media, and hardware queries.',
    details: [
      'Prompt assistance for error codes, print queues, and driver conflicts',
      'Guidance on matching media profiles and ink settings to job requirements',
      'Direct coordination via phone, email, or WhatsApp enquiry channels',
    ],
    iconName: 'Headphones',
  },
  {
    id: 'consumables-supplies',
    number: '05',
    title: 'Consumables & Supplies',
    shortDescription:
      'Consistent supply of inks, toners, printheads, plotter rolls, and printer accessories.',
    details: [
      'Model-verified ink cartridges, toner units, and maintenance kits',
      'Plotter bond paper, coated presentation rolls, and specialty substrates',
      'Planned reorder support so high-volume teams avoid mid-project stockouts',
    ],
    iconName: 'Package',
  },
  {
    id: 'equipment-consultation',
    number: '06',
    title: 'Printing Equipment Consultation',
    shortDescription:
      'Requirement-led recommendations to help you select the right machine without over- or under-specifying.',
    details: [
      'Assessment of monthly print volume, media sizes, and colour needs',
      'Side-by-side guidance across large-format, office, and production options',
      'Clear commercial proposals with recommended supplies and service plans',
    ],
    iconName: 'Compass',
  },
];
