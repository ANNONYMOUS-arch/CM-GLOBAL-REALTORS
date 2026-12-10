export interface PhoneContact {
  display: string;
  telHref: string;
  whatsappNumber: string;
  whatsappHref: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName:
    | 'Building2'
    | 'ClipboardCheck'
    | 'Home'
    | 'Users'
    | 'Compass'
    | 'Briefcase'
    | 'Layers'
    | 'KeyRound'
    | 'HardHat';
  featured: boolean;
}

export const COMPANY_INFO = {
  name: 'CM GLOBAL REALTORS LTD',
  slogan: 'FROM VISION TO VALUE',
  heroSupportText:
    'Your Trusted Partner in Real Estate, Property Management and Development.',
  address:
    'Diagonally Opposite Ibrahim Kefas Junction, Umuedem, Umueze, Ibusa, Delta State, Nigeria.',
  shortLocation: 'Ibusa, Delta State, Nigeria',
  email: 'cmglobalng@gmail.com',
  emailHref: 'mailto:cmglobalng@gmail.com',
  phones: [
    {
      display: '0806 884 6205',
      telHref: 'tel:+2348068846205',
      whatsappNumber: '2348068846205',
      whatsappHref: 'https://wa.me/2348068846205',
      label: 'Primary Line',
    },
    {
      display: '0816 492 9261',
      telHref: 'tel:+2348164929261',
      whatsappNumber: '2348164929261',
      whatsappHref: 'https://wa.me/2348164929261',
      label: 'Secondary Line',
    },
  ] as PhoneContact[],
};

export const COMPANY_IMAGES = {
  officialLogo: '/assets/aistudio/Screenshot_2026-12-10_172436_e150e16a.png',
  promotionalBanner: '/assets/aistudio/Screenshot_2026-12-10_172406_dd2069a8.png',
  heroBanner: '/src/assets/images/hero_property_development_1796920481195.jpg',
  aboutArchitecture: '/src/assets/images/about_corporate_architecture_1796920481896.jpg',
  apartmentCourtyard: '/src/assets/images/apartment_complex_courtyard_1796920482770.jpg',
  landSurveying: '/src/assets/images/land_surveying_planning_1796920482031.jpg',
};

export const ALL_SERVICES: ServiceItem[] = [
  {
    id: 'administrative-property-management',
    number: '01',
    title: 'Administrative Management of Property',
    shortDescription:
      'Structured documentation, lease administration, and day-to-day operational oversight for property owners.',
    fullDescription:
      'Comprehensive administrative oversight covering tenancy documentation, record keeping, lease coordination, scheduled reporting, and structured communication between property owners and occupants.',
    iconName: 'ClipboardCheck',
    featured: false,
  },
  {
    id: 'apartment-complex-management',
    number: '02',
    title: 'Apartment Complex Management',
    shortDescription:
      'Coordinated supervision of multi-unit apartment buildings, shared utilities, and resident standards.',
    fullDescription:
      'Dedicated management of multi-unit apartment complexes, ensuring common areas, utilities, preventive upkeep, and resident tenancy standards are consistently maintained.',
    iconName: 'Building2',
    featured: true,
  },
  {
    id: 'condominium-complex-management',
    number: '03',
    title: 'Condominium Complex Management',
    shortDescription:
      'Organised stewardship of shared building infrastructure, common grounds, and multi-owner facilities.',
    fullDescription:
      'Structured management tailored to condominium developments, coordinating shared infrastructure care, facility schedules, and transparent operational accountability across shared spaces.',
    iconName: 'Layers',
    featured: false,
  },
  {
    id: 'home-management',
    number: '04',
    title: 'Home Management',
    shortDescription:
      'Attentive care, maintenance coordination, and security oversight for private residential homes.',
    fullDescription:
      'Reliable management for private residential homes, helping homeowners protect property condition through routine inspections, maintenance coordination, and dependable supervision.',
    iconName: 'Home',
    featured: true,
  },
  {
    id: 'homeowner-association-management',
    number: '05',
    title: 'Homeowner Association Management',
    shortDescription:
      'Professional administration supporting estate governance, shared amenities, and community guidelines.',
    fullDescription:
      'Structured administrative and operational support for homeowner associations, assisting residential communities with shared facility upkeep, governance coordination, and service standards.',
    iconName: 'Users',
    featured: true,
  },
  {
    id: 'real-estate',
    number: '06',
    title: 'Real Estate Services',
    shortDescription:
      'Professional advisory and coordination for property acquisition, sales, and real estate transactions.',
    fullDescription:
      'Client-focused real estate advisory supporting individuals, families, and corporate investors in navigating property acquisition, sales, and land or building transactions with clarity.',
    iconName: 'KeyRound',
    featured: false,
  },
  {
    id: 'surveying',
    number: '07',
    title: 'Property Surveying',
    shortDescription:
      'Accurate land measurement, boundary verification, and site assessment for confident property decisions.',
    fullDescription:
      'Essential surveying services focused on accurate land measurement, boundary identification, and site evaluation so clients can proceed with development or acquisition on clear footing.',
    iconName: 'Compass',
    featured: true,
  },
  {
    id: 'property-management',
    number: '08',
    title: 'Property Management',
    shortDescription:
      'End-to-end stewardship designed to preserve asset condition, occupancy stability, and long-term value.',
    fullDescription:
      'Holistic property management solutions overseeing tenant relations, routine upkeep, asset protection, and clear owner reporting to sustain long-term property value.',
    iconName: 'Briefcase',
    featured: true,
  },
  {
    id: 'property-development',
    number: '09',
    title: 'Property Development',
    shortDescription:
      'Organised planning and execution that transforms raw land and property concepts into lasting value.',
    fullDescription:
      'Disciplined property development services guiding residential and commercial concepts from initial planning and site preparation through structured delivery.',
    iconName: 'HardHat',
    featured: true,
  },
];

export const FEATURED_SERVICES: ServiceItem[] = [
  ALL_SERVICES.find((s) => s.id === 'property-management')!,
  ALL_SERVICES.find((s) => s.id === 'property-development')!,
  ALL_SERVICES.find((s) => s.id === 'apartment-complex-management')!,
  ALL_SERVICES.find((s) => s.id === 'home-management')!,
  ALL_SERVICES.find((s) => s.id === 'surveying')!,
  ALL_SERVICES.find((s) => s.id === 'homeowner-association-management')!,
];

export const WHY_CHOOSE_US_ITEMS = [
  {
    title: 'Reliability',
    description:
      'Consistent follow-through and dependable oversight so property owners can rely on steady, accountable stewardship.',
  },
  {
    title: 'Trust',
    description:
      'Transparent communication and ethical handling of every real estate mandate, record, and client relationship.',
  },
  {
    title: 'Dedicated Property Management',
    description:
      'Structured systems for residential homes, apartment complexes, condominiums, and homeowner associations.',
  },
  {
    title: 'Professional Service',
    description:
      'Disciplined processes across surveying, real estate advisory, administration, and development coordination.',
  },
  {
    title: 'Customer-Focused Property Solutions',
    description:
      'Practical guidance tailored to each client’s goals, moving property concepts cleanly from vision to value.',
  },
];

export const CORE_VALUES = [
  {
    title: 'Trust',
    description:
      'We uphold honesty and openness in every property transaction, management agreement, and client conversation.',
  },
  {
    title: 'Reliability',
    description:
      'We deliver consistent, dependable attention to the properties and responsibilities entrusted to us.',
  },
  {
    title: 'Professionalism',
    description:
      'We maintain disciplined standards across real estate advisory, surveying, property administration, and development.',
  },
  {
    title: 'Accountability',
    description:
      'We take clear ownership of our processes, documentation, and communication with property owners and residents.',
  },
  {
    title: 'Customer Satisfaction',
    description:
      'We measure our work by how clearly and effectively we help clients achieve their real estate and property goals.',
  },
];
