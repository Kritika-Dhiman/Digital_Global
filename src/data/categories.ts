import { PRODUCT_ASSETS } from './assets';

export interface Category {
  id: string;
  name: string;
  shortName: string;
  description: string;
  featured: boolean;
  image: string;
  imageAlt: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'large-format-printers',
    name: 'HP DesignJet Plotters',
    shortName: 'HP DesignJet Plotters',
    description:
      'Professional A1 and A0 large-format plotters for CAD drawings, architectural plans, engineering designs and technical printing.',
    featured: true,
    image: PRODUCT_ASSETS.designJetT,
    imageAlt: 'Large-format technical plotter outputting an architectural floor plan',
  },
  {
    id: 'hp-designjet-plotters',
    name: 'HP DesignJet Plotters',
    shortName: 'HP DesignJet Plotters',
    description:
      'Technical CAD and high-color graphics plotters suited for architecture, engineering, construction, and design studios.',
    featured: false,
    image: PRODUCT_ASSETS.designJetZ,
    imageAlt: 'Large-format dual-roll graphics and technical plotter',
  },
  {
    id: 'hp-latex-printers',
    name: 'HP Latex Printers',
    shortName: 'HP Latex Printers',
    description:
      'Roll-to-roll signage and display printing solutions designed for banners, vehicle graphics, wall coverings, and retail signage.',
    featured: false,
    image: PRODUCT_ASSETS.latexWide,
    imageAlt: 'Wide-format roll-to-roll signage printer with vibrant vinyl output',
  },
  {
    id: 'production-printing-solutions',
    name: 'Production Printing Solutions',
    shortName: 'HP Photocopiers & MFPs',
    description:
      'Reliable HP multifunction photocopiers for high-quality printing, scanning and copying in business and institutional environments.',
    featured: true,
    image: PRODUCT_ASSETS.productionPress,
    imageAlt: 'Commercial digital production printing press with multi-tray feeder and stacker',
  },
  {
    id: 'office-multifunction-printers',
    name: 'Office and Multifunction Printers',
    shortName: 'HP Ink & Toner Cartridges',
    description:
      'Quality HP ink cartridges, toner cartridges and printheads for consistent printing performance and dependable output.',
    featured: true,
    image: PRODUCT_ASSETS.cartridgeCollage,
    imageAlt: 'Enterprise floor-standing A3 multifunction office printer and scanner',
  },
  {
    id: 'printing-paper-media',
    name: 'Printing Paper and Media',
    shortName: 'Plotter Paper Rolls & Sheets',
    description:
      'Quality wide-format paper rolls and plotter-compatible sheets for CAD drawings, technical plans and professional printing.',
    featured: true,
    image: PRODUCT_ASSETS.suppliesMedia,
    imageAlt: 'Plotter paper rolls, coated media, and pigment ink cartridges',
  },
  {
    id: 'printing-consumables',
    name: 'Printing Consumables',
    shortName: 'Printing Consumables',
    description:
      'Original ink cartridges, toner units, printheads, and maintenance kits matched to supported HP and Konica Minolta systems.',
    featured: false,
    image: PRODUCT_ASSETS.suppliesMedia,
    imageAlt: 'Replacement ink cartridges and commercial printing consumables',
  },
  {
    id: 'printer-accessories-supplies',
    name: 'Printer Accessories and Supplies',
    shortName: 'Accessories & Supplies',
    description:
      'Roll spindles, media stands, output stackers, finishers, and essential hardware accessories for print room continuity.',
    featured: false,
    image: PRODUCT_ASSETS.designJetT,
    imageAlt: 'Large-format printer stand, media catch basket, and roll accessories',
  },
];

export const FEATURED_CATEGORIES = CATEGORIES.filter((cat) => cat.featured);
