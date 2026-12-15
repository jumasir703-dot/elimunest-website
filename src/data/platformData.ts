export type PlanTierId = 'basic' | 'standard' | 'premium';

export interface CoreModule {
  id: 'admission' | 'timetable' | 'attendance' | 'exams' | 'finance';
  name: string;
  tagline: string;
  description: string;
  capabilities: string[];
}

export interface PricingTier {
  id: PlanTierId;
  name: string;
  targetAudience: string;
  priceSh: number;
  billingCycle: string;
  learnerRange: string;
  minLearners: number;
  maxLearners: number | null;
  summary: string;
  highlights: string[];
  addOnNote: string;
  volumeDiscountNote?: string;
  featured?: boolean;
}

export interface ComparisonRow {
  capability: string;
  basic: string;
  standard: string;
  premium: string;
}

export interface SchoolProfile {
  id: string;
  slug: string;
  institutionName: string;
  planId: PlanTierId;
  planLabel: string;
  annualPriceSh: number;
  activeLearners: number;
  learnerCapLabel: string;
  databaseEnvironment: string;
  primaryAdminEmail: string;
}

export interface TestimonialItem {
  id: string;
  fullName: string;
  role: string;
  institution: string;
  learnerCountLabel: string;
  tierUsed: string;
  outcomeMetric: string;
  quote: string;
  imageUrl: string;
  initials: string;
}

export interface FaqItem {
  id: string;
  category:
    | 'Pricing & Annual Billing'
    | 'Modules & Add-ons'
    | 'System Reliability'
    | 'Onboarding & Data';
  question: string;
  answer: string;
}

export interface CampusSlide {
  id: string;
  shortLabel: string;
  roleTitle: string;
  caption: string;
  imageUrl: string;
  alt: string;
}

export const CORE_MODULES: CoreModule[] = [
  {
    id: 'admission',
    name: 'Admission',
    tagline: 'Digital learner onboarding & records',
    description:
      'Capture learner biodata, parent contacts, transfer certificates, stream allocation, and searchable student registers from one central profile.',
    capabilities: [
      'Digital admission forms & unique admission numbers',
      'Stream, class & boarding house placement',
      'Parent & guardian record directory',
    ],
  },
  {
    id: 'timetable',
    name: 'Timetable',
    tagline: 'Conflict-free class & teacher scheduling',
    description:
      'Generate balanced master, class, and teacher timetables across streams, labs, and double lessons without scheduling clashes.',
    capabilities: [
      'Automated clash detection for teachers & rooms',
      'Subject allocation & workload balancing',
      'Printable term & stream timetable views',
    ],
  },
  {
    id: 'attendance',
    name: 'Attendance',
    tagline: 'Daily roll-call & absenteeism tracking',
    description:
      'Take morning, afternoon, or lesson attendance on phone or laptop with instant roll-call summaries for class teachers and principals.',
    capabilities: [
      'Fast daily & lesson-level roll call',
      'Term attendance trends per learner & stream',
      'Absence logs & boarding check-in tracking',
    ],
  },
  {
    id: 'exams',
    name: 'Exams & Grades',
    tagline: 'Academic analytics & report forms',
    description:
      'Enter marks from mobile or desktop, apply CBC or KCSE grading scales, analyze subject performance trends, and print polished report forms.',
    capabilities: [
      'Mobile mark entry for subject teachers',
      'CBC & KCSE grading scales, ranks & value-added trends',
      'Automated individual & stream report cards',
    ],
  },
  {
    id: 'finance',
    name: 'Finance & Accounting',
    tagline: 'Fee registers, ledgers & school bookkeeping',
    description:
      'Streamline fee invoicing, M-Pesa & bank receipting, expense vouchers, LPOs/LSOs, cashbooks, and trial balances for your bursar.',
    capabilities: [
      'Automated fee statements, registers & receipting',
      'M-Pesa Paybill & bank statement reconciliation',
      'Payment vouchers, LPOs, LSOs, cashbooks & trial balances',
    ],
  },
];

export const COMMUNICATION_ADDON = {
  name: 'Communication Module',
  badge: 'Optional Add-on · Priced Separately',
  headline: 'Bulk SMS & Parent Alerts priced separately from your annual plan.',
  description:
    'Add direct school-to-parent communication to any Basic, Standard, or Premium plan. Send instant fee balance reminders, exam score releases, attendance alerts, and term circulars directly to guardians.',
  features: [
    'Bulk SMS broadcasts by class, stream, or fee balance status',
    'Automated M-Pesa payment confirmation & balance SMS alerts',
    'Instant exam performance summaries sent to parents',
    'Flexible messaging bundles priced separately based on school volume',
  ],
};

export const CAMPUS_SLIDES: CampusSlide[] = [
  {
    id: 'teachers',
    shortLabel: 'Slide 1',
    roleTitle: '',
    caption: '',
    imageUrl: '/src/assets/images/kenyan_teacher_phone_exams_1795006699285.jpg',
    alt: 'Kenyan male school teacher holding his smartphone to enter Form 3A exam scores beside marked papers',
  },
  {
    id: 'bursar',
    shortLabel: 'Slide 2',
    roleTitle: '',
    caption: '',
    imageUrl: '/src/assets/images/kenyan_bursar_laptop_office_1795006700808.jpg',
    alt: 'Kenyan male school bursar working on a silver laptop displaying the fee management ledger',
  },
  {
    id: 'principal',
    shortLabel: 'Slide 3',
    roleTitle: '',
    caption: '',
    imageUrl: '/src/assets/images/kenyan_principal_laptop_office_1795006700349.jpg',
    alt: 'Kenyan school principal reviewing learner progress and attendance analytics on his laptop',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    targetAudience: 'For primary, junior & day schools',
    priceSh: 45000,
    billingCycle: 'per year',
    learnerRange: '0–450 learners',
    minLearners: 0,
    maxLearners: 450,
    summary:
      'Complete annual school license for up to 450 learners with all five academic and finance modules included.',
    highlights: [
      '0–450 active learners',
      'Admission & learner records module',
      'Timetable & Attendance modules',
      'Exams & Grades analytics + report forms',
      'Finance & Accounting (fees, ledgers & vouchers)',
    ],
    addOnNote: 'Communication module available as a separate add-on',
  },
  {
    id: 'standard',
    name: 'Standard',
    targetAudience: 'For growing academies & boarding schools',
    priceSh: 60000,
    billingCycle: 'per year',
    learnerRange: '451–700 learners',
    minLearners: 451,
    maxLearners: 700,
    summary:
      'Expanded annual capacity for 451–700 learners with full access to all five core modules and multi-stream controls.',
    highlights: [
      '451–700 active learners',
      'Admission & learner records module',
      'Timetable & Attendance modules',
      'Exams & Grades analytics + report forms',
      'Finance & Accounting (M-Pesa, cashbooks & LPOs)',
    ],
    addOnNote: 'Communication module available as a separate add-on',
    featured: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    targetAudience: 'For large schools & multi-campus institutions',
    priceSh: 75000,
    billingCycle: 'per year',
    learnerRange: '701+ learners',
    minLearners: 701,
    maxLearners: null,
    summary:
      'Full institutional capacity for 701 learners and above with all five core modules, enterprise SSO, and dedicated onboarding.',
    highlights: [
      '701+ active learners (uncapped profiles)',
      'Admission, Timetable & Attendance across wings',
      'Exams & Grades analytics + custom transcripts',
      'Finance & Accounting + consolidated trial balances',
      'Enterprise SSO (Google Workspace / SAML) & 2FA',
    ],
    addOnNote: 'Communication module available as a separate add-on',
    volumeDiscountNote: 'Custom volume discounts available upon request',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: 'Active learner capacity',
    basic: '0–450 learners',
    standard: '451–700 learners',
    premium: '701+ learners (uncapped)',
  },
  {
    capability: 'Annual license fee',
    basic: 'SH 45,000 / year',
    standard: 'SH 60,000 / year',
    premium: 'SH 75,000 / year (volume discounts)',
  },
  {
    capability: 'Admission module',
    basic: 'Included',
    standard: 'Included',
    premium: 'Included (multi-campus)',
  },
  {
    capability: 'Timetable module',
    basic: 'Included',
    standard: 'Included',
    premium: 'Included',
  },
  {
    capability: 'Attendance module',
    basic: 'Included',
    standard: 'Included',
    premium: 'Included',
  },
  {
    capability: 'Exams & Grades module',
    basic: 'Included (CBC & KCSE analytics)',
    standard: 'Included (CBC & KCSE analytics)',
    premium: 'Included (cross-campus analytics)',
  },
  {
    capability: 'Finance & Accounting module',
    basic: 'Included (fees, receipts & ledgers)',
    standard: 'Included (M-Pesa, vouchers & LPOs)',
    premium: 'Included (consolidated trial balance)',
  },
  {
    capability: 'Communication module (SMS & alerts)',
    basic: 'Add-on (priced separately)',
    standard: 'Add-on (priced separately)',
    premium: 'Add-on (priced separately)',
  },
];

export const SCHOOL_PROFILES: SchoolProfile[] = [
  {
    id: 'st-jude',
    slug: 'st-jude.elimunest.com',
    institutionName: 'St. Jude Preparatory Academy',
    planId: 'basic',
    planLabel: 'Basic · SH 45,000 / year',
    annualPriceSh: 45000,
    activeLearners: 410,
    learnerCapLabel: '410 / 450 learners',
    databaseEnvironment: 'school_stjude_prod',
    primaryAdminEmail: 'principal@stjudeacademy.ac.ke',
  },
  {
    id: 'nairobi-highlands',
    slug: 'highlands.elimunest.com',
    institutionName: 'Nairobi Highlands School',
    planId: 'standard',
    planLabel: 'Standard · SH 60,000 / year',
    annualPriceSh: 60000,
    activeLearners: 640,
    learnerCapLabel: '640 / 700 learners',
    databaseEnvironment: 'school_nhighlands_prod',
    primaryAdminEmail: 'bursar@highlandsschool.ac.ke',
  },
  {
    id: 'rift-valley-group',
    slug: 'riftvalley.elimunest.com',
    institutionName: 'Rift Valley Group of Schools',
    planId: 'premium',
    planLabel: 'Premium · SH 75,000 / year',
    annualPriceSh: 75000,
    activeLearners: 1460,
    learnerCapLabel: '1,460 learners (701+ tier)',
    databaseEnvironment: 'school_rvgroup_prod',
    primaryAdminEmail: 'director@riftvalleyschools.ac.ke',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    fullName: 'Dr. Josephat Ndirangu',
    role: 'Principal',
    institution: 'St. Jude Preparatory Academy',
    learnerCountLabel: '410 Learners',
    tierUsed: 'Basic Plan · SH 45,000 / year',
    outcomeMetric: 'Fee reconciliation & exam analysis unified under one annual license',
    quote:
      'Before moving to ElimuNest, our bursar reconciled bank slips in spreadsheets while teachers struggled with manual report forms. On the SH 45,000 Basic annual plan, admissions, timetables, attendance, exams, and finance all run together smoothly.',
    imageUrl: '/src/assets/images/testimonial_principal_male_1794923515807.jpg',
    initials: 'JN',
  },
  {
    id: 't2',
    fullName: 'Beatrice Wambua',
    role: 'Director of Finance',
    institution: 'Nairobi Highlands School',
    learnerCountLabel: '640 Learners',
    tierUsed: 'Standard Plan · SH 60,000 / year',
    outcomeMetric: '+19% on-time fee collection with Finance & Accounting + SMS add-on',
    quote:
      'Once our enrollment passed 450 learners, the Standard annual plan gave us instant M-Pesa fee receipting, payment vouchers, and clean cashbooks. Adding the separate Communication module let us send automated balance reminders straight to parents.',
    imageUrl: '/src/assets/images/testimonial_bursar_female_1794923516039.jpg',
    initials: 'BW',
  },
  {
    id: 't3',
    fullName: 'Samuel Kiprono',
    role: 'Group Operations Director',
    institution: 'Rift Valley Group of Schools',
    learnerCountLabel: '1,460 Learners · 3 Campuses',
    tierUsed: 'Premium Plan · SH 75,000 / year (Volume Agreement)',
    outcomeMetric: '3 campuses unified across exams, timetables, and trial balances in 6 days',
    quote:
      'Our principals review live attendance and exam performance trends every morning while finance tracks consolidated trial balances across all three campuses. At SH 75,000 per year with volume support for multiple campuses, the value is unmatched.',
    imageUrl: '/src/assets/images/testimonial_director_african_1794926017391.jpg',
    initials: 'SK',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Pricing & Annual Billing',
    question: 'How does ElimuNest annual pricing work, and what learner bands apply?',
    answer:
      'ElimuNest is licensed once per year based on active enrolled learners: Basic is SH 45,000 per year for 0–450 learners, Standard is SH 60,000 per year for 451–700 learners, and Premium is SH 75,000 per year for 701 learners and above. Custom volume discounts are available upon request for multi-campus school groups.',
  },
  {
    id: 'faq-2',
    category: 'Modules & Add-ons',
    question: 'Which modules are included in Basic, Standard, and Premium plans?',
    answer:
      'Every plan—Basic, Standard, and Premium—includes full access to all five core school modules: Admission, Timetable, Attendance, Exams & Grades, and Finance & Accounting. You never have to upgrade tiers just to unlock accounting, timetabling, or exam analytics.',
  },
  {
    id: 'faq-3',
    category: 'Modules & Add-ons',
    question: 'Why is the Communication module priced separately as an add-on?',
    answer:
      'Because schools send vastly different volumes of SMS messages each term, keeping Communication (Bulk SMS reminders, fee alerts, and exam broadcasts) as a separate add-on ensures smaller schools never overpay for unused SMS credits. You can enable or top up Communication anytime on any tier.',
  },
  {
    id: 'faq-4',
    category: 'Pricing & Annual Billing',
    question: 'What happens if our learner count crosses 450 or 700 mid-year?',
    answer:
      'Your school never loses access mid-year. If active enrollment grows past 450 or 700 learners during the academic year, your teachers and bursar keep full access across all modules and simply renew on the matching tier at your next annual cycle.',
  },
  {
    id: 'faq-5',
    category: 'System Reliability',
    question: 'How reliable is ElimuNest during peak opening days and exam release periods?',
    answer:
      'ElimuNest maintains 99.98% uptime with automated daily off-site backups and low-bandwidth optimization. Whether teachers are entering end-of-term marks on mobile or your bursar is reconciling hundreds of M-Pesa fee payments, the system stays fast and dependable.',
  },
  {
    id: 'faq-6',
    category: 'System Reliability',
    question: 'How does ElimuNest protect school records and support Two-Factor Authentication?',
    answer:
      'Every school operates in a dedicated database environment encrypted in transit and at rest, with granular permissions across principals, bursars, registrars, and teachers. Mandatory 2FA is supported across all tiers, with Google Workspace and SAML SSO included on Premium.',
  },
  {
    id: 'faq-7',
    category: 'Onboarding & Data',
    question: 'How long does it take to migrate learner lists, timetables, and fee balances?',
    answer:
      'Schools on Basic or Standard typically migrate learner registers and opening fee balances within 24 to 48 hours using our structured spreadsheet importer. Large 701+ learner schools on Premium receive hands-on migration engineering and go live within 5 to 7 business days.',
  },
  {
    id: 'faq-8',
    category: 'Onboarding & Data',
    question: 'Does Finance & Accounting support M-Pesa Paybill, vouchers, and trial balances?',
    answer:
      'Yes. The Finance & Accounting module handles automated M-Pesa and bank receipting, fee registers, expense tracking, payment vouchers, LPOs and LSOs, cashbooks, and trial balances out of the box on all three plans.',
  },
];
