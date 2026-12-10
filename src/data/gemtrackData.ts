export type SegmentCategory =
  | 'Healthcare & Lab'
  | 'Infrastructure & Engineering'
  | 'IT, Safety & Services';

export interface HeroSlide {
  id: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
  image: string;
  imageAlt: string;
}

export interface PortfolioChapter {
  id: 'mission' | 'vision' | 'capabilities' | 'reach' | 'compliance';
  index: string;
  label: string;
  headline: string;
  summary: string;
  statValue: string;
  statLabel: string;
  image: string;
  imageAlt: string;
  highlights: { title: string; detail: string }[];
  tags: string[];
}

export interface OperationalPillar {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  image: string;
  imageAlt: string;
}

export interface HealthcareSpecialty {
  code: string;
  name: string;
  scope: string;
  image: string;
}

export interface BusinessSegment {
  id: number;
  name: string;
  category: SegmentCategory;
  summary: string;
}

export interface BrandPartner {
  name: string;
  logo?: string;
  darkBg?: boolean;
  monogram: string;
  accent: string;
  specialty: string;
}

export interface GovSectorSpotlight {
  category: string;
  emblem: string;
  image: string;
  description: string;
}

export interface CorporateAccount {
  name: string;
  sector: string;
  logo: string;
  darkBg?: boolean;
}

export interface GroupCompany {
  name: string;
  address: string;
  ministry: string;
}

export interface TestimonialItem {
  id: number;
  quote: string;
  author: string;
  designation: string;
  organization: string;
  sector: string;
  segment: string;
}

export const COMPANY_INFO = {
  name: 'Gemtrack E-Procurement Private Limited',
  shortName: 'GEMTRACK',
  tagline: 'A Complete Solution of GeM (Government e-Marketplace)',
  motto: 'Health is Wealth',
  established: '2019',
  certifications: [
    'ISO 9001:2015',
    'ISO 13485:2016',
    'CE Certified',
    'WHO : GMP Compliant',
    'GeM Registered',
  ],
  headOffice: {
    title: 'Head Office & Corporate Office — Junagadh',
    shortTitle: 'Junagadh (Head & Corporate Office)',
    address:
      'Office No. 315-B, 3rd Floor, Indralok Arcade, Near Talav Gate Fatak, Jayshree Road, Junagadh 362001 (Gujarat), India.',
  },
  // Gemtrack's physical Head Office and Corporate Office are in Junagadh only; these cities indicate regional presence.
  availableCities: ['Pune', 'Mumbai', 'Rajkot', 'Surat', 'Baroda', 'Ahmedabad'],
  phones: [
    { id: 'hq', label: 'Corporate & Head Office Desk', number: '+91 63588 21221', ext: 'Junagadh HQ' },
    { id: 'gem', label: 'GeM & Government Tender Cell', number: '+91 63588 20220', ext: 'Tender Desk' },
    { id: 'sales', label: 'Healthcare & Biomedical Sales', number: '+91 63588 20520', ext: 'Medical Supply' },
    { id: 'service', label: 'Biomedical Service & Support', number: '+91 63588 20620', ext: 'AMC & Onsite' },
    { id: 'landline', label: 'Direct Inquiries & Coordination', number: '+91 63588 20720', ext: 'Direct Line' },
  ],
  emails: [
    { label: 'Technical Support & Client Helpdesk', address: 'support@gemtrack.co.in' },
    { label: 'General Inquiries & Tenders', address: 'info@gemtrack.co.in' },
  ],
  departments: [
    'Administration & Regulatory Affairs',
    'In-House Manufacturing & Production',
    'Biomedical Research & Development',
    'Institutional Sales & GeM Bidding',
    'Field Biomedical Engineering & AMC',
  ],
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    // eyebrow: 'ISO 9001:2015 • ISO 13485:2016 • CE • WHO : GMP',
    title: 'Hospital Infrastructure, ICU Units & Clinical Ward Setups',
    subtitle:
      'Equipping neonatal care wards, adult therapy units, ICU beds, and specialty clinical departments with CE-certified devices and in-house manufactured hospital furniture.',
    primaryCta: 'Explore Portfolio & Divisions',
    primaryHref: '#portfolio',
    secondaryCta: 'Request Tender Quote',
    secondaryHref: '#contact',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&fm=webp&w=1400&q=75',
    imageAlt: 'Modern clinical hospital reception and multi-department patient care ward',
  },
  {
    id: 2,
    // eyebrow: '360° GOVERNMENT e-MARKETPLACE (GeM) ENGINEERING PARTNER',
    title: 'Precision Hardware Testing, Power Control & GeM Fulfillment',
    subtitle:
      'Delivering specification-verified biomedical electronics, automation test rigs, industrial power systems, and IT hardware to central ministries, defence establishments, and public sector units.',
    primaryCta: 'View Government Clients',
    primaryHref: '#clients',
    secondaryCta: 'View 20 Business Verticals',
    secondaryHref: '#segments',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&fm=webp&w=1400&q=75',
    imageAlt: 'Engineer calibrating and testing industrial and electronic hardware assembly with laptop diagnostics',
  },
  {
    id: 3,
    // eyebrow: 'AUTOMATED DIAGNOSTICS & LABORATORY INSTRUMENTATION',
    title: 'Clinical Pathology Labs, Analyzers & CSSD Cold Chains',
    subtitle:
      'Commissioning high-throughput laboratory analyzers, hematology workstations, blood bank storage, and CSSD sterilization equipment backed by 40+ global OEM collaborations.',
    primaryCta: 'See Healthcare Divisions',
    primaryHref: '#healthcare',
    secondaryCta: 'Collaborating OEMs',
    secondaryHref: '#brands',
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&fm=webp&w=1400&q=75',
    imageAlt: 'Automated diagnostic laboratory analyzers and clinical pathology scientist workflow',
  },
  {
    id: 4,
    // eyebrow: 'WEB, SOFTWARE & MOBILE APPLICATION DEVELOPMENT',
    title: 'Web Portals, Enterprise Software & Mobile Applications',
    subtitle:
      'Engineering custom software, responsive enterprise web portals, and cross-platform Android & iOS mobile apps built for modern clinical and institutional teams.',
    primaryCta: 'Explore IT & Software Verticals',
    primaryHref: '#segments',
    secondaryCta: 'Start Your Project',
    secondaryHref: '#contact',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&fm=webp&w=1400&q=75',
    imageAlt: 'Developer workstation showing live software code, web portal browser, and mobile app hardware',
  },
  {
    id: 5,
    // eyebrow: 'TURNKEY HOSPITAL & INSTITUTIONAL CAMPUS NETWORK',
    title: '20 Procurement Verticals Across 7 Registered Group Entities',
    subtitle:
      'Executing turnkey hospital campuses, Modular OTs, fire safety, water purification, and multi-city institutional supply coordinated from our Junagadh Head & Corporate Office.',
    primaryCta: 'Explore Group Entities',
    primaryHref: '#group',
    secondaryCta: 'Connect With Us',
    secondaryHref: '#contact',
    image:
      'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&fm=webp&w=1400&q=75',
    imageAlt: 'Multi-story regional hospital campus exterior and emergency entrance infrastructure',
  },
];

export const ANIMATED_METRICS = [
  { label: 'Serving Since', value: 2019, suffix: '' },
  { label: 'Business Verticals', value: 20, suffix: '' },
  { label: 'Collaborating OEMs', value: 40, suffix: '+' },
  { label: 'Ministry & Gov Accounts', value: 66, suffix: '+' },
  { label: 'Cities Covered', value: 7, suffix: '' },
  { label: 'Group Entities', value: 7, suffix: '' },
] as const;

export const PORTFOLIO_CHAPTERS: PortfolioChapter[] = [
  {
    id: 'mission',
    index: '01',
    label: 'Mission',
    headline: 'Cost-Effective Healthcare Equipment With Zero Compromise on Care',
    summary:
      // 'To deliver certified medical devices, laboratory instruments, and hospital infrastructure to clinical end-users with responsive biomedical engineering and predictable delivery timelines.',
      '“To provide cost effective and value added solutions in advanced healthcare equipment products to our end users.”\nOur aim is to provide our customers best quality products and services with compassionate care and exceptional service. Our mission is to come up with innovative biomedical equipments and deliver them across the globe. Providing timely and quality services is the main motto of our organization.',
    statValue: '100%',
    statLabel: 'Specification-Compliant GeM Fulfillment',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&fm=webp&w=1000&q=75',
    imageAlt: 'Clinical healthcare diagnostics and patient care technology',
    highlights: [
      {
        title: 'Direct Clinical Impact',
        detail: 'Equipping NICUs, ICUs, Modular OTs, and Blood Banks with calibrated hardware.',
      },
      {
        title: 'Onsite Biomedical Training',
        detail: 'In-house biomedical engineers conduct live product demos and clinical orientation.',
      },
    ],
    tags: ['Patient Safety', 'Biomedical Engineering', 'On-Time Delivery'],
  },
  {
    id: 'vision',
    index: '02',
    label: 'Vision',
    headline: 'India’s Most Trusted Partner for Specialty Healthcare & Public Tenders',
    summary:
      // 'To build enduring trust across central ministries, state health missions, and corporate hospital groups through transparent procurement governance, international quality, and accessible pricing.',
      'To be a well-recognized brand with focus on quality, affordable price and availability to provide better health care. Gem track E-Procurement Private Limited offers solutions that improve quality of life. Our aim is to be recognized as a provider of specialty patient care products within the medical device industry and to be the most respected national provider of medical and surgical equipment and services while maintaining utmost quality and professionalism. ',
    statValue: '6+ Cities',
    statLabel: 'Junagadh HQ • Pan-India Supply Availability',
    image:
      'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&fm=webp&w=1000&q=75',
    imageAlt: 'Hospital surgical suite and clinical vision',
    highlights: [
      {
        title: 'National Institutional Footprint',
        detail: 'Junagadh HQ coordinating supply across Gujarat, Maharashtra, Rajasthan, and Goa.',
      },
      {
        title: 'OEM-to-Hospital Synergy',
        detail: 'Bridging global diagnostics manufacturers with Indian public healthcare missions.',
      },
    ],
    tags: ['National Presence', 'Affordable Quality', 'Long-Term Partnerships'],
  },
  {
    id: 'capabilities',
    index: '03',
    label: 'Capabilities',
    headline: 'Manufacturing, Global Imports & End-to-End Turnkey Execution',
    summary:
      'Operating across four flagship GEMTRACK divisions—Medical Devices, Home Health Care, Rehabilitation, and Surgical—supported by in-house fabrication and multi-vendor sourcing.',
    statValue: '20',
    statLabel: 'Active Procurement & Engineering Verticals',
    image:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&fm=webp&w=1000&q=75',
    imageAlt: 'Precision laboratory equipment and sterilization workflow',
    highlights: [
      {
        title: 'In-House Production',
        detail: 'Manufacturing OT tables, dental units, motorized ICU beds, and stainless trolleys.',
      },
      {
        title: 'Turnkey Infrastructure',
        detail: 'Cleanroom Modular OTs, CSSD autoclaves, RO water plants, and medical interiors.',
      },
    ],
    tags: ['In-House Manufacturing', 'OEM Imports', 'Turnkey OTs'],
  },
  {
    id: 'reach',
    index: '04',
    label: 'Market Reach',
    headline: 'Serving Healthcare, Defense, Space, Energy & Enterprise Accounts',
    summary:
      'From ISRO and the Indian Army to Reliance Industries and state medical corporations, our 7-entity group network covers specialized ministry mandates nationwide.',
    statValue: '66+',
    statLabel: 'Government & PSU Institutions Served',
    image:
      'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&fm=webp&w=1000&q=75',
    imageAlt: 'Modern medical science and laboratory research facility',
    highlights: [
      {
        title: 'Public & Defense Sectors',
        detail: 'GMSC, NHM, ESIC, Indian Army, BSF, Ministry of Railways, and DAE.',
      },
      {
        title: 'Research, Pharma & Corporate',
        detail: 'Clinical pathology labs, biotech R&D centers, universities, and CSR foundations.',
      },
    ],
    tags: ['Central Ministries', 'Corporate & CSR', 'Universities & R&D'],
  },
  {
    id: 'compliance',
    index: '05',
    label: 'Compliance',
    headline: 'Audited Quality Systems Built for Government e-Marketplace Standards',
    summary:
      'Every shipment, tender bid, and turnkey installation follows documented ISO quality controls, OEM authorization protocols, and post-warranty AMC governance.',
    statValue: '4 Std',
    statLabel: 'ISO 9001 • ISO 13485 • CE • WHO : GMP',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&fm=webp&w=1000&q=75',
    imageAlt: 'Certified electronic systems and precision hardware compliance',
    highlights: [
      {
        title: 'Medical Device QMS',
        detail: 'Certified under ISO 13485:2016, ISO 9001:2015, CE conformity, and WHO : GMP.',
      },
      {
        title: 'Risk & Redundancy Control',
        detail: 'Parallel OEM tie-ups ensure uninterrupted supply for multi-crore GeM contracts.',
      },
    ],
    tags: ['ISO 13485:2016', 'WHO : GMP', 'GeM Audit Ready'],
  },
];

export const OPERATIONAL_PILLARS: OperationalPillar[] = [
  {
    code: 'PILLAR 01',
    title: 'In-House Hospital Manufacturing',
    subtitle: 'OT Tables • ICU Beds • Dental Units',
    description:
      'Dedicated production lines manufacturing motorized ICU beds, C-arm OT tables, Fowler beds, dental chairs, and sterile SS hospital furniture.',
    metric: 'ISO 13485 Production',
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&fm=webp&w=900&q=75',
    imageAlt: 'Hospital bed and patient care furniture setup',
  },
  {
    code: 'PILLAR 02',
    title: 'Direct Global OEM Imports',
    subtitle: '40+ Collaborating Brands',
    description:
      'Authorized channel sourcing from global diagnostic, analytical lab, cyber-forensics, power control, and safety equipment leaders.',
    metric: '40+ OEM Authorizations',
    image:
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&fm=webp&w=900&q=75',
    imageAlt: 'Precision analytical laboratory instrumentation',
  },
  {
    code: 'PILLAR 03',
    title: '360° GeM & Turnkey Execution',
    subtitle: 'Single-Window Tender Delivery',
    description:
      'Complete bid documentation, custom technical compliance, multi-site logistics, and turnkey Modular OT & hospital interior commissioning.',
    metric: '7 Sister Concerns',
    image:
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&fm=webp&w=900&q=75',
    imageAlt: 'Modern institutional hospital building and infrastructure',
  },
  {
    code: 'PILLAR 04',
    title: 'Biomedical Service & AMC',
    subtitle: 'Onsite Installation & Calibration',
    description:
      'Field biomedical engineers coordinated from our Junagadh Head & Corporate Office for installation, staff orientation, preventive checks, and AMC.',
    metric: '6+ Service Cities',
    image:
      'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&fm=webp&w=900&q=75',
    imageAlt: 'Biomedical surgical equipment calibration and setup',
  },
];

export const HEALTHCARE_SPECIALTIES: HealthcareSpecialty[] = [
  {
    code: 'MED-01',
    name: 'Hospital Furniture',
    scope: 'Motorized ICU beds, Fowler beds, ward trolleys, and examination couches',
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
  {
    code: 'MED-02',
    name: 'NICU',
    scope: 'Infant warmers, phototherapy units, neonatal incubators, and monitors',
    image:
      'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
  {
    code: 'MED-03',
    name: 'Dental',
    scope: 'Electric dental chairs, suction units, compressors, and clinical kits',
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
  {
    code: 'MED-04',
    name: 'Hospital Interior',
    scope: 'Medical wall panels, anti-bacterial flooring, nurse stations, and partitions',
    image:
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
  {
    code: 'MED-05',
    name: 'ICU',
    scope: 'Multi-para patient monitors, ICU ventilators, syringe pumps, and central stations',
    image:
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
  {
    code: 'MED-06',
    name: 'Cold Storage',
    scope: 'Vaccine refrigerators, ultra-low deep freezers, and mortuary cold rooms',
    image:
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
  {
    code: 'MED-07',
    name: 'Laboratory',
    scope: 'Pathology analyzers, centrifuges, biosafety cabinets, and lab glassware',
    image:
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
  {
    code: 'MED-08',
    name: 'CSSD',
    scope: 'Horizontal autoclaves, ultrasonic cleaners, and sterilization packaging lines',
    image:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
  {
    code: 'MED-09',
    name: 'Surgical',
    scope: 'C-arm compatible OT tables, shadowless OT lights, and surgical instrument sets',
    image:
      'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
  {
    code: 'MED-10',
    name: 'Blood Bank',
    scope: 'Blood bag refrigerators, platelet agitators, plasma freezers, and tube sealers',
    image:
      'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
  {
    code: 'MED-11',
    name: 'Modular OT',
    scope: 'Turnkey laminar airflow theatres with medical gas pipeline and HEPA filtration',
    image:
      'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
  {
    code: 'MED-12',
    name: 'Disposable',
    scope: 'Sterile clinical consumables, PPE supplies, IV cannulas, and diagnostic kits',
    image:
      'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&fm=webp&w=640&q=75',
  },
];

export const BUSINESS_SEGMENTS: BusinessSegment[] = [
  {
    id: 1,
    name: 'Medical Equipments',
    category: 'Healthcare & Lab',
    summary: 'Diagnostic imaging, patient monitors, ventilators, ICU & NICU critical care systems.',
  },
  {
    id: 2,
    name: 'Lab Products',
    category: 'Healthcare & Lab',
    summary: 'Analytical instruments, centrifuges, pathology analyzers, reagents, and lab glassware.',
  },
  {
    id: 3,
    name: 'Hospital Furniture',
    category: 'Healthcare & Lab',
    summary: 'In-house manufactured motorized ICU beds, OT tables, examination couches, and trolleys.',
  },
  {
    id: 4,
    name: 'Agriculture Equipments',
    category: 'Infrastructure & Engineering',
    summary: 'Modern farm machinery, soil testing kits, irrigation systems, and agri-university tools.',
  },
  {
    id: 5,
    name: 'IT & Office Automation',
    category: 'IT, Safety & Services',
    summary: 'Enterprise servers, workstations, biometric attendance, multifunction printers, and networking.',
  },
  {
    id: 6,
    name: 'Electric Products',
    category: 'Infrastructure & Engineering',
    summary: 'Industrial switchgear, LED institutional lighting, cabling, and distribution panels.',
  },
  {
    id: 7,
    name: 'Power Backup and Control',
    category: 'Infrastructure & Engineering',
    summary: 'Online UPS systems, solar inverters, battery banks, and voltage stabilizers for critical loads.',
  },
  {
    id: 8,
    name: 'Fire Protection Equipment',
    category: 'IT, Safety & Services',
    summary: 'Addressable fire alarm panels, hydrant systems, extinguishers, and suppression setups.',
  },
  {
    id: 9,
    name: 'Turnkey Project',
    category: 'Infrastructure & Engineering',
    summary: 'End-to-end Modular OT construction, hospital interiors, CSSD units, and institutional labs.',
  },
  {
    id: 10,
    name: 'Branding and Advertising (IEC)',
    category: 'IT, Safety & Services',
    summary: 'Information, Education & Communication (IEC) campaigns, public health signage, and outreach.',
  },
  {
    id: 11,
    name: 'Surgical Instruments',
    category: 'Healthcare & Lab',
    summary: 'Precision stainless-steel surgical kits, sterilization drums, and specialty OT consumables.',
  },
  {
    id: 12,
    name: 'Office Furniture',
    category: 'Infrastructure & Engineering',
    summary: 'Ergonomic executive workstations, conference tables, modular cubicles, and storage.',
  },
  {
    id: 13,
    name: 'School & Hospital Furniture',
    category: 'Infrastructure & Engineering',
    summary: 'Dual-purpose institutional seating, hostel beds, laboratory benches, and waiting area chairs.',
  },
  {
    id: 14,
    name: 'Veterinary Equipments',
    category: 'Healthcare & Lab',
    summary: 'Animal diagnostic tools, veterinary surgical tables, and livestock healthcare supplies.',
  },
  {
    id: 15,
    name: 'Software Developing',
    category: 'IT, Safety & Services',
    summary: 'Custom hospital management systems, e-procurement portals, and enterprise web applications.',
  },
  {
    id: 16,
    name: 'Electronic Appliances',
    category: 'Infrastructure & Engineering',
    summary: 'Commercial HVAC, medical-grade refrigerators, deep freezers, and institutional appliances.',
  },
  {
    id: 17,
    name: 'Education Products',
    category: 'IT, Safety & Services',
    summary: 'Interactive smart boards, digital classrooms, STEM lab kits, and sports training equipment.',
  },
  {
    id: 18,
    name: 'Water Treatment',
    category: 'Infrastructure & Engineering',
    summary: 'Commercial RO plants, hospital water purification, effluent treatment, and filtration units.',
  },
  {
    id: 19,
    name: 'Swachh Bharat Mission',
    category: 'IT, Safety & Services',
    summary: 'Solid waste management bins, sanitation machinery, fogging units, and civic hygiene supplies.',
  },
  {
    id: 20,
    name: 'Manpower and Security Services',
    category: 'IT, Safety & Services',
    summary: 'Trained facility support staff, biomedical technicians, security personnel, and surveillance.',
  },
];

export const COLLABORATING_BRANDS: Record<string, BrandPartner[]> = {
  'Healthcare & Diagnostics': [
    { name: 'PerkinElmer', logo: '/logos/perkinelmer.svg', monogram: 'PE', accent: '#004B87', specialty: 'Analytical & Diagnostics' },
    { name: 'Sartorius', logo: '/logos/sartorius.svg', monogram: 'SA', accent: '#111827', specialty: 'Biopharma & Weighing' },
    { name: 'Mettler Toledo', logo: '/logos/mettler-toledo.svg', monogram: 'MT', accent: '#005596', specialty: 'Precision Lab Balances' },
    { name: 'B. Braun', logo: '/logos/bbraun.svg', monogram: 'BB', accent: '#009E60', specialty: 'Surgical & Infusion' },
    { name: 'Abbott', logo: '/logos/abbott.svg', monogram: 'AB', accent: '#0072CE', specialty: 'Clinical Diagnostics' },
    { name: 'BPL Medical Technologies', logo: '/logos/bpl-medical.png', monogram: 'BPL', accent: '#0095DA', specialty: 'Critical Care & ECG' },
    { name: 'Takagi', logo: '/logos/takagi.png', monogram: 'TK', accent: '#0066B3', specialty: 'Ophthalmic Optics' },
    { name: 'Konica Minolta', logo: '/logos/konica-minolta.svg', monogram: 'KM', accent: '#0062B1', specialty: 'Digital X-Ray & Imaging' },
    { name: 'Remi', logo: '/logos/remi.png', monogram: 'RM', accent: '#DC2626', specialty: 'Blood Bank & Centrifuges' },
    { name: 'Boule', logo: '/logos/boule.webp', monogram: 'BL', accent: '#0C2D48', specialty: 'Hematology Analyzers' },
    { name: 'Velp Scientifica', logo: '/logos/velp-scientifica.svg', monogram: 'VS', accent: '#0284C7', specialty: 'Analytical Instrumentation' },
    { name: 'iGene Labserve', logo: '/logos/igene-labserve.webp', monogram: 'iG', accent: '#059669', specialty: 'Molecular & Lab Systems' },
    { name: 'Lab Systems', monogram: 'LS', accent: '#084C61', specialty: 'Clinical Lab Engineering' },
  ],
  'IT, Forensics & Cyber Security': [
    { name: 'HP', logo: '/logos/hp.svg', monogram: 'HP', accent: '#0096D6', specialty: 'Enterprise Computing' },
    { name: 'Acer', logo: '/logos/acer.svg', monogram: 'AC', accent: '#4D7C0F', specialty: 'Institutional Workstations' },
    { name: 'Brother', logo: '/logos/brother.svg', monogram: 'BR', accent: '#0D2EA0', specialty: 'Office Automation & Print' },
    { name: 'LG', logo: '/logos/lg.svg', monogram: 'LG', accent: '#A50034', specialty: 'Medical & Commercial Displays' },
    { name: 'Maltego', logo: '/logos/maltego.svg', darkBg: true, monogram: 'MG', accent: '#0F172A', specialty: 'OSINT & Cyber Forensics' },
    { name: 'Corsight', logo: '/logos/corsight.svg', monogram: 'CS', accent: '#1E293B', specialty: 'AI Biometric Security' },
    { name: 'IronNet', logo: '/logos/ironnet.png', monogram: 'IN', accent: '#0F172A', specialty: 'Collective Cyber Defense' },
    { name: 'Cyethack Solutions', logo: '/logos/cyethack.png', monogram: 'CY', accent: '#1D6B67', specialty: 'Vulnerability & Security' },
    { name: 'Forenzy', monogram: 'FZ', accent: '#1E3A8A', specialty: 'Digital Forensics Tools' },
    { name: '63 SATS', monogram: '63', accent: '#084298', specialty: 'Cyber Defense Platforms' },
    { name: 'Robotized World', monogram: 'RW', accent: '#4338CA', specialty: 'Automation & Robotics' },
    { name: 'Verder Scientific', logo: '/logos/verder-scientific.svg', monogram: 'VD', accent: '#004994', specialty: 'Sample Prep & Material Lab' },
  ],
  'Safety, Power, Sports & Institutional': [
    { name: 'Honeywell', logo: '/logos/honeywell.svg', monogram: 'HW', accent: '#C81E3A', specialty: 'Fire & Life Safety' },
    { name: 'Eaton', logo: '/logos/eaton.svg', monogram: 'ET', accent: '#005EB8', specialty: 'UPS & Power Management' },
    { name: 'Hochiki', logo: '/logos/hochiki.png', monogram: 'HK', accent: '#CC0000', specialty: 'Fire Detection Systems' },
    { name: 'Hi-Focus', monogram: 'HF', accent: '#B91C1C', specialty: 'CCTV & Surveillance' },
    { name: 'Securus', logo: '/logos/securus.webp', monogram: 'SC', accent: '#DC2626', specialty: 'Indigenous Security Tech' },
    { name: 'Supreme', logo: '/logos/supreme.svg', monogram: 'SP', accent: '#0369A1', specialty: 'Institutional Seating & Piping' },
    { name: 'Ergo', monogram: 'EG', accent: '#334155', specialty: 'Ergonomic Workstations' },
    { name: 'Raindrops Water Technologies', monogram: 'RD', accent: '#0284C7', specialty: 'RO & Water Purification' },
    { name: 'Aerofit', logo: '/logos/aerofit.jpg', monogram: 'AF', accent: '#1E3A8A', specialty: 'Commercial Fitness Systems' },
    { name: 'Globus', logo: '/logos/globus.avif', monogram: 'GL', accent: '#1E40AF', specialty: 'Smart Education & EdTech' },
    { name: 'Koxtons', logo: '/logos/koxtons.jpg', monogram: 'KX', accent: '#DC2626', specialty: 'Sports & Athletics Gear' },
    { name: 'Alfa', monogram: 'AL', accent: '#0F766E', specialty: 'Institutional Appliances' },
    { name: 'Higeia', monogram: 'HG', accent: '#0D9488', specialty: 'Clinical Hygiene Systems' },
    { name: 'CKS Acoustics', logo: '/logos/cks-acoustics.webp', monogram: 'CK', accent: '#084C61', specialty: 'Pro Audio & PA Systems' },
    { name: 'BioMax', logo: '/logos/biomax.png', darkBg: true, monogram: 'BM', accent: '#166534', specialty: 'Biometric Access Control' },
  ],
};

export const GOV_SECTOR_SPOTLIGHTS: GovSectorSpotlight[] = [
  {
    category: 'Health & Medical Bodies',
    emblem: '/logos/emblem-of-india.svg',
    image:
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&fm=webp&w=900&q=75',
    description: 'Supplying GMSC, NHM, ESIC, NACO, and state public health directorates.',
  },
  {
    category: 'Defense, Security & Transport',
    emblem: '/logos/indian-army.svg',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&fm=webp&w=900&q=75',
    description: 'Serving Indian Army, Ministry of Defence, BSF, Police, Railways, and India Post.',
  },
  {
    category: 'Central Ministries & Departments',
    emblem: '/logos/isro.svg',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&fm=webp&w=900&q=75',
    description: 'Fulfilling ISRO, DAE, Telecom, Power, Mines, and 30+ Union Ministry mandates.',
  },
  {
    category: 'State, Power, Education & Sports',
    emblem: '/logos/indian-railways.svg',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&fm=webp&w=900&q=75',
    description: 'Supporting SAI, Khelo India, PGVCL, GETCO, GBRC, and state universities.',
  },
];

export const GOVERNMENT_CLIENTS: Record<string, string[]> = {
  'Health & Medical Bodies': [
    'Gujarat Medical Services Corporation (GMSC)',
    'National Health Mission (NHM)',
    'National AIDS Control Organisation (NACO)',
    'Employees’ State Insurance Corporation (ESIC)',
    'Gujarat State AIDS Control Society',
    'Health & Family Welfare Dept., Govt. of Gujarat',
    'Medical & Health Services, Govt. of Rajasthan',
  ],
  'Defense, Security & Transport': [
    'Indian Army (Bharatiya Sena)',
    'Ministry of Defence, Govt. of India',
    'Border Security Force (BSF)',
    'Gujarat Police',
    'Ministry of Railways, Govt. of India',
    'Ministry of Civil Aviation',
    'Ministry of Road Transport and Highways',
    'India Post (Bharatiya Dak)',
  ],
  'Central Ministries & Departments': [
    'Department of Space (ISRO)',
    'Department of Atomic Energy (DAE)',
    'Ministry of Personnel, Public Grievances and Pensions',
    'Ministry of Minority Affairs',
    'Ministry of Statistics and Programme Implementation',
    'Ministry of Women and Child Development',
    'Department of Telecommunications',
    'Indian Revenue Service (IRS)',
    'Income Tax Department',
    'Ministry of Coal',
    'Ministry of Commerce & Industry',
    'Ministry of Corporate Affairs',
    'Ministry of Culture',
    'Ministry of Development of North-Eastern Region',
    'Ministry of External Affairs',
    'Ministry of Consumer Affairs, Food & Public Distribution',
    'Department of Heavy Industry',
    'Ministry of Water Resources',
    'Ministry of Labour & Employment',
    'Ministry of Housing and Urban Affairs',
    'Ministry of Information and Broadcasting',
    'Ministry of Power',
    'Ministry of Parliamentary Affairs',
    'Ministry of Panchayati Raj',
    'Ministry of Social Justice & Empowerment',
    'Ministry of Petroleum and Natural Gas',
    'Ministry of Law and Justice',
    'Ministry of Tourism',
    'Ministry of Rural Development',
    'Ministry of Steel',
    'Ministry of Textiles',
    'Ministry of Housing & Urban Poverty Alleviation',
    'Ministry of Mines',
    'Ministry of New and Renewable Energy',
  ],
  'State, Power, Education & Sports': [
    'Forest Department, Govt. of Gujarat',
    'Sports Authority of India (SAI)',
    'Sports Authority of Gujarat',
    'Fit India & Khelo India',
    'Ministry of Youth Affairs and Sports',
    'Junagadh Agricultural University',
    'Gujarat Commercial Tax',
    'Ministry of Environment, Forest & Climate Change',
    'Central University of Gujarat',
    'Directorate of Employment & Training, Gujarat',
    'Gujarat Biotechnology Research Centre (GBRC)',
    'Ministry of Human Resource Development (MHRD)',
    'PGVCL (Paschim Gujarat Vij Company Ltd.)',
    'GETCO (Gujarat Energy Transmission Corp.)',
    'Gujarat Tourism',
    'Department of Science & Technology (Govt. of Gujarat)',
    'Swachh Bharat Mission',
  ],
};

export const PRIVATE_CLIENTS: CorporateAccount[] = [
  {
    name: 'Reliance Industries Limited',
    sector: 'Energy, Petrochemicals & Retail',
    logo: '/logos/reliance-dark.svg',
  },
  {
    name: 'Adani Foundation',
    sector: 'Infrastructure, Healthcare & CSR',
    logo: '/logos/adani.svg',
  },
  {
    name: 'Gajera Trust',
    sector: 'Education & Healthcare Institutions',
    logo: '/logos/gajera-trust.png',
  },
  {
    name: 'Hindustan Petroleum (HPCL)',
    sector: 'Oil, Gas & Public Sector Enterprise',
    logo: '/logos/hpcl.svg',
  },
  {
    name: 'Phillips Carbon Black Limited',
    sector: 'Specialty Chemicals & Manufacturing',
    logo: '/logos/pcbl.png',
    darkBg: true,
  },
  {
    name: 'Sanghi Cement',
    sector: 'Infrastructure & Heavy Manufacturing',
    logo: '/logos/sanghi-cement.png',
  },
];

export const GROUP_COMPANIES: GroupCompany[] = [
  {
    name: 'Universal Enterprise',
    address:
      'Krushna Kunj, Bhuvneshwar Nagar Street No. 3, Bhuvneshwar Temple, Gandhigram, Junagadh – 362001, Gujarat',
    ministry: 'Ministry of Panchayati Raj',
  },
  {
    name: 'Rakesh Business Solutions',
    address:
      'Khodiyarnagar Cross Road, C-405 Soundarya Basic, New VIP Road, Near Satyam Party Plot, Vadodara – 390018, Gujarat',
    ministry: 'Ministry of Youth Affairs and Sports',
  },
  {
    name: 'Parojigs Enterprise',
    address: 'B-303, Sahajanad-B Apartment, Zanzarda Road, Junagadh – 362001, Gujarat',
    ministry: 'Ministry of Panchayats, Rural Housing & Rural Development',
  },
  {
    name: 'Panshul Multitrade Private Limited',
    address:
      'F.F/4/B, Manibhadra Complex, Opp. Rajasthan Hospital, Camp Road, Shahibaug, Ahmedabad – 380004, Gujarat',
    ministry: 'Ministry of Chemicals and Fertilizers',
  },
  {
    name: 'Technomecaz Business Solution Pvt. Ltd.',
    address: 'Aveda Sheri, 102, Navagam Bilkha, Junagadh – 362110, Gujarat',
    ministry: 'Ministry of Environment, Forest and Climate Change',
  },
  {
    name: 'Kshipra Medical Equipments',
    address:
      '62, TDT Mega Industrial Park, Lamdapura, Manjusar, Savli Road, Vadodara – 391775, Gujarat',
    ministry: 'Ministry of Health and Family Welfare, Health and Medical Education & Research',
  },
  {
    name: 'Shatrunjay International',
    address:
      'S No. 581/6/6, Shop No. 10, G S Tower, Market Yard, Pune (M. Corp.), Tal. Pune City, Dist. Pune – 411037',
    ministry: 'Ministry of Defence',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    quote:
      'Gemtrack delivered our entire ICU bed and multipara patient monitor consignment ahead of the GeM tender window. Their biomedical engineers completed installation and nursing staff training onsite within 48 hours.',
    author: 'Medical Procurement & Stores Division',
    designation: 'Tertiary Care Hospital Network',
    organization: 'Gujarat Healthcare Institutions',
    sector: 'Healthcare & Critical Care',
    segment: 'ICU & Hospital Furniture',
  },
  {
    id: 2,
    quote:
      'From technical bid documentation to CSSD autoclave commissioning, their compliance paperwork and OEM authorization transparency eliminated every audit bottleneck we previously faced.',
    author: 'Chief Laboratory & CSSD Coordinator',
    designation: 'Clinical Pathology & Diagnostics Center',
    organization: 'Western India Research Consortium',
    sector: 'Laboratory & Sterilization',
    segment: 'CSSD & Lab Products',
  },
  {
    id: 3,
    quote:
      'We relied on Gemtrack for a turnkey Modular OT and power-backup upgrade. Having in-house furniture fabrication alongside Eaton and Honeywell infrastructure partners streamlined single-vendor accountability.',
    author: 'Infrastructure & Biomedical Projects Lead',
    designation: 'Corporate & Trust Hospital Group',
    organization: 'Surat & Vadodara Regional Wing',
    sector: 'Turnkey Hospital Projects',
    segment: 'Modular OT & Power Backup',
  },
  {
    id: 4,
    quote:
      'Their multi-category GeM fulfillment capability—from cold chain vaccine refrigerators to IT workstations and fire safety hardware—allowed our institutional procurement team to consolidate regional deliveries reliably.',
    author: 'Institutional Purchase Officer',
    designation: 'State Public Sector & Academic Campus',
    organization: 'Gujarat & Maharashtra Zone',
    sector: 'Public Sector Procurement',
    segment: 'Multi-Sector GeM Supply',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Healthcare', href: '#healthcare' },
  { label: 'Segments', href: '#segments' },
  { label: 'Brands', href: '#brands' },
  { label: 'Clients', href: '#clients' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
] as const;
