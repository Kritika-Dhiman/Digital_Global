/**
 * Centralized, configurable company details for Digital Global.
 * Replace placeholder contact fields once verified business details are provided.
 */
export interface CompanyConfig {
  name: string;
  tagline: string;
  locationShort: string;
  address: {
    streetPlaceholder: string;
    locality: string;
    city: string;
    postalCode: string;
    country: string;
  };
  locations: {
    id: string;
    name: string;
    address: string;
    locality: string;
    city: string;
    postalCode: string;
    country: string;
  }[];
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string; // Digits only with country code, e.g. 9198XXXXXXXX
    whatsappDefaultMessage: string;
    email: string;
    businessHours: string;
  };
  maps: {
    isConfigured: boolean;
    embedUrl: string;
    directionsUrl: string;
    areaLabel: string;
  };
  social: {
    linkedin: string;
    instagram: string;
    facebook: string;
  };
  googleSheets: {
    defaultSpreadsheetId: string;
    defaultSpreadsheetLabel: string;
  };
  catalogueDisclaimer: string;
}

export const COMPANY_CONFIG: CompanyConfig = {
  name: 'Digital Global',
  tagline: 'B2B Printing Solutions & Equipment Supplier',
  locationShort: 'Delhi | Faridabad | Bhopal',
  address: {
    streetPlaceholder: 'N-6/252A, LGF, Neelkanth Palace',
    locality: 'Sant Nagar, East of Kailash',
    city: 'New Delhi',
    postalCode: '110065',
    country: 'India',
  },
  locations: [
    {
      id: 'delhi',
      name: 'Delhi Office',
      address: 'N-6/252A, LGF, Neelkanth Palace',
      locality: 'Sant Nagar, East of Kailash',
      city: 'New Delhi',
      postalCode: '110065',
      country: 'India',
      isPrimary: true,
    },
    {
      id: 'faridabad',
      name: 'Faridabad Office',
      address: 'Office No- 610, Tower -04, RPS, 12th Avenue, Mathura Road, Faridabad- 121013 (Haryana) ',
      locality: 'Faridabad',
      city: 'Faridabad',
      postalCode: '121013',
      country: 'India',
      isPrimary: false,
    },
    {
      id: 'bhopal',
      name: 'Bhopal Office',
      address: 'E - 8/124, GF, TRILANGA COLONY, GULMOHAR, BHOPAL - 462039',
      locality: 'Bhopal',
      city: 'Bhopal',
      postalCode: '462039',
      country: 'India',
      isPrimary: false,
    },
  ],
  contact: {
    phoneDisplay: '+91 9810367578, +91 7840886658, +91 8375036836',
    phoneHref: 'tel:011-35548105',
    whatsappNumber: '919810367578',
    whatsappDefaultMessage:
      'Hello Digital Global, I would like to enquire about your printing equipment and solutions.',
    email: 'digitalglobal.hp@gmail.com | sales@digitalglobal.net.in',
    businessHours: 'Monday – Saturday, 10:00 AM – 6:30 PM IST (Configurable)',
  },
  maps: {
    isConfigured: false,
    embedUrl: '',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sant+Nagar+East+of+Kailash+New+Delhi+India',
    areaLabel: 'N-6/252A,LGF,Neelkanth Palace, Sant Nagar, East of Kailash, New Delhi- 110065',
  },
  social: {
    linkedin: '#linkedin-placeholder',
    instagram: '#instagram-placeholder',
    facebook: '#facebook-placeholder',
  },
  googleSheets: {
    // Optional: paste your Google Sheet URL or Spreadsheet ID here to set a fixed default enquiries sheet
    defaultSpreadsheetId: '',
    defaultSpreadsheetLabel: 'Digital Global — Website Enquiries',
  },
  catalogueDisclaimer:
    'Illustrative catalogue entries are shown for reference. Exact model configurations, availability, technical datasheets, and commercial quotes are provided upon enquiry.',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = COMPANY_CONFIG.contact.whatsappNumber.replace(/[^\d]/g, '');
  const message = encodeURIComponent(
    customMessage || COMPANY_CONFIG.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${cleanNumber}?text=${message}`;
}
