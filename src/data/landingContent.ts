import type { EnquiryCategory } from '../lib/enquiryValidation';

const base = typeof import.meta !== 'undefined' ? (import.meta.env?.BASE_URL ?? '/') : '/';
const img = (path: string) => `${base.replace(/\/$/, '')}${path}`;

export const ASSETS = {
  heroMobility: img('/images/evidenow-hero-bus-tracking.webp'),
  aboutEcosystem: img('/images/evidenow-kerala-mobility-ecosystem.webp'),
  schoolProduct: img('/images/evidenow-school-bus-tracking.webp'),
  transitProduct: img('/images/kerala-private-bus-tracking.webp'),
  ctaMobility: img('/images/evidenow-connected-fleet-cta.webp'),
} as const;

export const CONTACT_INFO = {
  email: 'hello@evidenow.in',
  phoneDisplay: '+91 484 402 8900',
  phoneHref: 'tel:+914844028900',
  whatsappDisplay: '+91 98470 28900',
  whatsappHref: 'https://wa.me/919847028900',
  location: 'Kochi, Kerala, India',
} as const;

export const SCHOOL_PARENT_FEATURES = [
  {
    title: 'Live tracking',
    description: 'See where your school bus is along its active morning or afternoon route.',
  },
  {
    title: 'Arrival estimates',
    description: 'Know approximately when to step out so your child is ready on time.',
  },
  {
    title: 'WhatsApp updates',
    description: 'Receive journey start, approaching stop, and service alerts on WhatsApp.',
  },
  {
    title: 'Tracking links',
    description: 'Open the live bus location in your mobile browser without installing another app.',
  },
  {
    title: 'Journey status',
    description: 'Know clearly whether the morning or evening bus trip has started or ended.',
  },
  {
    title: 'Service notifications',
    description: 'Stay informed promptly about route updates, substitute buses, or timing changes.',
  },
] as const;

export const SCHOOL_MANAGEMENT_FEATURES = [
  {
    title: 'Fleet monitoring',
    description: 'Monitor all registered school buses from one central view.',
  },
  {
    title: 'Live bus locations',
    description: 'View ongoing school bus journeys on a unified map.',
  },
  {
    title: 'Route management',
    description: 'Organize bus routes, pickup points, and drop-off stops.',
  },
  {
    title: 'Schedule management',
    description: 'Coordinate morning, afternoon, and special trip schedules.',
  },
  {
    title: 'Student management',
    description: 'Assign students to their respective buses and stops.',
  },
  {
    title: 'Driver management',
    description: 'Manage driver profiles and daily vehicle assignments.',
  },
  {
    title: 'Journey history',
    description: 'Review completed transportation trips and timing logs.',
  },
  {
    title: 'Parent communication',
    description: 'Share important transportation notices without manual phone trees.',
  },
  {
    title: 'Centralized dashboard',
    description: 'Coordinate transport coordinators, drivers, and parents in one place.',
  },
] as const;

export const ILLUSTRATIVE_SCHOOL_FLEET = [
  { busCode: 'KL-07-S12', route: 'Route 04 · Kakkanad – Edappally', status: 'Active', eta: '5 min', students: '38' },
  { busCode: 'KL-07-S08', route: 'Route 02 · Aluva – Kalamassery', status: 'Active', eta: '9 min', students: '42' },
  { busCode: 'KL-07-S19', route: 'Route 07 · Tripunithura – Vyttila', status: 'Scheduled', eta: '15:30', students: '34' },
] as const;

export const ILLUSTRATIVE_TRANSIT_CORRIDORS = [
  {
    id: 'ernakulam-kakkanad',
    corridor: 'Ernakulam South – Kakkanad',
    busName: 'Kochi Metro Feeder / City Stage',
    nextStop: 'Palarivattom Bypass',
    eta: '4 min',
    stops: ['Ernakulam South', 'MG Road', 'Kaloor', 'Palarivattom', 'Infopark Kakkanad'],
  },
  {
    id: 'kozhikode-balussery',
    corridor: 'Kozhikode – Balussery',
    busName: 'Malabar Stage Carriage',
    nextStop: 'Eranhipalam Junction',
    eta: '7 min',
    stops: ['Kozhikode Moffussil', 'Eranhipalam', 'Karaparamba', 'Nanminda', 'Balussery'],
  },
  {
    id: 'thrissur-guruvayur',
    corridor: 'Thrissur – Guruvayur',
    busName: 'Central Kerala Express',
    nextStop: 'Punkunnam Stop',
    eta: '6 min',
    stops: ['Thrissur Sakthan', 'Punkunnam', 'Amala Nagar', 'Choondal', 'Guruvayur'],
  },
] as const;

export const TRANSIT_PASSENGER_FEATURES = [
  {
    title: 'Find your route',
    description: 'Search for participating buses travelling towards your destination.',
  },
  {
    title: 'Know your stops',
    description: 'Explore bus routes and their scheduled stops along the corridor.',
  },
  {
    title: 'Plan your journey',
    description: 'View timetables and available arrival estimates before walking to the stop.',
  },
  {
    title: 'Stay informed',
    description: 'Receive route, timing, and active journey updates in English or Malayalam.',
  },
] as const;

export const TRANSIT_OPERATOR_FEATURES = [
  {
    title: 'Manage your fleet',
    description: 'Keep all registered buses and vehicle details organized.',
  },
  {
    title: 'Track your buses',
    description: 'View live bus locations across every active daily trip.',
  },
  {
    title: 'Organize routes',
    description: 'Define operating corridors, intermediate stops, and stages.',
  },
  {
    title: 'Manage schedules',
    description: 'Maintain daily departure times and trip timetables.',
  },
  {
    title: 'Manage drivers',
    description: 'Assign drivers cleanly to vehicles and daily shifts.',
  },
  {
    title: 'Review journeys',
    description: 'Monitor completed trips and maintain operational visibility.',
  },
  {
    title: 'Passenger visibility',
    description: 'Make participating buses discoverable to commuters along the route.',
  },
  {
    title: 'Service information',
    description: 'Communicate schedule adjustments and route updates clearly.',
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Connect',
    description: 'Schools and bus operators register their buses, routes, and daily schedules on EvideNow.',
  },
  {
    step: '02',
    title: 'Start',
    description: 'Drivers begin and complete their daily journeys directly through the EvideNow driver app.',
  },
  {
    step: '03',
    title: 'Track',
    description: 'Parents and everyday passengers follow available bus locations and trip updates from their phones.',
  },
] as const;

export interface PlatformPerspective {
  id: 'passengers' | 'parents' | 'drivers' | 'management';
  label: string;
  interfaceType: string;
  headline: string;
  description: string;
  highlights: string[];
}

export const PLATFORM_PERSPECTIVES: PlatformPerspective[] = [
  {
    id: 'passengers',
    label: 'Passengers',
    interfaceType: 'Flutter mobile application',
    headline: 'Your everyday travel companion.',
    description:
      'Discover participating buses, explore routes and stops, check timetables, and follow active bus journeys from your phone.',
    highlights: ['Route search by destination', 'Live bus location view', 'English & Malayalam interface'],
  },
  {
    id: 'parents',
    label: 'Parents',
    interfaceType: 'Mobile-friendly tracking experience',
    headline: 'Peace of mind every school morning.',
    description:
      'Open your bus tracking link straight in a mobile browser and receive WhatsApp journey updates without downloading another app.',
    highlights: ['No extra app download required', 'WhatsApp journey alerts', 'Arrival estimates at your stop'],
  },
  {
    id: 'drivers',
    label: 'Drivers',
    interfaceType: 'Flutter driver application',
    headline: 'Built for the road, zero distraction.',
    description:
      'Drivers start and end scheduled trips in one tap, follow assigned routes clearly, and keep parents or passengers updated automatically.',
    highlights: ['One-tap journey start & end', 'Clear assigned stop list', 'Minimal high-contrast controls'],
  },
  {
    id: 'management',
    label: 'Management',
    interfaceType: 'Responsive web dashboard',
    headline: 'Complete visibility across your fleet.',
    description:
      'School transport teams and private bus operators monitor active buses, organize routes and drivers, and review completed journeys in one dashboard.',
    highlights: ['Unified live fleet map', 'Route, stop & schedule setup', 'Driver & vehicle assignments'],
  },
];

export const WHY_EVIDENOW_POINTS = [
  {
    title: 'Real-time visibility',
    description: 'Know where participating buses are along active routes without repeated phone calls.',
  },
  {
    title: 'Save valuable time',
    description: 'Make morning school pickups and everyday public commutes more predictable.',
  },
  {
    title: 'Easy to use',
    description: 'Designed with clear typography and everyday workflows for parents, commuters, and drivers.',
  },
  {
    title: 'One connected platform',
    description: 'Unite school transport coordination and private bus operations in a single cohesive system.',
  },
  {
    title: 'Locally focused',
    description: 'Built around Kerala’s school routes, stage-carriage corridors, and bilingual English and Malayalam access.',
  },
  {
    title: 'Privacy-conscious',
    description: 'Structured handling of school, parent, and fleet transportation data with clear access boundaries.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'What is EvideNow?',
    answer:
      'EvideNow is a unified transportation platform with two dedicated solutions: EvideNow School for school bus tracking and transport management, and EvideNow Transit for live private bus tracking and fleet operations.',
  },
  {
    question: 'Can parents track their school bus?',
    answer:
      'Yes. When a school uses EvideNow School, parents can follow their child’s assigned bus location during active morning and afternoon journeys, view estimated arrival times, and receive trip status updates.',
  },
  {
    question: 'Do parents need to install an application?',
    answer:
      'No extra app installation is required for parents. Parents can open their tracking link directly in their mobile web browser and receive journey updates directly on WhatsApp.',
  },
  {
    question: 'Can private bus operators join EvideNow?',
    answer:
      'Yes. Private stage-carriage bus operators can onboard their vehicles, routes, schedules, and drivers onto EvideNow Transit to manage daily trips and make participating buses discoverable to passengers.',
  },
  {
    question: 'Can schools manage multiple buses?',
    answer:
      'Yes. EvideNow School provides a centralized web dashboard where school transport coordinators can monitor their entire fleet, organize multiple routes, assign drivers and students, and review journey history.',
  },
  {
    question: 'Is EvideNow available in Malayalam?',
    answer:
      'Yes. EvideNow is designed for everyday commuters and families in Kerala, supporting both English and Malayalam so essential bus and journey updates remain easy to understand.',
  },
  {
    question: 'How can my school or bus service get started?',
    answer:
      'Use the enquiry form on this page to select School Transportation or Private Bus Transportation, share your fleet details, and our team in Kerala will schedule a walkthrough and onboarding plan.',
  },
] as const;

export type LegalDocKey = 'privacy' | 'terms' | 'data-protection';

export interface LegalDocument {
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_DOCUMENTS: Record<LegalDocKey, LegalDocument> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'April 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you submit a demo or onboarding enquiry on EvideNow, we collect the contact details you provide—such as your name, organization name, phone number, optional email address, fleet size, and district—solely to respond to your transportation request.',
      },
      {
        heading: 'How Information Is Used',
        body: 'Enquiry information is used by Codeless Technologies to schedule product walkthroughs, assess school or bus operator onboarding needs, and provide customer support. We do not sell or rent contact information to third parties.',
      },
      {
        heading: 'Operational Platform Data',
        body: 'For active EvideNow School and EvideNow Transit deployments, route, schedule, and vehicle location data are processed strictly to deliver live tracking and journey notifications to authorized parents, passengers, and transport coordinators.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'April 2026',
    sections: [
      {
        heading: 'Platform Scope',
        body: 'EvideNow provides transportation visibility, fleet scheduling, and journey notification software for participating educational institutions and private bus operators.',
      },
      {
        heading: 'Illustrative Previews',
        body: 'Sample arrival times, route previews, and fleet figures shown on this website are illustrative product demonstrations. Actual live tracking availability depends on participating school or operator activation and active driver trips.',
      },
      {
        heading: 'Acceptable Use',
        body: 'Authorized school staff, drivers, and bus operators are responsible for maintaining accurate route assignments, timetable records, and lawful use of tracking links.',
      },
    ],
  },
  'data-protection': {
    title: 'Data Protection & Safety',
    updated: 'April 2026',
    sections: [
      {
        heading: 'Role-Scoped Access',
        body: 'EvideNow separates parent tracking links, driver trip controls, public commuter visibility, and management dashboards so users only access journeys relevant to their role.',
      },
      {
        heading: 'School Transportation Safeguards',
        body: 'Parent tracking links are scoped to assigned school routes and active journey windows rather than exposed publicly, protecting student commute routines.',
      },
      {
        heading: 'Contact for Data Requests',
        body: 'For questions about enquiry records or organizational data handling, write to hello@evidenow.in or submit a Customer Support enquiry on this page.',
      },
    ],
  },
};

export interface SelectEnquiryAction {
  (category: EnquiryCategory): void;
}
