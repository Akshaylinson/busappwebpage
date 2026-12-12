export type BlogCategory = 'School Transport' | 'Private Bus Transit' | 'Malayalam Guide';
export type BlogStatus = 'published' | 'draft';

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogReference {
  label: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  author: {
    name: string;
    role: string;
  };
  publishedDate: string; // ISO YYYY-MM-DD
  modifiedDate: string; // ISO YYYY-MM-DD
  summary: string;
  category: BlogCategory;
  lang: 'en-IN' | 'ml-IN';
  readingTime: string;
  featuredImage: string;
  featuredImageAlt: string;
  status: BlogStatus;
  relatedSlugs: string[];
  sections: BlogArticleSection[];
  relatedServiceLinks: { label: string; href: string }[];
  references?: BlogReference[];
}

const base = typeof import.meta !== 'undefined' ? (import.meta.env?.BASE_URL ?? '/') : '/';
const img = (path: string) => `${base.replace(/\/$/, '')}${path}`;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-school-bus-tracking-works-for-parents',
    title: 'How School Bus Tracking Works for Parents in Kerala Without Extra App Clutter',
    metaTitle: 'How School Bus Tracking Works for Parents | EvideNow',
    metaDescription:
      'Learn how parents in Kerala track school buses using secure browser links and WhatsApp trip updates without installing extra mobile apps.',
    author: {
      name: 'Codeless Technologies Mobility Team',
      role: 'Product & School Operations',
    },
    publishedDate: '2026-04-12',
    modifiedDate: '2026-12-01',
    summary:
      'A practical guide explaining how schools connect driver trip updates to parent WhatsApp alerts and browser tracking links during morning and evening commutes.',
    category: 'School Transport',
    lang: 'en-IN',
    readingTime: '4 min read',
    featuredImage: img('/images/evidenow-school-bus-tracking.webp'),
    featuredImageAlt:
      'EvideNow School desktop fleet dashboard and parent mobile browser live bus tracking interface',
    status: 'published',
    relatedSlugs: [
      'choose-school-transport-management-software-kerala',
      'malayalam-bus-tracking-guide-parents-passengers',
    ],
    sections: [
      {
        heading: 'Why morning waiting creates unnecessary stress for families',
        paragraphs: [
          'Across Kerala, narrow residential approach roads, monsoon rain, and traffic near junctions can delay a school bus by five to twenty minutes on any given morning. When parents have no visibility into an active trip, transport coordinators end up answering dozens of repetitive phone calls while students wait outside longer than needed.',
          'Live school bus tracking bridges that information gap by connecting the driver’s active trip progress directly to the parent’s phone.',
        ],
      },
      {
        heading: 'How a browser link and WhatsApp alert replace app downloads',
        paragraphs: [
          'Many parents, grandparents, or guardians picking up children already manage dozens of school chat groups and hesitate to install, update, and log into another heavy mobile application.',
          'With EvideNow School, once a school activates its transport routes, parents receive trip status notifications on WhatsApp and can open a dedicated route link straight in their mobile browser.',
        ],
        bullets: [
          'Journey started: Parents are alerted when the morning or afternoon route begins.',
          'Active map progress: View the bus moving along its scheduled pickup or drop corridor.',
          'Estimated arrival updates: Step out at the right time when the bus nears your stop.',
          'Bilingual accessibility: English and Malayalam phrasing makes updates clear for every family member.',
        ],
      },
      {
        heading: 'Responsible handling of student and route visibility',
        paragraphs: [
          'School transportation involves sensitive daily schedules. Public search engines or uninvolved strangers should never be able to browse private school pickup routes or student lists.',
          'Schools should use tracking systems that scope parent tracking links strictly to assigned routes and active trip windows while protecting route databases inside authenticated school management dashboards.',
        ],
      },
    ],
    relatedServiceLinks: [
      { label: 'Explore EvideNow School', href: '/school-bus-tracking' },
      { label: 'Parent Tracking Overview', href: '/school-bus-tracking-for-parents' },
      { label: 'Read in Malayalam', href: '/ml/school-bus-tracking' },
    ],
  },
  {
    slug: 'choose-school-transport-management-software-kerala',
    title: 'How Kerala Schools Can Choose Transport Management Software',
    metaTitle: 'Choosing School Transport Management Software in Kerala | EvideNow',
    metaDescription:
      'Key evaluation criteria for principals and transport coordinators in Kerala: fleet visibility, driver workflows, parent access, and regulatory clarity.',
    author: {
      name: 'Codeless Technologies Mobility Team',
      role: 'Fleet Architecture & Onboarding',
    },
    publishedDate: '2026-04-20',
    modifiedDate: '2026-12-01',
    summary:
      'What principals, trustees, and transport managers should evaluate when organizing multiple school buses, routes, drivers, and parent communications.',
    category: 'School Transport',
    lang: 'en-IN',
    readingTime: '5 min read',
    featuredImage: img('/images/evidenow-kerala-mobility-ecosystem.webp'),
    featuredImageAlt:
      'Isometric overview of a connected school, yellow school bus, homes, and bus stops across Kerala',
    status: 'published',
    relatedSlugs: [
      'how-school-bus-tracking-works-for-parents',
      'private-bus-fleet-digitization-guide-kerala',
    ],
    sections: [
      {
        heading: '1. Start with daily coordination, not just dots on a map',
        paragraphs: [
          'School administrators rarely struggle only with seeing a vehicle icon—they struggle with managing morning vs afternoon route changes, substitute drivers, new student stop assignments, and sudden parent enquiries when a trip is delayed.',
          'Look for a centralized transport management dashboard where coordinators can maintain routes, stops, vehicle records, driver schedules, and student stop mappings in one place.',
        ],
      },
      {
        heading: '2. Keep driver workflows simple on the road',
        paragraphs: [
          'Complex driver apps fail quickly during hectic morning dispatches. Drivers need high-contrast controls that let them start an assigned morning or evening trip in one tap and end it cleanly at completion.',
        ],
      },
      {
        heading: '3. Understand statutory GPS/VLTD rules accurately',
        paragraphs: [
          'In Kerala, educational institution buses must follow applicable Motor Vehicles Department (MVD) safety norms and statutory Vehicle Location Tracking Device (VLTD / AIS-140) compliance integrated with official state monitoring systems such as Suraksha Mitr and Vidhya Vahan.',
          'Software platforms like EvideNow School focus on parent communication, route organization, and day-to-day school fleet coordination—and should always be evaluated alongside, not as a substitute for, mandatory statutory safety equipment required by transport authorities.',
        ],
      },
    ],
    relatedServiceLinks: [
      { label: 'School Transport Management Software', href: '/school-transport-management' },
      { label: 'Book a School Demo', href: '/contact' },
    ],
    references: [
      {
        label: 'Kerala Motor Vehicles Department — Official Portal',
        url: 'https://mvd.kerala.gov.in/',
      },
      {
        label: 'Kerala Police & MVD Suraksha Mitr Project Overview',
        url: 'https://surakshamitr.kerala.gov.in/',
      },
    ],
  },
  {
    slug: 'how-live-private-bus-tracking-works-kerala',
    title: 'How Live Private Bus Tracking Works for Everyday Commuters in Kerala',
    metaTitle: 'How Live Private Bus Tracking Works in Kerala | EvideNow Transit',
    metaDescription:
      'Understand how stage-carriage private buses share live trip locations, route stops, and estimated arrival updates with Kerala passengers.',
    author: {
      name: 'Codeless Technologies Mobility Team',
      role: 'Transit Experience',
    },
    publishedDate: '2026-05-03',
    modifiedDate: '2026-12-01',
    summary:
      'From "bus evide ethi?" to knowing stop-by-stop arrival windows—how participating private buses connect active trips with commuter phones.',
    category: 'Private Bus Transit',
    lang: 'en-IN',
    readingTime: '4 min read',
    featuredImage: img('/images/kerala-private-bus-tracking.webp'),
    featuredImageAlt:
      'Kerala private stage-carriage passenger bus alongside EvideNow mobile route discovery and operator schedule display',
    status: 'published',
    relatedSlugs: [
      'private-bus-fleet-digitization-guide-kerala',
      'malayalam-bus-tracking-guide-parents-passengers',
    ],
    sections: [
      {
        heading: 'Answering the everyday question: "Bus evide ethi?"',
        paragraphs: [
          'Across Kerala’s towns and highway corridors, private stage-carriage buses carry lakhs of office commuters, college students, and hospital visitors daily. Yet passengers waiting at a stop often rely on guesswork or ask shopkeepers when the next bus might pass.',
          'When a private bus operator participates on EvideNow Transit, commuters can search destination routes, review scheduled intermediate stops, and check live trip locations on their phones.',
        ],
      },
      {
        heading: 'Transparent coverage builds real commuter trust',
        paragraphs: [
          'Live tracking only displays accurate real-time location when an operator has registered their routes and an active trip has been started by the driver. EvideNow Transit clearly distinguishes between participating active trips and routes still awaiting operator onboarding rather than guessing locations.',
        ],
        bullets: [
          'Search participating routes towards your destination stop.',
          'Check intermediate stop lists before walking out to the road.',
          'Switch effortlessly between English and Malayalam interface copy.',
        ],
      },
    ],
    relatedServiceLinks: [
      { label: 'Explore EvideNow Transit', href: '/private-bus-tracking' },
      { label: 'For Everyday Passengers', href: '/passengers' },
      { label: 'Malayalam Transit Guide', href: '/ml/private-bus-tracking' },
    ],
  },
  {
    slug: 'private-bus-fleet-digitization-guide-kerala',
    title: 'How Private Bus Owners in Kerala Can Manage Fleets and Schedules Digitally',
    metaTitle: 'Private Bus Fleet Digitization Guide Kerala | EvideNow Transit',
    metaDescription:
      'A step-by-step look at organizing buses, routes, daily trips, and driver assignments for private stage-carriage operators in Kerala.',
    author: {
      name: 'Codeless Technologies Mobility Team',
      role: 'Operator Operations',
    },
    publishedDate: '2026-05-18',
    modifiedDate: '2026-12-01',
    summary:
      'How private bus operators transition from scattered paper charts and phone calls to organized digital routes, driver trip logs, and passenger discovery.',
    category: 'Private Bus Transit',
    lang: 'en-IN',
    readingTime: '5 min read',
    featuredImage: img('/images/evidenow-connected-fleet-cta.webp'),
    featuredImageAlt:
      'EvideNow yellow school bus and private passenger bus connected across urban transport routes',
    status: 'published',
    relatedSlugs: [
      'how-live-private-bus-tracking-works-kerala',
      'choose-school-transport-management-software-kerala',
    ],
    sections: [
      {
        heading: 'Moving beyond paper timetables and dispatch calls',
        paragraphs: [
          'Managing stage-carriage operations means juggling tight departure slots, driver shift handovers, vehicle maintenance days, and route extensions. Relying only on phone calls leaves fleet owners without historical clarity on completed trips.',
        ],
      },
      {
        heading: 'Four steps to clean private bus fleet management',
        paragraphs: [
          'Digitizing a fleet works best when each layer mirrors how Kerala bus crews already operate on the ground.',
        ],
        bullets: [
          'Register vehicles cleanly with clear route codes and corridor names.',
          'Map every intermediate stop and departure time slot accurately.',
          'Assign drivers to daily shifts through a distraction-free mobile driver app.',
          'Publish participating services so passengers at downstream stops see approaching buses.',
        ],
      },
    ],
    relatedServiceLinks: [
      { label: 'Private Bus Fleet Management', href: '/bus-fleet-management' },
      { label: 'Register Your Bus Service', href: '/contact' },
    ],
  },
  {
    slug: 'malayalam-bus-tracking-guide-parents-passengers',
    title: 'സ്കൂൾ ബസും സ്വകാര്യ ബസും എങ്ങനെ എളുപ്പത്തിൽ ട്രാക്ക് ചെയ്യാം | EvideNow ഗൈഡ്',
    metaTitle: 'സ്കൂൾ ബസ് & സ്വകാര്യ ബസ് ട്രാക്കിംഗ് ഗൈഡ് | EvideNow മലയാളം',
    metaDescription:
      'ബസ് എവിടെയെത്തി, എപ്പോ വരും എന്ന് രക്ഷിതാക്കൾക്കും യാത്രക്കാർക്കും ഫോണിലൂടെ എളുപ്പത്തിൽ അറിയാൻ EvideNow എങ്ങനെ സഹായിക്കുന്നു.',
    author: {
      name: 'Codeless Technologies Mobility Team',
      role: 'Kerala Regional Experience',
    },
    publishedDate: '2026-06-02',
    modifiedDate: '2026-12-01',
    summary:
      'രക്ഷിതാക്കൾക്ക് വാട്സാപ്പ് വഴിയും ബ്രൗസർ ലിങ്ക് വഴിയും സ്കൂൾ ബസ് അറിയുന്നതും യാത്രക്കാർക്ക് സ്വകാര്യ ബസ് റൂട്ടുകൾ കണ്ടെത്തുന്നതും എങ്ങനെയെന്ന് ലളിതമായി മനസ്സിലാക്കാം.',
    category: 'Malayalam Guide',
    lang: 'ml-IN',
    readingTime: '4 min read',
    featuredImage: img('/images/evidenow-hero-bus-tracking.webp'),
    featuredImageAlt:
      'EvideNow സ്കൂൾ ബസും സ്വകാര്യ ബസും ലൈവ് ട്രാക്കിംഗ് മൊബൈൽ ഇന്റർഫേസും',
    status: 'published',
    relatedSlugs: [
      'how-school-bus-tracking-works-for-parents',
      'how-live-private-bus-tracking-works-kerala',
    ],
    sections: [
      {
        heading: 'ബസ് എവിടെയെത്തി എന്ന കാത്തിരിപ്പിന് വിട',
        paragraphs: [
          'രാവിലെ കുട്ടികളെ സ്കൂൾ ബസിൽ കയറ്റുമ്പോഴും ഓഫീസിലേക്കോ കോളേജിലേക്കോ പോകാൻ സ്റ്റോപ്പിൽ നിൽക്കുമ്പോഴും ബസ് എപ്പോ വരും എന്നറിയാത്തത് വലിയ ആശങ്കയുണ്ടാക്കാറുണ്ട്.',
          'സ്കൂളുകൾക്കും സ്വകാര്യ ബസ് ഓപ്പറേറ്റർമാർക്കും യാത്രക്കാർക്കും വേണ്ടി ലളിതമായി രൂപകൽപ്പന ചെയ്ത പ്ലാറ്റ്ഫോമാണ് EvideNow.',
        ],
      },
      {
        heading: 'രക്ഷിതാക്കൾക്ക് അധിക ആപ്പ് ഇല്ലാതെ ട്രാക്കിംഗ്',
        paragraphs: [
          'EvideNow School ഉപയോഗിക്കുന്ന സ്കൂളുകളിലെ രക്ഷിതാക്കൾക്ക് പുതിയ ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യാതെ തന്നെ മൊബൈൽ ബ്രൗസർ ലിങ്ക് വഴി ബസിന്റെ ലൈവ് ലൊക്കേഷൻ കാണാനും വാട്സാപ്പ് വഴി യാത്രാ വിവരങ്ങൾ അറിയാനും സാധിക്കും.',
        ],
      },
      {
        heading: 'യാത്രക്കാർക്ക് റൂട്ടും സ്റ്റോപ്പുകളും അറിയാൻ',
        paragraphs: [
          'EvideNow Transit-ൽ പങ്കാളികളായ സ്വകാര്യ ബസുകളുടെ റൂട്ടുകൾ, പ്രധാന സ്റ്റോപ്പുകൾ, ലഭ്യമായ സമയവിവരങ്ങൾ എന്നിവ ഇംഗ്ലീഷിലും മലയാളത്തിലും പരിശോധിക്കാം.',
        ],
      },
    ],
    relatedServiceLinks: [
      { label: 'EvideNow മലയാളം പേജ്', href: '/ml' },
      { label: 'സ്കൂൾ ബസ് ട്രാക്കിംഗ് (മലയാളം)', href: '/ml/school-bus-tracking' },
      { label: 'സ്വകാര്യ ബസ് ട്രാക്കിംഗ് (മലയാളം)', href: '/ml/private-bus-tracking' },
    ],
  },
  {
    slug: 'draft-upcoming-district-onboarding-notes',
    title: 'Internal Draft: District Pilot Onboarding Notes',
    metaTitle: 'Draft Onboarding Notes',
    metaDescription: 'Draft article not intended for public search indexing.',
    author: {
      name: 'Codeless Technologies',
      role: 'Internal Editorial',
    },
    publishedDate: '2026-12-01',
    modifiedDate: '2026-12-01',
    summary: 'Internal draft placeholder.',
    category: 'School Transport',
    lang: 'en-IN',
    readingTime: '2 min read',
    featuredImage: img('/images/evidenow-hero-bus-tracking.webp'),
    featuredImageAlt: 'EvideNow platform preview',
    status: 'draft',
    relatedSlugs: [],
    sections: [
      {
        heading: 'Draft Section',
        paragraphs: ['Unpublished draft content excluded from sitemap and public blog listing.'],
      },
    ],
    relatedServiceLinks: [],
  },
];

export function getPublishedBlogPosts(): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.status === 'published');
}

export function getPublishedBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.status === 'published' && post.slug === slug);
}
