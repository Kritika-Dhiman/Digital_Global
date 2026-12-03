export interface IndustrySolution {
  id: string;
  number: string;
  industry: string;
  summary: string;
  challenges: string;
  recommendedSolutions: string[];
  suggestedCategoryIds: string[];
}

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: 'architecture-engineering',
    number: '01',
    industry: 'Architecture and Engineering',
    summary:
      'Precision CAD plotting and technical drawing solutions for architects, civil engineers and design consultancies.',
    challenges:
      'Architectural studios, construction companies and engineering teams rely on accurate line drawings, detailed blueprints and dependable large-format printing for everyday project work.',
    recommendedSolutions: [
      'HP DesignJet T-Series plotters for everyday A1/A0 CAD drawings, technical plans and blueprints.',
      'Wide-format printing solutions for architectural layouts, structural drawings and engineering plans.',
      'CAD bond paper rolls and technical printing media for precise line reproduction.',
      'Plotter inks, printheads and essential printing supplies.',
    ],
    suggestedCategoryIds: ['hp-designjet-plotters', 'large-format-printers', 'printing-paper-media'],
  },
  {
    id: 'education',
    number: '02',
    industry: 'Education',
    summary:
      'Dependable document output for administrative offices, examination printing, and campus design labs.',
    challenges:
      'From engineering drawings and architectural plans to academic documentation and campus administration, colleges and universities require reliable printing equipment and quality printing media.',
    recommendedSolutions: [
      'HP DesignJet plotters for engineering drawings, CAD plans and academic projects.',
      'Plotter paper rolls for continuous large-format printing and technical drawings.',
      'Plotter-compatible paper sheets for architectural layouts, presentations and project submissions.',
      'Printer inks, printheads and other essential printing consumables.',
    ],
    suggestedCategoryIds: ['office-multifunction-printers', 'production-printing-solutions', 'large-format-printers'],
  },
  {
    id: 'corporate-offices',
    number: '03',
    industry: 'Corporate Offices',
    summary:
      'Reliable HP Printing Solutions for Modern Workplaces',
    challenges:
      'Equip your workplace with dependable HP printing solutions for everyday documents, business reports, presentations and departmental printing requirements.',
    recommendedSolutions: [
      'HP LaserJet printers for fast, reliable everyday office printing.',
      'HP multifunction printers for printing, scanning and copying.',
      'Original HP toner cartridges and printing consumables for consistent output.',
      'HP printer supplies and accessories for regular office printing requirements.',
    ],
    suggestedCategoryIds: ['office-multifunction-printers', 'printing-consumables'],
  },
  {
    id: 'government-public-sector',
    number: '04',
    industry: 'Government and Public Sector',
    summary:
      'Reliable HP Printing Solutions for Government Organisations and Public Offices',
    challenges:
      'Government departments and public institutions require dependable printing solutions for administrative documentation, engineering drawings, infrastructure plans and large-format technical printing.',
    recommendedSolutions: [
      'HP LaserJet and multifunction printers for administrative offices and departmental documentation.',
      'HP DesignJet T-Series plotters for engineering drawings, infrastructure plans and technical documents.',
      'Plotter paper rolls and compatible sheets for maps, blueprints and large-format drawings.',
      'HP inks, toner cartridges, printheads and other printing consumables.',
    ],
    suggestedCategoryIds: ['office-multifunction-printers', 'large-format-printers', 'printing-consumables'],
  },
  {
    id: 'advertising-signage',
    number: '05',
    industry: 'Advertising and Signage',
    summary:
      'Large-Format Printing Solutions for Creative Businesses',
    challenges:
      'From promotional graphics and retail displays to posters and large-format visual presentations, advertising businesses need reliable printing equipment and quality printing media.',
    recommendedSolutions: [
      'HP large-format printers for posters, promotional graphics and professional display printing.',
      'HP DesignJet plotters for high-quality graphics, presentations and large-format prints.',
      'Wide-format paper rolls and compatible printing media for posters and visual displays.',
      'HP inks, printheads and essential printing consumables.',
    ],
    suggestedCategoryIds: ['hp-latex-printers', 'hp-designjet-plotters', 'printing-paper-media'],
  },
  {
    id: 'print-service-providers',
    number: '06',
    industry: 'Print Service Providers',
    summary:
      'Professional HP Printing Solutions for Commercial Printing Businesses',
    challenges:
      'Commercial printing businesses and reprographics centres need dependable printing equipment, quality paper media and essential consumables to handle diverse customer requirements and large-format printing jobs.',
    recommendedSolutions: [
      'HP DesignJet T-Series plotters for technical drawings, CAD printing and large-format customer orders.',
      'HP professional large-format printers for posters, graphics and presentation prints.',
      'Plotter paper rolls and compatible sheets for continuous printing and specialised large-format jobs.',
      'HP inks, printheads, cartridges and other essential printing consumables.',
    ],
    suggestedCategoryIds: ['production-printing-solutions', 'hp-latex-printers', 'printer-accessories-supplies'],
  },
];
