import { PRODUCT_ASSETS } from './assets';

export type BrandName = 'HP' | 'Konica Minolta' | 'Multi-Brand & Supplies';

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  seriesLabel: string;
  brand: BrandName;
  categoryId: string;
  categoryName: string;
  shortDescription: string;
  overview: string;
  illustrativeNote: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  keyFeatures: string[];
  applications: string[];
  specifications: ProductSpecRow[];
  relatedIds: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'hp-designjet-t-series',
    slug: 'hp-designjet-t-series',
    name: 'HP DesignJet T-Series',
    seriesLabel: 'Illustrative Series Entry',
    brand: 'HP',
    categoryId: 'hp-designjet-plotters',
    categoryName: 'HP DesignJet Plotters',
    shortDescription:
      'Technical large-format CAD plotters suited for architectural line drawings, engineering plans, and project documentation.',
    overview:
      'The HP DesignJet T-Series encompasses technical plotters designed for architects, civil engineers, contractors, and CAD teams that require crisp line accuracy and straightforward roll-to-sheet workflows. Specific model selection depends on your required roll width, monthly print volume, and space footprint.',
    illustrativeNote:
      'Illustrative catalogue entry. Exact model configuration, current availability, and verified manufacturer datasheet specifications are confirmed upon enquiry.',
    image: PRODUCT_ASSETS.designJetT,
    imageAlt: 'HP DesignJet T-Series technical CAD plotter on stand',
    featured: true,
    keyFeatures: [
      'Designed for sharp CAD line drawings, schematics, and construction plans',
      'Supports roll-fed wide-format media and cut-sheet architectural outputs',
      'Compact office-friendly footprint options for studios and site offices',
      'Consultative sizing based on required print width and monthly volume',
    ],
    applications: [
      'Architecture and structural engineering drawings',
      'MEP layouts and municipal submission blueprints',
      'Construction site documentation and project reviews',
      'GIS mapping and technical training institutes',
    ],
    specifications: [
      { label: 'Catalogue Entry Type', value: 'Illustrative Series Reference' },
      { label: 'Brand Family', value: 'HP DesignJet' },
      { label: 'Primary Focus', value: 'Technical CAD & Line Drawings' },
      { label: 'Media Format', value: 'Wide-format roll & sheet (model dependent)' },
      { label: 'Availability & Pricing', value: 'Confirmed on formal quotation' },
    ],
    relatedIds: ['hp-designjet-z-series', 'plotter-bond-coated-media', 'oem-ink-toner-consumables'],
  },
  {
    id: 'hp-designjet-z-series',
    slug: 'hp-designjet-z-series',
    name: 'HP DesignJet Z-Series',
    seriesLabel: 'Illustrative Series Entry',
    brand: 'HP',
    categoryId: 'hp-designjet-plotters',
    categoryName: 'HP DesignJet Plotters',
    shortDescription:
      'Large-format graphics and presentation printers engineered for colour-accurate visuals, maps, and exhibition graphics.',
    overview:
      'The HP DesignJet Z-Series is built for print service providers, design agencies, GIS departments, and corporate studios requiring wide colour gamut, smooth tonal transitions, and high-resolution large-format graphics output.',
    illustrativeNote:
      'Illustrative catalogue entry. Exact model configuration, ink set options, and verified datasheet specifications are shared upon enquiry.',
    image: PRODUCT_ASSETS.designJetZ,
    imageAlt: 'HP DesignJet Z-Series large-format graphics printer with dual rolls',
    featured: true,
    keyFeatures: [
      'Tailored for high-density colour graphics, posters, and presentation boards',
      'Supports coated photo papers, matte presentation rolls, and specialty media',
      'Suitable for colour-critical studio proofing and indoor display production',
      'Available in configurations suited to studio and commercial print volumes',
    ],
    applications: [
      'Architectural renderings and client presentation boards',
      'High-detail GIS maps and cartographic layouts',
      'Indoor exhibition graphics and gallery posters',
      'Agency visual proofing and studio mockups',
    ],
    specifications: [
      { label: 'Catalogue Entry Type', value: 'Illustrative Series Reference' },
      { label: 'Brand Family', value: 'HP DesignJet' },
      { label: 'Primary Focus', value: 'Graphics, Photography & Presentation' },
      { label: 'Media Support', value: 'Photo, coated, canvas & matte rolls' },
      { label: 'Availability & Pricing', value: 'Confirmed on formal quotation' },
    ],
    relatedIds: ['hp-designjet-t-series', 'hp-latex-series', 'plotter-bond-coated-media'],
  },
  {
    id: 'hp-latex-series',
    slug: 'hp-latex-series',
    name: 'HP Latex Series',
    seriesLabel: 'Illustrative Series Entry',
    brand: 'HP',
    categoryId: 'hp-latex-printers',
    categoryName: 'HP Latex Printers',
    shortDescription:
      'Wide-format roll-to-roll signage printers designed for indoor and outdoor commercial graphics, banners, and decor.',
    overview:
      'The HP Latex Series serves signage bureaus, advertising fabricators, and print service providers producing durable wide-format graphics across vinyl, banner, backlit film, textile, and wall-covering substrates.',
    illustrativeNote:
      'Illustrative catalogue entry. Exact roll width, curing profile, and verified model specifications are confirmed based on your application.',
    image: PRODUCT_ASSETS.latexWide,
    imageAlt: 'HP Latex wide-format signage printer printing vibrant roll graphics',
    featured: true,
    keyFeatures: [
      'Versatile substrate compatibility for indoor and outdoor signage',
      'Supports self-adhesive vinyl, flex banners, backlit films, and wall decor',
      'Immediate dry-off output workflow suited for fast finishing turnaround',
      'Guidance provided for media pairing, installation, and operator onboarding',
    ],
    applications: [
      'Retail point-of-sale displays and window graphics',
      'Indoor and outdoor commercial signage and banners',
      'Vehicle wraps, fleet branding, and exhibition backdrops',
      'Custom interior wall coverings and branded environments',
    ],
    specifications: [
      { label: 'Catalogue Entry Type', value: 'Illustrative Series Reference' },
      { label: 'Brand Family', value: 'HP Latex' },
      { label: 'Primary Focus', value: 'Commercial Signage & Display Graphics' },
      { label: 'Media Format', value: 'Roll-to-roll flexible substrates' },
      { label: 'Availability & Pricing', value: 'Confirmed on formal quotation' },
    ],
    relatedIds: ['hp-designjet-z-series', 'konica-minolta-production-series', 'plotter-bond-coated-media'],
  },
  {
    id: 'konica-minolta-bizhub-series',
    slug: 'konica-minolta-bizhub-series',
    name: 'Konica Minolta bizhub Series',
    seriesLabel: 'Illustrative Series Entry',
    brand: 'Konica Minolta',
    categoryId: 'office-multifunction-printers',
    categoryName: 'Office and Multifunction Printers',
    shortDescription:
      'Enterprise A3 and A4 multifunction printers combining high-speed office printing, scanning, and document workflows.',
    overview:
      'The Konica Minolta bizhub Series offers scalable multifunction office printing and document digitisation for corporate offices, educational institutions, legal firms, and government departments seeking consistent uptime and predictable cost per page.',
    illustrativeNote:
      'Illustrative catalogue entry. Model speed tiers (monochrome or colour), tray accessories, and AMC coverage are configured per enquiry.',
    image: PRODUCT_ASSETS.officeBizhub,
    imageAlt: 'Konica Minolta bizhub style enterprise multifunction office printer',
    featured: true,
    keyFeatures: [
      'Unified print, copy, and high-speed duplex document scanning',
      'Scalable paper tray and finishing options for busy workgroups',
      'Supports A4 and A3 corporate documentation workflows',
      'Eligible for structured Annual Maintenance Contracts (AMC) and toner supply',
    ],
    applications: [
      'Corporate headquarters and multi-department offices',
      'Schools, colleges, and university examination cells',
      'Government departments and public-sector offices',
      'Accounting, legal, and compliance documentation teams',
    ],
    specifications: [
      { label: 'Catalogue Entry Type', value: 'Illustrative Series Reference' },
      { label: 'Brand Family', value: 'Konica Minolta bizhub' },
      { label: 'Primary Focus', value: 'Enterprise Office & Multifunction' },
      { label: 'Output Types', value: 'Monochrome or Colour (model dependent)' },
      { label: 'Availability & Pricing', value: 'Confirmed on formal quotation' },
    ],
    relatedIds: ['konica-minolta-production-series', 'oem-ink-toner-consumables', 'printer-accessories-stands'],
  },
  {
    id: 'konica-minolta-production-series',
    slug: 'konica-minolta-production-series',
    name: 'Konica Minolta Production Print Series',
    seriesLabel: 'Illustrative Series Entry',
    brand: 'Konica Minolta',
    categoryId: 'production-printing-solutions',
    categoryName: 'Production Printing Solutions',
    shortDescription:
      'High-volume digital production presses engineered for commercial print shops, short-run publishing, and finishing.',
    overview:
      'Designed for print service providers, central reprographics departments, and commercial publishing houses, this production print line supports high monthly duty cycles, heavy media stocks, and inline booklet or stacker finishing.',
    illustrativeNote:
      'Illustrative catalogue entry. Exact press configuration, RIP controller, and inline finisher modules are scoped upon consultation.',
    image: PRODUCT_ASSETS.productionPress,
    imageAlt: 'Commercial digital production print press with feeder and stacker',
    featured: true,
    keyFeatures: [
      'Built for continuous commercial print runs and consistent sheet registration',
      'Handles varied paper weights, coated stocks, and specialty sheets',
      'Modular feeder and inline finishing choices tailored to job profiles',
      'Supported with site assessment, installation, and technical servicing',
    ],
    applications: [
      'Commercial print shops and digital quick-print centres',
      'Marketing brochures, catalogues, and corporate collateral',
      'Academic courseware, manuals, and short-run books',
      'In-plant institutional print departments',
    ],
    specifications: [
      { label: 'Catalogue Entry Type', value: 'Illustrative Series Reference' },
      { label: 'Brand Family', value: 'Konica Minolta Production Print' },
      { label: 'Primary Focus', value: 'High-Volume Commercial Digital Press' },
      { label: 'Finishing Options', value: 'Stacking, folding, booklet (configurable)' },
      { label: 'Availability & Pricing', value: 'Confirmed on formal quotation' },
    ],
    relatedIds: ['konica-minolta-bizhub-series', 'hp-latex-series', 'oem-ink-toner-consumables'],
  },
  {
    id: 'large-format-cad-multifunction-systems',
    slug: 'large-format-cad-multifunction-systems',
    name: 'Large-Format Print & Scan Systems',
    seriesLabel: 'Illustrative Series Entry',
    brand: 'HP',
    categoryId: 'large-format-printers',
    categoryName: 'Large Format Printers',
    shortDescription:
      'Integrated wide-format plotters and large-document scanning setups for full-cycle technical drawing management.',
    overview:
      'For engineering consultancies and infrastructure offices that both plot new drawings and digitise legacy blueprints, large-format print-and-scan configurations unify wide-format output with archive scanning.',
    illustrativeNote:
      'Illustrative catalogue entry. Scanner integration and roll-width configurations are recommended during technical consultation.',
    image: PRODUCT_ASSETS.heroStudio,
    imageAlt: 'Large-format architectural printing setup inside a design office',
    featured: false,
    keyFeatures: [
      'Combines wide-format plotting with large-document copying and archiving',
      'Reduces external outsourcing for oversized blueprint reproduction',
      'Streamlined network sharing for multi-user CAD teams',
      'Full installation and operator orientation included with deployment',
    ],
    applications: [
      'Infrastructure and civil engineering consultancies',
      'Architecture firms digitising physical plan archives',
      'Utilities, rail, and public works drawing rooms',
      'Reprographics bureaus serving AEC clients',
    ],
    specifications: [
      { label: 'Catalogue Entry Type', value: 'Illustrative System Reference' },
      { label: 'Brand Line', value: 'HP Large-Format Solutions' },
      { label: 'Primary Focus', value: 'Wide-Format Print, Copy & Scan' },
      { label: 'Typical Users', value: 'AEC Teams & Reprographics Centres' },
      { label: 'Availability & Pricing', value: 'Confirmed on formal quotation' },
    ],
    relatedIds: ['hp-designjet-t-series', 'plotter-bond-coated-media', 'printer-accessories-stands'],
  },
  {
    id: 'plotter-bond-coated-media',
    slug: 'plotter-bond-coated-media',
    name: 'Plotter Bond & Coated Media Rolls',
    seriesLabel: 'Illustrative Supply Entry',
    brand: 'Multi-Brand & Supplies',
    categoryId: 'printing-paper-media',
    categoryName: 'Printing Paper and Media',
    shortDescription:
      'Wide-format CAD bond paper, presentation coated rolls, photo media, and tracing rolls for daily technical and graphic output.',
    overview:
      'Consistent print quality relies on matching the right substrate to your printer and ink chemistry. Digital Global supplies standard and specialty roll media suited for technical plotters and graphic printers.',
    illustrativeNote:
      'Illustrative supply entry. Available GSM weights, roll widths, and core sizes are confirmed against your machine model.',
    image: PRODUCT_ASSETS.suppliesMedia,
    imageAlt: 'Large-format plotter paper rolls and coated media supplies',
    featured: false,
    keyFeatures: [
      'Uncoated CAD bond rolls for everyday architectural and engineering plots',
      'Coated heavyweight and photo papers for crisp client presentations',
      'Clean edge winding to reduce dust buildup and feed jams',
      'Scheduled replenishment available for ongoing studio and office needs',
    ],
    applications: [
      'Daily CAD check-plots and site blueprint rolls',
      'Full-colour architectural renders and competition boards',
      'Poster, signage, and exhibition graphic runs',
      'Corporate office presentation printing',
    ],
    specifications: [
      { label: 'Catalogue Entry Type', value: 'Illustrative Media Reference' },
      { label: 'Category', value: 'Printing Paper and Media' },
      { label: 'Form Factor', value: 'Wide-format rolls & cut sheets' },
      { label: 'Compatibility', value: 'Technical plotters & graphic printers' },
      { label: 'Availability & Pricing', value: 'Confirmed on formal quotation' },
    ],
    relatedIds: ['hp-designjet-t-series', 'hp-designjet-z-series', 'oem-ink-toner-consumables'],
  },
  {
    id: 'oem-ink-toner-consumables',
    slug: 'oem-ink-toner-consumables',
    name: 'Ink Cartridges, Toners & Printheads',
    seriesLabel: 'Illustrative Supply Entry',
    brand: 'Multi-Brand & Supplies',
    categoryId: 'printing-consumables',
    categoryName: 'Printing Consumables',
    shortDescription:
      'Genuine ink cartridges, toner bottles, drum units, and replacement printheads matched to HP and Konica Minolta printers.',
    overview:
      'Using matched consumables helps preserve printhead longevity, colour consistency, and manufacturer hardware performance. Share your printer model number to confirm exact part codes and lead times.',
    illustrativeNote:
      'Illustrative supply entry. Part numbers and compatible cartridge capacities are verified against your exact printer model.',
    image: PRODUCT_ASSETS.suppliesMedia,
    imageAlt: 'Commercial ink cartridges and printing consumables',
    featured: false,
    keyFeatures: [
      'Model-matched pigment/dye inks and office/production toners',
      'Replacement printheads, maintenance cartridges, and imaging drums',
      'Reduces downtime with planned reorder support for high-usage teams',
      'Bulk institutional and corporate supply fulfilment across Delhi NCR',
    ],
    applications: [
      'Scheduled replenishment for office multifunction fleets',
      'Large-format plotter ink and printhead replacement',
      'Production print shop toner and drum continuity',
      'Institutional and departmental supply contracts',
    ],
    specifications: [
      { label: 'Catalogue Entry Type', value: 'Illustrative Consumables Reference' },
      { label: 'Supported Lines', value: 'HP & Konica Minolta Systems' },
      { label: 'Supply Scope', value: 'Inks, Toners, Printheads & Drums' },
      { label: 'Ordering', value: 'By printer model or part number' },
      { label: 'Availability & Pricing', value: 'Confirmed on formal quotation' },
    ],
    relatedIds: ['konica-minolta-bizhub-series', 'hp-designjet-t-series', 'plotter-bond-coated-media'],
  },
  {
    id: 'printer-accessories-stands',
    slug: 'printer-accessories-stands',
    name: 'Spindles, Stands & Finishing Accessories',
    seriesLabel: 'Illustrative Supply Entry',
    brand: 'Multi-Brand & Supplies',
    categoryId: 'printer-accessories-supplies',
    categoryName: 'Printer Accessories and Supplies',
    shortDescription:
      'Printer stands, extra roll spindles, paper feed trays, output stackers, and finisher units for streamlined print rooms.',
    overview:
      'Expand media handling capacity and reduce manual intervention with compatible printer stands, spare roll spindles for rapid media swaps, auxiliary paper cassettes, and output finishing accessories.',
    illustrativeNote:
      'Illustrative accessory entry. Hardware compatibility is verified against your specific printer series and serial model.',
    image: PRODUCT_ASSETS.designJetT,
    imageAlt: 'Wide-format printer floor stand, spindle, and output catch basket',
    featured: false,
    keyFeatures: [
      'Extra spindles to keep multiple roll widths pre-loaded and ready',
      'Sturdy stands and media catch baskets for clean print handling',
      'Additional office paper trays and booklet finishers for MFPs',
      'Professional installation and configuration support available',
    ],
    applications: [
      'Multi-media design studios switching paper types frequently',
      'High-volume corporate mailrooms and print corners',
      'Reprographics businesses requiring organized output stacking',
      'Institutional print rooms upgrading feeder capacity',
    ],
    specifications: [
      { label: 'Catalogue Entry Type', value: 'Illustrative Accessory Reference' },
      { label: 'Category', value: 'Printer Accessories and Supplies' },
      { label: 'Scope', value: 'Spindles, Stands, Trays & Stackers' },
      { label: 'Verification', value: 'Matched by equipment model' },
      { label: 'Availability & Pricing', value: 'Confirmed on formal quotation' },
    ],
    relatedIds: ['hp-designjet-t-series', 'konica-minolta-bizhub-series', 'plotter-bond-coated-media'],
  },
];
