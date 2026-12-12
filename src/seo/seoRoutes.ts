import { getPublishedBlogPostBySlug, getPublishedBlogPosts, type BlogPost } from './blogPosts';

export type SeoPageId =
  | 'home'
  | 'school-bus-tracking'
  | 'school-transport-management'
  | 'school-bus-tracking-for-parents'
  | 'private-bus-tracking'
  | 'bus-fleet-management'
  | 'passengers'
  | 'about'
  | 'contact'
  | 'blog'
  | 'blog-post'
  | 'location-kochi'
  | 'location-thrissur'
  | 'location-kozhikode'
  | 'privacy'
  | 'terms'
  | 'ml-home'
  | 'ml-school-bus-tracking'
  | 'ml-private-bus-tracking';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface HreflangPair {
  enPath: string;
  mlPath: string;
}

export interface SeoRouteMeta {
  id: SeoPageId;
  path: string;
  lang: 'en-IN' | 'ml-IN';
  title: string;
  description: string;
  h1: string;
  ogImage: string;
  ogType: 'website' | 'article';
  lastmod: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
  hreflangPair?: HreflangPair;
  breadcrumbs: BreadcrumbItem[];
  summaryParagraphs: string[];
  internalLinks: { label: string; href: string }[];
  blogPost?: BlogPost;
}

export const STATIC_SEO_ROUTES: SeoRouteMeta[] = [
  {
    id: 'home',
    path: '/',
    lang: 'en-IN',
    title: 'EvideNow – Live Bus Tracking in Kerala',
    description:
      'Track school buses and private buses across participating routes in Kerala. Discover smarter transportation for parents, passengers, schools and bus operators.',
    h1: 'Your bus. Your time.',
    ogImage: '/og/evidenow-og-default.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '1.0',
    hreflangPair: { enPath: '/', mlPath: '/ml' },
    breadcrumbs: [{ name: 'Home', path: '/' }],
    summaryParagraphs: [
      'EvideNow connects school transportation and private bus services through a simple live bus tracking and transportation management platform built for Kerala.',
      'EvideNow School helps parents stay updated via WhatsApp and mobile browser links while school teams manage fleets and routes.',
      'EvideNow Transit helps daily commuters find participating private buses and lets bus operators organize vehicles, schedules, and drivers.',
    ],
    internalLinks: [
      { label: 'School Bus Tracking System Kerala', href: '/school-bus-tracking' },
      { label: 'School Transport Management', href: '/school-transport-management' },
      { label: 'School Bus Tracking for Parents', href: '/school-bus-tracking-for-parents' },
      { label: 'Kerala Private Bus Tracking', href: '/private-bus-tracking' },
      { label: 'Private Bus Fleet Management', href: '/bus-fleet-management' },
      { label: 'For Everyday Passengers', href: '/passengers' },
      { label: 'Malayalam (മലയാളം)', href: '/ml' },
      { label: 'Mobility Blog', href: '/blog' },
      { label: 'About EvideNow', href: '/about' },
      { label: 'Contact & Book a Demo', href: '/contact' },
    ],
  },
  {
    id: 'school-bus-tracking',
    path: '/school-bus-tracking',
    lang: 'en-IN',
    title: 'School Bus Tracking System in Kerala | EvideNow',
    description:
      'Live school bus tracking, parent journey updates and simplified school transportation management. Discover EvideNow School and request a demonstration.',
    h1: 'Smarter School Bus Tracking for Kerala Schools',
    ogImage: '/og/evidenow-og-school.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '0.9',
    hreflangPair: { enPath: '/school-bus-tracking', mlPath: '/ml/school-bus-tracking' },
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'School Bus Tracking', path: '/school-bus-tracking' },
    ],
    summaryParagraphs: [
      'EvideNow School equips educational institutions across Kerala with live bus tracking, morning and afternoon trip alerts for parents, and centralized school fleet administration.',
      'Parents follow assigned school buses via secure mobile browser tracking links and WhatsApp notifications without installing another app.',
    ],
    internalLinks: [
      { label: 'School Transport Management Software', href: '/school-transport-management' },
      { label: 'For Parents Without App Downloads', href: '/school-bus-tracking-for-parents' },
      { label: 'മലയാളം പേജ് കാണുക', href: '/ml/school-bus-tracking' },
      { label: 'Request School Demo', href: '/contact' },
    ],
  },
  {
    id: 'school-transport-management',
    path: '/school-transport-management',
    lang: 'en-IN',
    title: 'School Transport Management Software Kerala | EvideNow',
    description:
      'Centralized school fleet management software for principals and transport managers: live bus map, routes, driver assignments, student stops, and trip logs.',
    h1: 'School Transport Management Software Built for Daily Operations',
    ogImage: '/og/evidenow-og-school.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'School Bus Tracking', path: '/school-bus-tracking' },
      { name: 'Transport Management', path: '/school-transport-management' },
    ],
    summaryParagraphs: [
      'Coordinate vehicles, pickup stops, morning and afternoon schedules, driver assignments, and student stop allocations from one web dashboard.',
      'Designed for Kerala school transport teams to reduce phone call volume and improve fleet accountability.',
    ],
    internalLinks: [
      { label: 'EvideNow School Overview', href: '/school-bus-tracking' },
      { label: 'Parent Tracking Experience', href: '/school-bus-tracking-for-parents' },
      { label: 'Choosing School Transport Software', href: '/blog/choose-school-transport-management-software-kerala' },
      { label: 'Book a Management Walkthrough', href: '/contact' },
    ],
  },
  {
    id: 'school-bus-tracking-for-parents',
    path: '/school-bus-tracking-for-parents',
    lang: 'en-IN',
    title: 'School Bus Tracking for Parents Without Extra Apps | EvideNow',
    description:
      'Track your child’s school bus from a mobile browser link and receive WhatsApp morning and evening trip alerts in English and Malayalam.',
    h1: 'School Bus Tracking for Parents Without the Extra App',
    ogImage: '/og/evidenow-og-school.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'School Bus Tracking', path: '/school-bus-tracking' },
      { name: 'For Parents', path: '/school-bus-tracking-for-parents' },
    ],
    summaryParagraphs: [
      'Parents open a scoped tracking link right in their mobile browser and receive WhatsApp journey start and approaching-stop updates.',
      'Available in both English and Malayalam with privacy-conscious route access scoped to assigned school trips.',
    ],
    internalLinks: [
      { label: 'For Schools & Administrators', href: '/school-bus-tracking' },
      { label: 'How School Tracking Works for Parents', href: '/blog/how-school-bus-tracking-works-for-parents' },
      { label: 'Recommend EvideNow to Your School', href: '/contact' },
    ],
  },
  {
    id: 'private-bus-tracking',
    path: '/private-bus-tracking',
    lang: 'en-IN',
    title: 'Kerala Private Bus Tracking App | EvideNow Transit',
    description:
      'Discover participating private buses, explore routes and follow live bus locations. Smarter everyday transportation for Kerala’s passengers and bus operators.',
    h1: 'Live Private Bus Tracking in Kerala',
    ogImage: '/og/evidenow-og-transit.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '0.9',
    hreflangPair: { enPath: '/private-bus-tracking', mlPath: '/ml/private-bus-tracking' },
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Private Bus Tracking', path: '/private-bus-tracking' },
    ],
    summaryParagraphs: [
      'EvideNow Transit helps Kerala commuters find participating private buses, check scheduled stops, and follow live trip progress without guesswork.',
      'Stage-carriage bus owners onboard their fleet, routes, timetables, and drivers so live tracking stays accurate across active trips.',
    ],
    internalLinks: [
      { label: 'Private Bus Fleet Management', href: '/bus-fleet-management' },
      { label: 'For Everyday Passengers', href: '/passengers' },
      { label: 'മലയാളം പേജ് കാണുക', href: '/ml/private-bus-tracking' },
      { label: 'Register Your Bus Service', href: '/contact' },
    ],
  },
  {
    id: 'bus-fleet-management',
    path: '/bus-fleet-management',
    lang: 'en-IN',
    title: 'Private Bus Fleet Management Software Kerala | EvideNow',
    description:
      'Manage private stage-carriage buses, routes, stops, daily trip schedules, drivers, and live passenger visibility from one Kerala-focused fleet dashboard.',
    h1: 'Simplified Fleet Management for Private Bus Operators',
    ogImage: '/og/evidenow-og-transit.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Private Bus Tracking', path: '/private-bus-tracking' },
      { name: 'Fleet Management', path: '/bus-fleet-management' },
    ],
    summaryParagraphs: [
      'Built for private stage-carriage owners and fleet dispatchers across Kerala to organize vehicles, assign drivers, maintain daily schedules, and review completed trips.',
    ],
    internalLinks: [
      { label: 'EvideNow Transit Overview', href: '/private-bus-tracking' },
      { label: 'Private Bus Fleet Digitization Guide', href: '/blog/private-bus-fleet-digitization-guide-kerala' },
      { label: 'Onboard Your Fleet', href: '/contact' },
    ],
  },
  {
    id: 'passengers',
    path: '/passengers',
    lang: 'en-IN',
    title: 'Kerala Bus Timings & Route Tracking for Passengers | EvideNow',
    description:
      'Find participating buses, explore corridor stops, and check live bus arrival updates in English and Malayalam with EvideNow Transit.',
    h1: 'Everyday Bus Journeys Made Predictable for Kerala Passengers',
    ogImage: '/og/evidenow-og-transit.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Private Bus Tracking', path: '/private-bus-tracking' },
      { name: 'For Passengers', path: '/passengers' },
    ],
    summaryParagraphs: [
      'Search participating stage-carriage routes by destination, review scheduled intermediate stops, and follow live trip updates in English or Malayalam.',
    ],
    internalLinks: [
      { label: 'Live Private Bus Tracking', href: '/private-bus-tracking' },
      { label: 'How Live Private Bus Tracking Works', href: '/blog/how-live-private-bus-tracking-works-kerala' },
      { label: 'Operator Onboarding', href: '/bus-fleet-management' },
    ],
  },
  {
    id: 'about',
    path: '/about',
    lang: 'en-IN',
    title: 'About EvideNow | Codeless Technologies Kerala',
    description:
      'Learn how Codeless Technologies built EvideNow to bring dependable live bus tracking and fleet tools to Kerala schools, parents, commuters, and operators.',
    h1: 'Connected Mobility Built for Kerala',
    ogImage: '/og/evidenow-og-default.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
    summaryParagraphs: [
      'EvideNow is a transportation platform created by Codeless Technologies in Kochi, Kerala, uniting school bus visibility and private public bus coordination.',
    ],
    internalLinks: [
      { label: 'EvideNow School', href: '/school-bus-tracking' },
      { label: 'EvideNow Transit', href: '/private-bus-tracking' },
      { label: 'Contact Our Team', href: '/contact' },
    ],
  },
  {
    id: 'contact',
    path: '/contact',
    lang: 'en-IN',
    title: 'Contact & Book a Demo | EvideNow Kerala',
    description:
      'Schedule an EvideNow School demonstration or register a private bus fleet in Kerala. Reach our Kochi team by enquiry form, phone, email, or WhatsApp.',
    h1: 'Bring EvideNow to Your School or Bus Fleet',
    ogImage: '/og/evidenow-og-default.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    summaryParagraphs: [
      'Submit a School Transportation demo request, register a Private Bus fleet, or contact Codeless Technologies for partnerships and customer support across Kerala.',
    ],
    internalLinks: [
      { label: 'School Bus Tracking', href: '/school-bus-tracking' },
      { label: 'Private Bus Fleet Management', href: '/bus-fleet-management' },
      { label: 'Privacy Policy', href: '/privacy' },
    ],
  },
  {
    id: 'blog',
    path: '/blog',
    lang: 'en-IN',
    title: 'Mobility Guides & Bus Tracking Resources | EvideNow Blog',
    description:
      'Practical guides in English and Malayalam on Kerala school bus tracking, transport fleet software, parent notifications, and private stage-carriage digitization.',
    h1: 'EvideNow Mobility Journal & Guides',
    ogImage: '/og/evidenow-og-default.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ],
    summaryParagraphs: [
      'Fact-checked guides for parents, school administrators, daily commuters, and private bus operators across Kerala.',
    ],
    internalLinks: [
      { label: 'School Bus Tracking', href: '/school-bus-tracking' },
      { label: 'Private Bus Tracking', href: '/private-bus-tracking' },
    ],
  },
  {
    id: 'location-kochi',
    path: '/locations/kochi',
    lang: 'en-IN',
    title: 'Bus Tracking & Fleet Software in Kochi & Ernakulam | EvideNow',
    description:
      'EvideNow is headquartered in Kochi and welcomes school transport demos and private bus fleet onboarding across Ernakulam district.',
    h1: 'School & Private Bus Tracking Enquiries in Kochi & Ernakulam',
    ogImage: '/og/evidenow-og-default.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'monthly',
    priority: '0.6',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Kochi & Ernakulam', path: '/locations/kochi' },
    ],
    summaryParagraphs: [
      'Based in Kochi, Kerala, Codeless Technologies supports active product demonstrations and new onboarding enquiries from schools and private stage-carriage bus operators throughout Ernakulam district.',
    ],
    internalLinks: [
      { label: 'School Bus Tracking Kerala', href: '/school-bus-tracking' },
      { label: 'Private Bus Fleet Management', href: '/bus-fleet-management' },
      { label: 'Book a Kochi Demo', href: '/contact' },
    ],
  },
  {
    id: 'location-thrissur',
    path: '/locations/thrissur',
    lang: 'en-IN',
    title: 'School & Private Bus Tracking Enquiries in Thrissur | EvideNow',
    description:
      'Now accepting school transportation demonstrations and private bus operator enquiries across Thrissur district with bilingual English and Malayalam tools.',
    h1: 'School & Bus Fleet Tracking Enquiries in Thrissur',
    ogImage: '/og/evidenow-og-default.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'monthly',
    priority: '0.6',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Thrissur', path: '/locations/thrissur' },
    ],
    summaryParagraphs: [
      'Thrissur schools and private bus fleet owners can schedule live product walkthroughs for parent WhatsApp trip alerts, route scheduling, and stage-carriage passenger visibility.',
    ],
    internalLinks: [
      { label: 'School Transport Management', href: '/school-transport-management' },
      { label: 'Private Bus Tracking Kerala', href: '/private-bus-tracking' },
      { label: 'Submit a Thrissur Enquiry', href: '/contact' },
    ],
  },
  {
    id: 'location-kozhikode',
    path: '/locations/kozhikode',
    lang: 'en-IN',
    title: 'School & Private Bus Tracking Enquiries in Kozhikode | EvideNow',
    description:
      'EvideNow welcomes new school transport and private bus operator onboarding enquiries across Kozhikode and Malabar corridors.',
    h1: 'Bus & School Transport Enquiries in Kozhikode',
    ogImage: '/og/evidenow-og-default.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'monthly',
    priority: '0.6',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Kozhikode', path: '/locations/kozhikode' },
    ],
    summaryParagraphs: [
      'Built for Malabar’s busy stage-carriage routes and educational institutions, EvideNow accepts demo and fleet onboarding enquiries from Kozhikode schools and bus owners.',
    ],
    internalLinks: [
      { label: 'Private Bus Fleet Management', href: '/bus-fleet-management' },
      { label: 'School Bus Tracking System', href: '/school-bus-tracking' },
      { label: 'Contact EvideNow', href: '/contact' },
    ],
  },
  {
    id: 'privacy',
    path: '/privacy',
    lang: 'en-IN',
    title: 'Privacy Policy & Transportation Data Practices | EvideNow',
    description:
      'Read how EvideNow and Codeless Technologies handle demo enquiries, analytics consent, and role-scoped school and transit location visibility.',
    h1: 'Privacy Policy & Transportation Data Practices',
    ogImage: '/og/evidenow-og-default.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'monthly',
    priority: '0.4',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' },
    ],
    summaryParagraphs: [
      'EvideNow collects enquiry contact information solely to respond to school and bus operator onboarding requests and separates parent, driver, commuter, and admin access.',
    ],
    internalLinks: [
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Contact Support', href: '/contact' },
    ],
  },
  {
    id: 'terms',
    path: '/terms',
    lang: 'en-IN',
    title: 'Terms of Service | EvideNow',
    description:
      'Review EvideNow Terms of Service covering platform scope, illustrative demonstrations, and responsible use by schools, drivers, and bus operators.',
    h1: 'Terms of Service',
    ogImage: '/og/evidenow-og-default.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'monthly',
    priority: '0.4',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms of Service', path: '/terms' },
    ],
    summaryParagraphs: [
      'Terms governing public website usage, illustrative previews, and EvideNow School & Transit software onboarding.',
    ],
    internalLinks: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Contact EvideNow', href: '/contact' },
    ],
  },
  {
    id: 'ml-home',
    path: '/ml',
    lang: 'ml-IN',
    title: 'EvideNow മലയാളം — കേരളത്തിലെ ലൈവ് ബസ് ട്രാക്കിംഗ് പ്ലാറ്റ്‌ഫോം',
    description:
      'സ്കൂൾ ബസുകളും സ്വകാര്യ ബസുകളും തത്സമയം ട്രാക്ക് ചെയ്യാം. രക്ഷിതാക്കൾക്കും യാത്രക്കാർക്കും സ്കൂളുകൾക്കും ബസ് ഉടമകൾക്കും വേണ്ടിയുള്ള കേരള ബസ് ട്രാക്കിംഗ് പ്ലാറ്റ്‌ഫോം.',
    h1: 'നിങ്ങളുടെ ബസ്. നിങ്ങളുടെ സമയം.',
    ogImage: '/og/evidenow-og-default.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '0.9',
    hreflangPair: { enPath: '/', mlPath: '/ml' },
    breadcrumbs: [{ name: 'ഹോം (മലയാളം)', path: '/ml' }],
    summaryParagraphs: [
      'സ്കൂൾ ബസുകളും സ്വകാര്യ ബസുകളും എവിടെയെത്തി എന്ന് തത്സമയം അറിയാനും യാത്രകൾ കൂടുതൽ കൃത്യമായി ആസൂത്രണം ചെയ്യാനും EvideNow സഹായിക്കുന്നു.',
      'EvideNow School വഴി രക്ഷിതാക്കൾക്ക് വാട്സാപ്പ് അപ്ഡേറ്റുകളും ബ്രൗസർ ട്രാക്കിംഗ് ലിങ്കുകളും ലഭിക്കുന്നു. EvideNow Transit വഴി യാത്രക്കാർക്ക് സ്വകാര്യ ബസ് റൂട്ടുകളും സമയവും പരിശോധിക്കാം.',
    ],
    internalLinks: [
      { label: 'സ്കൂൾ ബസ് ട്രാക്കിംഗ് (മലയാളം)', href: '/ml/school-bus-tracking' },
      { label: 'സ്വകാര്യ ബസ് ട്രാക്കിംഗ് (മലയാളം)', href: '/ml/private-bus-tracking' },
      { label: 'Switch to English', href: '/' },
      { label: 'ഡെമോ ബുക്ക് ചെയ്യുക', href: '/contact' },
    ],
  },
  {
    id: 'ml-school-bus-tracking',
    path: '/ml/school-bus-tracking',
    lang: 'ml-IN',
    title: 'സ്കൂൾ ബസ് ട്രാക്കിംഗ് കേരളം | EvideNow School മലയാളം',
    description:
      'കേരളത്തിലെ സ്കൂളുകൾക്കും രക്ഷിതാക്കൾക്കും തത്സമയ സ്കൂൾ ബസ് ട്രാക്കിംഗ്, വാട്സാപ്പ് അറിയിപ്പുകൾ, ലളിതമായ ഫ്ലീറ്റ് മാനേജ്‌മെന്റ് ഡാഷ്‌ബോർഡ്.',
    h1: 'കേരളത്തിലെ സ്കൂളുകൾക്കും രക്ഷിതാക്കൾക്കും സ്മാർട്ട് സ്കൂൾ ബസ് ട്രാക്കിംഗ്',
    ogImage: '/og/evidenow-og-school.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '0.85',
    hreflangPair: { enPath: '/school-bus-tracking', mlPath: '/ml/school-bus-tracking' },
    breadcrumbs: [
      { name: 'ഹോം (മലയാളം)', path: '/ml' },
      { name: 'സ്കൂൾ ബസ് ട്രാക്കിംഗ്', path: '/ml/school-bus-tracking' },
    ],
    summaryParagraphs: [
      'സ്കൂൾ ബസ് എവിടെയെത്തി എന്നറിയാൻ അധിക ആപ്പുകൾ ഇൻസ്റ്റാൾ ചെയ്യാതെ തന്നെ രക്ഷിതാക്കൾക്ക് മൊബൈൽ ബ്രൗസർ വഴിയും വാട്സാപ്പ് വഴിയും യാത്രാ വിവരങ്ങൾ അറിയാം.',
    ],
    internalLinks: [
      { label: 'EvideNow മലയാളം ഹോം', href: '/ml' },
      { label: 'സ്വകാര്യ ബസ് ട്രാക്കിംഗ്', href: '/ml/private-bus-tracking' },
      { label: 'English Version', href: '/school-bus-tracking' },
      { label: 'സ്കൂൾ ഡെമോ അഭ്യർത്ഥിക്കുക', href: '/contact' },
    ],
  },
  {
    id: 'ml-private-bus-tracking',
    path: '/ml/private-bus-tracking',
    lang: 'ml-IN',
    title: 'സ്വകാര്യ ബസ് ട്രാക്കിംഗ് & ബസ് സമയം | EvideNow Transit മലയാളം',
    description:
      'ബസ് എവിടെയെത്തി, ബസ് എപ്പോ വരും, റൂട്ടും സ്റ്റോപ്പുകളും അറിയാൻ കേരളത്തിലെ യാത്രക്കാർക്കും സ്വകാര്യ ബസ് ഉടമകൾക്കും EvideNow Transit.',
    h1: 'കേരളത്തിലെ സ്വകാര്യ ബസ് യാത്രകൾ ഇനി കൂടുതൽ എളുപ്പം',
    ogImage: '/og/evidenow-og-transit.jpg',
    ogType: 'website',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '0.85',
    hreflangPair: { enPath: '/private-bus-tracking', mlPath: '/ml/private-bus-tracking' },
    breadcrumbs: [
      { name: 'ഹോം (മലയാളം)', path: '/ml' },
      { name: 'സ്വകാര്യ ബസ് ട്രാക്കിംഗ്', path: '/ml/private-bus-tracking' },
    ],
    summaryParagraphs: [
      'EvideNow Transit-ൽ പങ്കാളികളായ സ്വകാര്യ ബസുകളുടെ ലൈവ് ലൊക്കേഷൻ, റൂട്ടുകൾ, പ്രധാന സ്റ്റോപ്പുകൾ, സമയവിവരങ്ങൾ എന്നിവ യാത്രക്കാർക്ക് എളുപ്പത്തിൽ പരിശോധിക്കാം.',
    ],
    internalLinks: [
      { label: 'EvideNow മലയാളം ഹോം', href: '/ml' },
      { label: 'സ്കൂൾ ബസ് ട്രാക്കിംഗ്', href: '/ml/school-bus-tracking' },
      { label: 'English Version', href: '/private-bus-tracking' },
      { label: 'ബസ് സർവീസ് രജിസ്റ്റർ ചെയ്യുക', href: '/contact' },
    ],
  },
];

export const FUTURE_ROUTE_URL_PATTERNS = {
  directory: '/bus-routes',
  corridorPattern: '/bus-routes/[origin]-to-[destination]',
  stopPattern: '/bus-stops/[stop-slug]',
  indexPolicy:
    'Future route/stop URLs must only be enabled and added to sitemap.xml when verified live operator timetable & stop data is connected—never from unverified placeholders or private school routes.',
} as const;

export function normalizePathname(rawPath: string): string {
  const pathOnly = rawPath.split('?')[0]?.split('#')[0] || '/';
  const collapsed = pathOnly.replace(/\/{2,}/g, '/');
  if (collapsed === '/') return '/';
  return collapsed.replace(/\/+$/, '') || '/';
}

const PRIVATE_PREFIXES = ['/admin', '/dashboard', '/track', '/driver', '/api'];

export function isPrivateOrExcludedPath(rawPath: string): boolean {
  const normalized = normalizePathname(rawPath).toLowerCase();
  return PRIVATE_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`)
  );
}

export function resolveSeoRoute(rawPath: string): SeoRouteMeta | null {
  const normalized = normalizePathname(rawPath);
  if (isPrivateOrExcludedPath(normalized)) {
    return null;
  }

  const staticMatch = STATIC_SEO_ROUTES.find((route) => route.path === normalized);
  if (staticMatch) {
    return staticMatch;
  }

  if (normalized.startsWith('/blog/')) {
    const slug = normalized.slice('/blog/'.length);
    const post = getPublishedBlogPostBySlug(slug);
    if (!post) return null;

    return {
      id: 'blog-post',
      path: `/blog/${post.slug}`,
      lang: post.lang,
      title: post.metaTitle,
      description: post.metaDescription,
      h1: post.title,
      ogImage: post.featuredImage,
      ogType: 'article',
      lastmod: post.modifiedDate,
      changefreq: 'monthly',
      priority: '0.7',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: `/blog/${post.slug}` },
      ],
      summaryParagraphs: [
        post.summary,
        ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
      ],
      internalLinks: [
        ...post.relatedServiceLinks,
        { label: 'All Mobility Guides', href: '/blog' },
      ],
      blogPost: post,
    };
  }

  return null;
}

export function getAllIndexableRoutes(): SeoRouteMeta[] {
  const blogRoutes = getPublishedBlogPosts()
    .map((post) => resolveSeoRoute(`/blog/${post.slug}`))
    .filter((route): route is SeoRouteMeta => Boolean(route));

  return [...STATIC_SEO_ROUTES, ...blogRoutes];
}
