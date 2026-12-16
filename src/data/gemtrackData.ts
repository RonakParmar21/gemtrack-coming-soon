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
  image: string;
  imageAlt: string;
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

export interface ServiceNavCategory {
  id: string;
  label: string;
  tagline: string;
  href: string;
  items: {
    name: string;
    detail: string;
    targetSection: string;
    topicValue: string;
  }[];
}

export interface ITServiceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
}

export interface SoftwareProduct {
  id: string;
  code: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  modules: string[];
  metrics: { label: string; value: string }[];
}

export interface TechStackItem {
  name: string;
  category: 'Web' | 'Software' | 'Mobile' | 'Cloud' | 'Database';
  short: string;
  focus: string;
  accent: string;
}

export const COMPANY_INFO = {
  name: 'Gemtrack E-Procurement Private Limited',
  shortName: 'GEMTRACK',
  tagline: 'A Complete Solution of GeM (Government e-Marketplace) & Custom IT Engineering',
  motto: 'Health is Wealth',
  established: '2019',
  footerSummary:
    'Dual-engine enterprise uniting ISO-certified medical infrastructure and Government e-Marketplace (GeM) supply with a product-and-service software engineering division building web apps, custom CRM/ERP software, mobile applications, and AI/ML solutions.',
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
  availableCities: ['Pune', 'Mumbai', 'Rajkot', 'Surat', 'Baroda', 'Ahmedabad'],
  phones: [
    { id: 'hq', label: 'Corporate & Head Office Desk', number: '+91 63588 21221', ext: 'Junagadh HQ' },
    { id: 'gem', label: 'GeM & Government Tender Cell', number: '+91 63588 20220', ext: 'Tender Desk' },
    { id: 'sales', label: 'IT Products & Software Studio', number: '+91 63588 20520', ext: 'Tech Solutions' },
    { id: 'service', label: 'Biomedical Service & Support', number: '+91 63588 20620', ext: 'AMC & Onsite' },
    { id: 'landline', label: 'Direct Inquiries & Coordination', number: '+91 63588 20720', ext: 'Direct Line' },
  ],
  emails: [
    { label: 'Technical Support & Client Helpdesk', address: 'support@gemtrack.co.in' },
    { label: 'General & Project Inquiries', address: 'info@gemtrack.co.in' },
  ],
  socialLinks: [
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/gemtrack.eprocument' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/gemtrackeprocurement?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==' },
  ],
  departments: [
    'Web, Software & Mobile Application Engineering',
    'Enterprise Product Suite (Billing, EMS, CashVoucher & E-Commerce)',
    'Administration & Regulatory Affairs',
    'In-House Medical Manufacturing & R&D',
    'Institutional Sales, GeM Bidding & AMC',
  ],
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    eyebrow: 'ISO 9001:2015 • ISO 13485:2016 • CE • WHO : GMP',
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
    eyebrow: '360° GOVERNMENT e-MARKETPLACE (GeM) ENGINEERING PARTNER',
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
    eyebrow: 'AUTOMATED DIAGNOSTICS & LABORATORY INSTRUMENTATION',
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
    eyebrow: 'WEB, SOFTWARE & MOBILE APPLICATION DEVELOPMENT',
    title: 'Web Portals, Enterprise Software & Mobile Applications',
    subtitle:
      'Product-based platforms alongside custom software, CRM/ERP workflows, Android & iOS mobile apps, UI/UX systems, e-commerce, SEO, and applied AI/ML solutions.',
    primaryCta: 'Explore IT Solutions',
    primaryHref: '#digital-studio',
    secondaryCta: 'View Ready Products',
    secondaryHref: '#products',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&fm=webp&w=1400&q=75',
    imageAlt: 'Developer workstation showing live software code, web portal browser, and mobile app hardware',
  },
  {
    id: 5,
    eyebrow: 'TURNKEY HOSPITAL & INSTITUTIONAL CAMPUS NETWORK',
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
  { label: 'Core Technologies', value: 20, suffix: '+' },
  { label: 'In-House Platforms', value: 4, suffix: '' },
  { label: 'Business Verticals', value: 20, suffix: '' },
  { label: 'Ministry & Gov Accounts', value: 66, suffix: '+' },
  { label: 'Group Entities', value: 7, suffix: '' },
] as const;

export const PORTFOLIO_CHAPTERS: PortfolioChapter[] = [
  {
    id: 'mission',
    index: '01',
    label: 'Mission',
    headline: 'Cost-Effective Healthcare Equipment With Zero Compromise on Care',
    summary:
      '“To provide cost effective and value added solutions in advanced healthcare equipment products to our end users.”\nOur aim is to provide our customers best quality products and services with compassionate care and exceptional service. Our mission is to come up with innovative biomedical equipments and deliver them across the globe. Providing timely and quality services is the main motto of our organization.',
    statValue: '100%',
    statLabel: 'Specification-Compliant GeM Fulfillment',
    image:
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&fm=webp&w=1000&q=75',
    imageAlt: 'Hospital ICU critical care monitoring and patient care infrastructure',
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
    headline: 'A Recognized Partner for Specialty Medical & Surgical Infrastructure',
    summary:
      'To be a well-recognized brand with focus on quality, affordable price and availability to provide better health care. Gemtrack E-Procurement Private Limited offers solutions that improve quality of life. Our aim is to be recognized as a provider of specialty patient care products within the medical device industry and to be the most respected national provider of medical and surgical equipment and services while maintaining utmost quality and professionalism.',
    statValue: '6+ Cities',
    statLabel: 'Junagadh HQ • Pan-India Supply Availability',
    image:
      'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&fm=webp&w=1000&q=75',
    imageAlt: 'Hospital surgical suite and clinical equipment installation',
    highlights: [
      {
        title: 'National Supply Network',
        detail: 'Head & Corporate Office in Junagadh with active presence in Pune, Mumbai, Rajkot, Surat, Baroda, and Ahmedabad.',
      },
      {
        title: 'OEM-to-Hospital Synergy',
        detail: 'Connecting global diagnostics and surgical manufacturers with public and trust hospitals.',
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
      'Operating across four flagship GEMTRACK healthcare divisions—Medical Devices, Home Health Care, Rehabilitation, and Surgical—supported by in-house hospital furniture production, global OEM authorizations, and custom enterprise software systems.',
    statValue: '20',
    statLabel: 'Active Procurement & Engineering Verticals',
    image:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&fm=webp&w=1000&q=75',
    imageAlt: 'Laboratory instrumentation and clinical sterilization infrastructure',
    highlights: [
      {
        title: 'In-House Production',
        detail: 'Manufacturing OT tables, dental units, motorized ICU beds, and stainless steel ward furniture.',
      },
      {
        title: 'Turnkey & Software Execution',
        detail: 'Modular OTs, CSSD autoclaves, RO water plants, and custom IT platforms under one team.',
      },
    ],
    tags: ['In-House Manufacturing', 'OEM Imports', 'Turnkey OTs'],
  },
  {
    id: 'reach',
    index: '04',
    label: 'Market Reach',
    headline: 'Serving Healthcare, Defense, Railways, Space & Corporate Accounts',
    summary:
      'Supporting institutional mandates from central ministries, defence commands, ISRO, Indian Railways, ESIC, and state health missions to Reliance Industries, Adani Foundation, and regional enterprises through our 7 registered group companies.',
    statValue: '66+',
    statLabel: 'Government & Enterprise Institutions Served',
    image:
      'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&fm=webp&w=1000&q=75',
    imageAlt: 'Institutional multi-department healthcare and public infrastructure campus',
    highlights: [
      {
        title: 'Public & Defense Sectors',
        detail: 'GMSC, NHM, ESIC, Indian Army, BSF, Ministry of Railways, and DAE.',
      },
      {
        title: 'Corporate, CSR & Technology',
        detail: 'Industrial CSR trusts, research laboratories, private enterprises, and custom IT clients.',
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
      'Every shipment, bid tender, and clinical installation follows documented ISO quality management, regulatory clearances, OEM authorizations, and post-warranty preventive engineering schedules.',
    statValue: '4 Std',
    statLabel: 'ISO 9001 • ISO 13485 • CE • WHO : GMP',
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&fm=webp&w=1000&q=75',
    imageAlt: 'Diagnostic quality control and calibrated instrumentation inspection',
    highlights: [
      {
        title: 'Certified Medical QMS',
        detail: 'Compliant with ISO 9001:2015, ISO 13485:2016, CE conformity, and WHO : GMP.',
      },
      {
        title: 'Direct OEM Traceability',
        detail: 'Verified manufacturer authorizations supporting uninterrupted multi-site GeM contract execution.',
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
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Hospital clinical department equipped with diagnostic and patient monitoring systems',
  },
  {
    id: 2,
    name: 'Lab Products',
    category: 'Healthcare & Lab',
    summary: 'Analytical instruments, centrifuges, pathology analyzers, reagents, and lab glassware.',
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Diagnostic pathology laboratory equipped with automated clinical analyzers',
  },
  {
    id: 3,
    name: 'Hospital Furniture',
    category: 'Healthcare & Lab',
    summary: 'In-house manufactured motorized ICU beds, OT tables, examination couches, and trolleys.',
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Hospital patient ward furnished with ICU beds and bedside medical utility racks',
  },
  {
    id: 4,
    name: 'Agriculture Equipments',
    category: 'Infrastructure & Engineering',
    summary: 'Modern farm machinery, soil testing kits, irrigation systems, and agri-university tools.',
    image:
      'https://images.unsplash.com/photo-1761839257961-4dce65b72d99?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Overhead view of precision tractor machinery operating across cultivated agricultural rows',
  },
  {
    id: 5,
    name: 'IT & Office Automation',
    category: 'IT, Safety & Services',
    summary: 'Enterprise servers, workstations, biometric attendance, multifunction printers, and networking.',
    image:
      'https://images.unsplash.com/photo-1506399558188-acca6f8cbf41?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Enterprise server racks and structured data-center computing hardware',
  },
  {
    id: 6,
    name: 'Electric Products',
    category: 'Infrastructure & Engineering',
    summary: 'Industrial switchgear, LED institutional lighting, cabling, and distribution panels.',
    image:
      'https://images.unsplash.com/photo-1780034766295-43db0f2a0fb7?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Industrial electrical switchgear panel with DIN-rail automation breakers and wiring',
  },
  {
    id: 7,
    name: 'Power Backup and Control',
    category: 'Infrastructure & Engineering',
    summary: 'Online UPS systems, solar inverters, battery banks, and voltage stabilizers for critical loads.',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Institutional solar photovoltaic array feeding power control and backup storage infrastructure',
  },
  {
    id: 8,
    name: 'Fire Protection Equipment',
    category: 'IT, Safety & Services',
    summary: 'Addressable fire alarm panels, hydrant systems, extinguishers, and suppression setups.',
    image:
      'https://images.unsplash.com/photo-1633092228879-d6a88c22e7bc?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Fire safety responder discharging an industrial extinguisher during drill training',
  },
  {
    id: 9,
    name: 'Turnkey Project',
    category: 'Infrastructure & Engineering',
    summary: 'End-to-end Modular OT construction, hospital interiors, CSSD units, and institutional labs.',
    image:
      'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Turnkey Modular Operation Theatre featuring laminar airflow ceiling and gas panels',
  },
  {
    id: 10,
    name: 'Branding and Advertising (IEC)',
    category: 'IT, Safety & Services',
    summary: 'Information, Education & Communication (IEC) campaigns, public health signage, and outreach.',
    image:
      'https://images.unsplash.com/photo-1513757378314-e46255f6ed16?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Large-format institutional outdoor billboard structure for public IEC outreach campaigns',
  },
  {
    id: 11,
    name: 'Surgical Instruments',
    category: 'Healthcare & Lab',
    summary: 'Precision stainless-steel surgical kits, sterilization drums, and specialty OT consumables.',
    image:
      'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Clinical surgical theatre and stainless-steel instrumentation tray ready for procedures',
  },
  {
    id: 12,
    name: 'Office Furniture',
    category: 'Infrastructure & Engineering',
    summary: 'Ergonomic executive workstations, conference tables, modular cubicles, and storage.',
    image:
      'https://images.unsplash.com/photo-1594235048794-fae8583a5af5?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Modern institutional office setup with ergonomic mesh task chairs and modular desks',
  },
  {
    id: 13,
    name: 'School & Hospital Furniture',
    category: 'Infrastructure & Engineering',
    summary: 'Dual-purpose institutional seating, hostel beds, laboratory benches, and waiting area chairs.',
    image:
      'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Tiered institutional lecture hall furnished with durable academic benches and seating',
  },
  {
    id: 14,
    name: 'Veterinary Equipments',
    category: 'Healthcare & Lab',
    summary: 'Animal diagnostic tools, veterinary surgical tables, and livestock healthcare supplies.',
    image:
      'https://images.unsplash.com/photo-1630438994394-3deff7a591bf?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Stainless-steel veterinary examination table inside a clean animal healthcare clinic',
  },
  {
    id: 15,
    name: 'Software Developing',
    category: 'IT, Safety & Services',
    summary: 'Custom billing, CashVoucher, CRM/ERP systems, e-commerce platforms, and web/mobile applications.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Software engineering workstation running full-stack web application code',
  },
  {
    id: 16,
    name: 'Electronic Appliances',
    category: 'Infrastructure & Engineering',
    summary: 'Commercial HVAC, medical-grade refrigerators, deep freezers, and institutional appliances.',
    image:
      'https://images.unsplash.com/photo-1721613877687-c9099b698faa?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Stainless-steel twin-door commercial cold storage appliance in an institutional kitchen',
  },
  {
    id: 17,
    name: 'Education Products',
    category: 'IT, Safety & Services',
    summary: 'Interactive smart boards, digital classrooms, STEM lab kits, and sports training equipment.',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Classroom learning environment equipped with smart presentation boards and seating',
  },
  {
    id: 18,
    name: 'Water Treatment',
    category: 'Infrastructure & Engineering',
    summary: 'Commercial RO plants, hospital water purification, effluent treatment, and filtration units.',
    image:
      'https://images.unsplash.com/photo-1653543362916-f7df09926982?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Multi-vessel industrial reverse-osmosis and water filtration plant installation',
  },
  {
    id: 19,
    name: 'Swachh Bharat Mission',
    category: 'IT, Safety & Services',
    summary: 'Solid waste management bins, sanitation machinery, fogging units, and civic hygiene supplies.',
    image:
      'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Segregated municipal recycling and solid waste collection bin for civic sanitation',
  },
  {
    id: 20,
    name: 'Manpower and Security Services',
    category: 'IT, Safety & Services',
    summary: 'Trained facility support staff, biomedical technicians, security personnel, and surveillance.',
    image:
      'https://images.unsplash.com/photo-1528312635006-8ea0bc49ec63?auto=format&fit=crop&fm=webp&w=720&q=75',
    imageAlt: 'Outdoor dome PTZ CCTV surveillance camera monitoring an institutional perimeter',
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
    address: 'Kalwa Chowk, 2nd, 210, Shikhar Complex, Jayshree Road, Talab Darwaja, Junagadh, Junagadh, Gujarat, 362001',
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
  {
    name: 'PRAHLAD SERVICES',
    address: '2ND FLOOR, OFFICE NO 15, SHIKHAR COMPLEX, JAYSHREE CINEMA ROAD, JUNAGADH, Junagadh, Gujarat, 362001',
    ministry: '',
  }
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
      'Running CashVoucher on Java Spring Boot, React, and PostgreSQL unified how our staff submit expense vouchers while admins approve requests, maintain leads, track DDs, and check live statuses effortlessly.',
    author: 'Accounts & Operations Coordination Team',
    designation: 'Enterprise Operations Division',
    organization: 'Gujarat & Western India Desk',
    sector: 'CashVoucher & Workflow Software',
    segment: 'CashVoucher • Billing • CRM',
  },
  {
    id: 3,
    quote:
      'From technical bid documentation to CSSD autoclave commissioning, their compliance paperwork and OEM authorization transparency eliminated every audit bottleneck we previously faced.',
    author: 'Chief Laboratory & CSSD Coordinator',
    designation: 'Clinical Pathology & Diagnostics Center',
    organization: 'Western India Research Consortium',
    sector: 'Laboratory & Sterilization',
    segment: 'CSSD & Lab Products',
  },
  {
    id: 4,
    quote:
      'Their engineering team delivered both our customer portal and internal CRM pipeline with zero bloat—giving our branch managers live visibility into leads, quotations, and fulfillment milestones.',
    author: 'Operations & Growth Head',
    designation: 'Industrial Distribution Partner',
    organization: 'Gujarat & Maharashtra Zone',
    sector: 'Custom Software & CRM',
    segment: 'ERP & CRM Development',
  },
];

export const SERVICES_NAV_TREE: ServiceNavCategory[] = [
  {
    id: 'web',
    label: 'Web Development',
    tagline: 'High-speed web applications, e-commerce & SEO',
    href: '#digital-studio',
    items: [
      { name: 'React & TypeScript', detail: 'Modular interactive UI systems', targetSection: '#technologies', topicValue: 'Web Development (React / TypeScript)' },
      { name: 'Next.js', detail: 'SSR portals & SEO architecture', targetSection: '#technologies', topicValue: 'Web Development (Next.js)' },
      { name: 'Node.js, FastAPI & DRF', detail: 'High-concurrency APIs & REST backends', targetSection: '#technologies', topicValue: 'Web Development (Node / FastAPI / DRF)' },
      { name: 'Java / Spring Boot & .NET', detail: 'Enterprise transactional web platforms', targetSection: '#technologies', topicValue: 'Web Development (Java / .NET)' },
      { name: 'Supabase, Firebase & SQL', detail: 'Realtime auth, Firestore & relational stores', targetSection: '#technologies', topicValue: 'Web Development (Databases & BaaS)' },
      { name: 'Gemtrack E-Commerce & SEO', detail: 'Conversion storefronts & organic growth', targetSection: '#products', topicValue: 'Gemtrack E-Commerce' },
    ],
  },
  {
    id: 'software',
    label: 'Software Development',
    tagline: 'Custom enterprise systems, CashVoucher, ERP & CRM',
    href: '#digital-studio',
    items: [
      { name: 'Java & Spring Boot', detail: 'High-throughput core systems', targetSection: '#technologies', topicValue: 'Software Development (Java / Spring Boot)' },
      { name: 'Python, FastAPI & DRF', detail: 'Rapid APIs, Django & REST services', targetSection: '#technologies', topicValue: 'Software Development (Python / FastAPI / DRF)' },
      { name: '.NET (Dotnet)', detail: 'Enterprise Windows & cloud platforms', targetSection: '#technologies', topicValue: 'Software Development (.NET)' },
      { name: 'TypeScript & Node.js', detail: 'Scalable service microservices', targetSection: '#technologies', topicValue: 'Software Development (TypeScript / Node)' },
      { name: 'PostgreSQL, MySQL & MongoDB', detail: 'Multi-tenant storage architecture', targetSection: '#technologies', topicValue: 'Software Development (Databases)' },
      { name: 'CashVoucher & CRM Builds', detail: 'Staff vouchers, DD tracking & approvals', targetSection: '#products', topicValue: 'CashVoucher' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile Development',
    tagline: 'Android & iOS apps engineered for speed',
    href: '#digital-studio',
    items: [
      { name: 'Kotlin (Android Native)', detail: 'Hardware-level performance & reliability', targetSection: '#technologies', topicValue: 'Mobile App Development (Kotlin)' },
      { name: 'Dart (Cross-Platform)', detail: 'Unified Android & iOS codebases', targetSection: '#technologies', topicValue: 'Mobile App Development (Dart)' },
      { name: 'Firebase & Supabase Sync', detail: 'Realtime push, auth & offline storage', targetSection: '#technologies', topicValue: 'Mobile Cloud Backend' },
      { name: 'AI / ML Mobile Features', detail: 'Smart diagnostics & voice/vision utilities', targetSection: '#digital-studio', topicValue: 'AI/ML Development' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Databases',
    tagline: 'Resilient hosting, BaaS & managed data',
    href: '#technologies',
    items: [
      { name: 'Amazon Web Services (AWS)', detail: 'EC2, S3, RDS & zero-downtime scaling', targetSection: '#technologies', topicValue: 'Cloud Engineering (AWS)' },
      { name: 'Microsoft Azure', detail: 'Enterprise cloud identity & hybrid infra', targetSection: '#technologies', topicValue: 'Cloud Engineering (Azure)' },
      { name: 'Supabase & Firebase', detail: 'Managed Postgres, Auth & serverless scale', targetSection: '#technologies', topicValue: 'BaaS (Supabase / Firebase)' },
      { name: 'PostgreSQL, MySQL & MongoDB', detail: 'Automated backups, indexing & replication', targetSection: '#technologies', topicValue: 'Database Engineering' },
    ],
  },
  {
    id: 'design',
    label: 'Design Studio',
    tagline: 'Product UI/UX, prototypes & visual identity',
    href: '#digital-studio',
    items: [
      { name: 'UI/UX Design', detail: 'User flows, usability testing & design systems', targetSection: '#digital-studio', topicValue: 'UI/UX Design' },
      { name: 'Mobile App Design', detail: 'Thumb-friendly gestures & iOS/Android specs', targetSection: '#digital-studio', topicValue: 'Mobile App Design' },
      { name: 'Website Design', detail: 'Editorial layouts & responsive art direction', targetSection: '#digital-studio', topicValue: 'Website Design' },
      { name: 'Prototyping & Wireframing', detail: 'Clickable blueprints before code begins', targetSection: '#digital-studio', topicValue: 'Prototyping & Wireframing' },
      { name: 'Graphic Design & Branding', detail: 'Visual identity, brochures & digital assets', targetSection: '#digital-studio', topicValue: 'Graphic Design' },
    ],
  },
  {
    id: 'ai-growth',
    label: 'AI/ML, CRM & Growth',
    tagline: 'Applied intelligence, SEO & custom automation',
    href: '#digital-studio',
    items: [
      { name: 'AI / ML Development', detail: 'Predictive models, NLP & smart automation', targetSection: '#digital-studio', topicValue: 'AI/ML Development' },
      { name: 'Custom CRM Systems', detail: 'Lead scoring, follow-ups & revenue funnels', targetSection: '#digital-studio', topicValue: 'CRM Development' },
      { name: 'E-Commerce Architecture', detail: 'Catalogs, payments & order automation', targetSection: '#digital-studio', topicValue: 'E-Commerce Development' },
      { name: 'Technical SEO Strategy', detail: 'Schema markup, speed audits & ranking plans', targetSection: '#digital-studio', topicValue: 'SEO Services' },
    ],
  },
];

export const ENGAGEMENT_MODELS = [
  {
    code: '01',
    title: 'Product-Based Suite',
    description:
      'Proven proprietary software—Billing Software, Employee Management System, CashVoucher, and Gemtrack E-Commerce—built in-house for immediate rollout and custom workflows.',
  },
  {
    code: '02',
    title: 'Service-Based Engineering',
    description:
      'Dedicated full-stack engineering across web, mobile, cloud, UI/UX, SEO, and AI/ML with transparent sprint milestones.',
  },
  {
    code: '03',
    title: 'Custom Solutions',
    description:
      'Architected from scratch around your exact compliance rules, billing logic, hardware integrations, and multi-branch teams.',
  },
] as const;

export const IT_SERVICES: ITServiceItem[] = [
  {
    id: 'software',
    index: '01',
    title: 'Software Development',
    category: 'Core Engineering',
    description:
      'We design resilient operational software focused cleanly on measurable business outcomes—leveraging tested internal component modules to compress launch timelines without trading away architecture quality or maintainability.',
    deliverables: ['Java / Spring Boot', 'Python / FastAPI / DRF', 'Django & .NET', 'REST & GraphQL APIs'],
  },
  {
    id: 'mvp',
    index: '02',
    title: 'Prototype & MVP Development',
    category: 'Product Launch',
    description:
      'Working directly with product founders and institutional teams, we turn early concepts into clickable prototypes and lean v1 releases built on clean, production-worthy foundations that scale effortlessly as adoption grows.',
    deliverables: ['Interactive Wireframes', 'Fast V1 Build', 'User Validation Loops'],
  },
  {
    id: 'erp-crm',
    index: '03',
    title: 'ERP & CRM Development',
    category: 'Business Automation',
    description:
      'From tailoring open platforms to crafting ground-up enterprise resource and customer pipeline software, our engineers unify lead tracking, procurement, finance, and role-based approvals in one workspace.',
    deliverables: ['Custom CRM Pipelines', 'Inventory & Accounts', 'Role-Based Dashboards'],
  },
  {
    id: 'web-ecom',
    index: '04',
    title: 'Web & E-Commerce Development',
    category: 'Digital Storefronts',
    description:
      'High-speed responsive web applications and scalable e-commerce platforms engineered with React, Next.js, and TypeScript—complete with multi-gateway checkout, catalog search, and order tracking.',
    deliverables: ['React / Next.js', 'Payment Gateways', 'Conversion UX'],
  },
  {
    id: 'mobile',
    index: '05',
    title: 'Mobile Application Development',
    category: 'iOS & Android',
    description:
      'Fluid native Android applications in Kotlin and unified cross-platform iOS/Android apps in Dart, built for field teams, healthcare practitioners, and customer self-service portals.',
    deliverables: ['Kotlin Android', 'Dart Cross-Platform', 'Offline-First Sync'],
  },
  {
    id: 'design',
    index: '06',
    title: 'UI/UX & Graphic Design',
    category: 'Design Studio',
    description:
      'Structured discovery through wireframing, interactive Figma prototypes, responsive website & mobile app interface systems, plus cohesive graphic identity tailored to real end-users.',
    deliverables: ['Wireframing & Prototypes', 'Web & Mobile UI', 'Graphic Identity'],
  },
  {
    id: 'seo',
    index: '07',
    title: 'SEO & Digital Visibility',
    category: 'Organic Growth',
    description:
      'Search engineering rooted in semantic HTML, Core Web Vitals performance tuning, structured schema markup, and local/enterprise keyword architecture that compounds organic traffic reliably.',
    deliverables: ['Technical SEO', 'Schema & Speed Audits', 'Search Funnel Analytics'],
  },
  {
    id: 'aiml',
    index: '08',
    title: 'AI / ML Development',
    category: 'Applied Intelligence',
    description:
      'Practical machine learning pipelines, document extraction workflows, forecasting models, and workflow-embedded Python AI services built safely around governed business data.',
    deliverables: ['Predictive Modeling', 'Document Intelligence', 'Python ML Pipelines'],
  },
];

export const SOFTWARE_PRODUCTS: SoftwareProduct[] = [
  {
    id: 'billing',
    code: 'PRD-01',
    name: 'Billing Software',
    category: 'Finance & POS Suite',
    tagline: 'Fast, audit-ready GST invoicing, stock synchronization & ledger control.',
    summary:
      'Built for retail counters, medical distributors, and multi-branch enterprises to generate GST invoices in seconds, reconcile payments, alert low stock, and export statutory reports effortlessly.',
    modules: [
      'Instant GST & Non-GST Invoicing (Thermal + A4 PDF)',
      'Batch, Expiry & Multi-Warehouse Inventory Tracking',
      'Automated Payment Reminders & Outstanding Aging',
      'GSTR-1 / GSTR-3B Ready Financial Exports',
    ],
    metrics: [
      { label: 'Invoice Speed', value: '< 1.2s Print' },
      { label: 'Tax Compliance', value: '100% GST Ready' },
      { label: 'Deployment', value: 'Cloud / On-Prem' },
    ],
  },
  {
    id: 'cashvoucher',
    code: 'PRD-03',
    name: 'CashVoucher',
    category: 'Vouchers, Leads & DD Control',
    tagline: 'Production-proven voucher approval, lead tracking & Demand Draft status platform.',
    summary:
      'Already deployed in active business operations—developed in Java, Spring Boot, React, and PostgreSQL so every staff member and employee can submit cash vouchers while administrators verify approvals, maintain client leads, manage Demand Drafts (DD), and track live statuses across every stage.',
    modules: [
      'Employee & Staff Cash Voucher Submission Portal',
      'Admin Verification & Multi-Level Approval Workflow',
      'Lead Management & Follow-Up Lifecycle Tracker',
      'Demand Draft (DD) Register & Live Status Monitoring',
    ],
    metrics: [
      { label: 'Developed In', value: 'Java • Spring Boot • React • PostgreSQL' },
      { label: 'Core Tracking', value: 'Vouchers • Leads • DD • Status' },
      { label: 'Maturity', value: 'Live Operational Software' },
    ],
  },
  {
    id: 'gemtrack-ecom',
    code: 'PRD-04',
    name: 'Gemtrack E-Commerce',
    category: 'Digital Storefront & B2B Commerce',
    tagline: 'Full-featured institutional & direct commerce platform for catalog sales & dispatch.',
    summary:
      'Flagship Gemtrack digital commerce project built to showcase categorized product lines, capture bulk institutional orders and direct retail checkouts, sync warehouse stock, generate GST invoices, and provide real-time shipment status updates.',
    modules: [
      'Categorized Medical & Commercial Product Catalog',
      'Cart, Online Checkout & Bulk RFQ Order Engine',
      'Real-Time Stock Sync, Payment & Order Status Tracker',
      'Automated GST Invoice & Dispatch Notifications',
    ],
    metrics: [
      { label: 'Storefront', value: 'B2B + Direct Checkout' },
      { label: 'Order Engine', value: 'Quotes • Cart • Dispatch' },
      { label: 'Deployment', value: 'In-House Flagship Project' },
    ],
  },
];

export const TECH_STACK: TechStackItem[] = [
  { name: 'React', category: 'Web', short: 'RE', focus: 'Component UI Architecture', accent: '#087EA4' },
  { name: 'TypeScript', category: 'Web', short: 'TS', focus: 'Type-Safe Engineering', accent: '#2563EB' },
  { name: 'Next.js', category: 'Web', short: 'NX', focus: 'SSR, SEO & App Router', accent: '#0F172A' },
  { name: 'Node.js', category: 'Web', short: 'ND', focus: 'Event-Driven Web APIs', accent: '#15803D' },
  { name: 'Java', category: 'Software', short: 'JV', focus: 'Core Enterprise Systems', accent: '#C2410C' },
  { name: 'Spring Boot', category: 'Software', short: 'SB', focus: 'Microservices & Security', accent: '#16A34A' },
  { name: 'Python', category: 'Software', short: 'PY', focus: 'Backend, AI & ML Pipelines', accent: '#0284C7' },
  { name: 'FastAPI', category: 'Software', short: 'FA', focus: 'High-Speed Async APIs', accent: '#0D9488' },
  { name: 'DRF', category: 'Software', short: 'DRF', focus: 'Django REST Framework APIs', accent: '#047857' },
  { name: 'Django', category: 'Software', short: 'DJ', focus: 'Rapid Secure Web Frameworks', accent: '#065F46' },
  { name: '.NET', category: 'Software', short: 'DN', focus: 'Dotnet Enterprise Apps', accent: '#4338CA' },
  { name: 'Kotlin', category: 'Mobile', short: 'KT', focus: 'Modern Native Android Apps', accent: '#7C3AED' },
  { name: 'Dart', category: 'Mobile', short: 'DT', focus: 'Cross-Platform Mobile UI', accent: '#0369A1' },
  { name: 'PostgreSQL', category: 'Database', short: 'PG', focus: 'ACID Relational Storage', accent: '#1D4ED8' },
  { name: 'MySQL', category: 'Database', short: 'MY', focus: 'High-Speed OLTP Databases', accent: '#0369A1' },
  { name: 'MongoDB', category: 'Database', short: 'MG', focus: 'Distributed Document Store', accent: '#15803D' },
  { name: 'Supabase', category: 'Cloud', short: 'SB', focus: 'Managed Postgres, Auth & APIs', accent: '#10B981' },
  { name: 'Firebase', category: 'Cloud', short: 'FB', focus: 'Realtime DB, Auth & Notifications', accent: '#D97706' },
  { name: 'AWS', category: 'Cloud', short: 'AW', focus: 'Elastic Cloud Compute & S3', accent: '#B45309' },
  { name: 'Azure', category: 'Cloud', short: 'AZ', focus: 'Enterprise Microsoft Cloud', accent: '#0284C7' },
];

export interface WorkShowcaseItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  domainLabel: string;
  liveUrl: string;
  environment: 'production' | 'testing';
  environmentLabel: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  targetSection: string;
  topicValue: string;
}

export interface IndustryMenuItem {
  id: string;
  label: string;
  icon:
  | 'heart'
  | 'landmark'
  | 'shield'
  | 'briefcase'
  | 'factory'
  | 'bag'
  | 'edu'
  | 'zap'
  | 'truck'
  | 'code'
  | 'leaf'
  | 'building'
  | 'droplet'
  | 'scale';
  targetSection: string;
  topicValue: string;
}

export const WORK_SHOWCASE_ITEMS: WorkShowcaseItem[] = [
  {
    id: 'gemtrack',
    index: '01',
    title: 'Gemtrack',
    subtitle: 'Corporate Platform, GeM Verticals & IT Studio',
    category: 'Web Platform & E-Procurement',
    domainLabel: 'gemtrack.co.in',
    liveUrl: 'https://gemtrack.co.in',
    environment: 'production',
    environmentLabel: 'Live Production',
    description:
      'Flagship web architecture for Gemtrack E-Procurement Private Limited—uniting software development capabilities, 12 healthcare equipment divisions, 20 GeM institutional procurement verticals, and direct project inquiry workflows.',
    highlights: [
      'Service, capability & industry architecture across divisions',
      '20 GeM institutional procurement segments & group network',
      'Direct tender and software project inquiry routing',
    ],
    image: '/work/gemtrack-platform.png',
    imageAlt: 'Gemtrack corporate platform showing healthcare infrastructure slider and navigation',
    targetSection: '#products',
    topicValue: 'Gemtrack E-Commerce',
  },
  {
    id: 'cashvoucher',
    index: '02',
    title: 'CashVoucher',
    subtitle: 'Expense Vouchers, Leads & DD Control System',
    category: 'Enterprise Finance Workflow',
    domainLabel: 'cashvoucher.in',
    liveUrl: 'https://cashvoucher.in/',
    environment: 'production',
    environmentLabel: 'Live Production',
    description:
      'Production finance and workflow platform enabling employees and field staff to log cash vouchers while administrators verify approvals, maintain client leads, track Demand Drafts (DD), and audit statuses.',
    highlights: [
      'Employee & staff cash voucher submission portal',
      'Admin verification and multi-stage approval workflow',
      'Lead pipeline maintenance, DD register & live status tracking',
    ],
    image: '/work/cashvoucher.jpg',
    imageAlt: 'Gemtrack Cash Voucher Expense Tracker portal interface at cashvoucher.in',
    targetSection: '#products',
    topicValue: 'CashVoucher',
  },
  {
    id: 'billing-software',
    index: '03',
    title: 'Maruti Billing Pro',
    subtitle: 'GST Retail POS, Barcode Inventory & Daily Hisab',
    category: 'Billing & Counter POS',
    domainLabel: 'marutibillingpro-frontend.vercel.app',
    liveUrl: 'https://marutibillingpro-frontend.vercel.app/',
    environment: 'testing',
    environmentLabel: 'Testing Mode',
    description:
      'Keyboard-first GST billing and retail POS platform currently staged in pre-production testing mode—covering barcode checkout, repair and CCTV service tokens, warranty claims, fleet delivery tracking, and daily cash drawer closing.',
    highlights: [
      'F1-F10 keyboard-ready POS register with Cash, UPI & Udhar support',
      'Repair, CCTV service token & piece-to-piece guarantee tracking',
      'Pre-release staging active with authorized tester passcode gate',
    ],
    image: '/work/billing-software.jpg',
    imageAlt: 'Maruti Billing Pro POS register, HSN item table, and GST checkout screen',
    targetSection: '#products',
    topicValue: 'Billing Software',
  },
];

export const INDUSTRIES_NAV_LIST: IndustryMenuItem[] = [
  { id: 'healthcare', label: 'Healthcare', icon: 'heart', targetSection: '#healthcare', topicValue: 'Medical Equipments' },
  { id: 'gov', label: 'Government & GeM', icon: 'landmark', targetSection: '#clients', topicValue: 'GeM & Public Procurement' },
  { id: 'fintech', label: 'FinTech & Vouchers', icon: 'briefcase', targetSection: '#products', topicValue: 'CashVoucher' },
  { id: 'edu', label: 'Education & EdTech', icon: 'edu', targetSection: '#segments', topicValue: 'Education Products' },
  { id: 'manufacturing', label: 'Manufacturing & Export', icon: 'factory', targetSection: '#portfolio', topicValue: 'Hospital Furniture' },
  { id: 'ecommerce', label: 'E-Commerce', icon: 'bag', targetSection: '#products', topicValue: 'Gemtrack E-Commerce' },
  { id: 'defence', label: 'Defence & Railways', icon: 'shield', targetSection: '#clients', topicValue: 'Defence & Institutional Supply' },
  { id: 'construction', label: 'Turnkey Infrastructure', icon: 'building', targetSection: '#segments', topicValue: 'Turnkey Project' },
  { id: 'agri', label: 'Agriculture & Vet', icon: 'leaf', targetSection: '#segments', topicValue: 'Agriculture Equipments' },
  { id: 'energy', label: 'Energy & Power Backup', icon: 'zap', targetSection: '#segments', topicValue: 'Power Backup and Control' },
  { id: 'water', label: 'Water & Treatment', icon: 'droplet', targetSection: '#segments', topicValue: 'Water Treatment' },
  { id: 'it', label: 'IT & Cyber Services', icon: 'code', targetSection: '#digital-studio', topicValue: 'Software Development' },
  { id: 'labs', label: 'Diagnostics & Labs', icon: 'heart', targetSection: '#healthcare', topicValue: 'Laboratory' },
  { id: 'safety', label: 'Fire & Life Safety', icon: 'shield', targetSection: '#segments', topicValue: 'Fire Protection Equipment' },
];

export const STUDIO_CHARTER = [
  {
    index: '01',
    title: 'Our Mission',
    statement: 'To help businesses grow through smart, reliable, and human-centered digital solutions.',
  },
  {
    index: '02',
    title: 'Our Vision',
    statement: 'To become a trusted global technology partner known for innovation, quality, and long-term impact.',
  },
  {
    index: '03',
    title: 'Our Values',
    statement: 'We value trust, transparency, creativity, continuous learning, and meaningful relationships.',
  },
] as const;

export const NAV_LINKS = [
  { label: 'About', href: '#portfolio' },
  { label: 'Services', href: '#digital-studio', menu: 'services' as const },
  { label: 'Work', href: '#products', menu: 'work' as const },
  { label: 'Industries', href: '#clients', menu: 'industries' as const },
  { label: 'Tech Stack', href: '#technologies' },
  { label: 'Contact', href: '#contact', isContactPill: true },
] as const;
