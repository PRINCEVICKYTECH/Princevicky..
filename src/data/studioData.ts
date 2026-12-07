export interface VideoReelSlide {
  id: string;
  index: string;
  chapter: string;
  title: string;
  caption: string;
  durationSec: number;
  image: string;
  imageAlt: string;
  panFrom: { x: number; y: number; scale: number };
  panTo: { x: number; y: number; scale: number };
  deliverableNote: string;
}

export interface StudioMetric {
  value: string;
  label: string;
  detail: string;
}

export interface StudioDiscipline {
  number: string;
  title: string;
  description: string;
  tools: string;
}

export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'Brand Design'
  | 'Print & Editorial'
  | 'Portrait Craft';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  deliverables: string;
  summary: string;
  outcome: string;
  image?: string;
  imageAlt?: string;
  visualVariant?: 'poster' | 'portrait' | 'school';
}

export interface ClientTestimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
  projectType: string;
}

export interface JournalArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  paragraphs: string[];
}

export const HERO_VIDEO_REELS: VideoReelSlide[] = [
  {
    id: 'engineering',
    index: '01',
    chapter: 'Web Engineering',
    title: 'Custom Web Applications & Fast Portals',
    caption:
      'Clean semantic markup, responsive architecture, and production-ready web platforms engineered for speed and clarity.',
    durationSec: 8,
    image: '/src/assets/images/video_slide_engineering_1796675199001.jpg',
    imageAlt:
      'Web development team collaborating over dual monitors showing code and responsive interface layouts',
    panFrom: { x: -0.02, y: -0.01, scale: 1.04 },
    panTo: { x: 0.02, y: 0.015, scale: 1.11 },
    deliverableNote: 'Frontend & Full-Stack Builds',
  },
  {
    id: 'design',
    index: '02',
    chapter: 'Interface Design',
    title: 'Wireframing, Typography & Design Systems',
    caption:
      'Every website starts on paper and grid systems—balancing readable hierarchy with unmistakable brand identity.',
    durationSec: 8,
    image: '/src/assets/images/video_slide_design_1796675198485.jpg',
    imageAlt:
      'Web designer workspace with laptop displaying a blue and white website next to paper wireframes',
    panFrom: { x: 0.02, y: -0.015, scale: 1.05 },
    panTo: { x: -0.02, y: 0.01, scale: 1.12 },
    deliverableNote: 'UI/UX & Brand Systems',
  },
  {
    id: 'launch',
    index: '03',
    chapter: 'Client Delivery',
    title: 'Cross-Device Testing & Production Launch',
    caption:
      'Collaborative reviews across desktop, tablet, and mobile viewports so businesses and institutions launch with confidence.',
    durationSec: 8,
    image: '/src/assets/images/video_slide_launch_1796675198282.jpg',
    imageAlt:
      'Agency team reviewing a live responsive website across desktop and tablet screens',
    panFrom: { x: -0.015, y: 0.015, scale: 1.04 },
    panTo: { x: 0.02, y: -0.01, scale: 1.1 },
    deliverableNote: 'QA, SEO & Deployment',
  },
];

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: '50+',
    label: 'Projects Delivered',
    detail: 'Websites, brand identities, and print publications shipped since 2022.',
  },
  {
    value: '30+',
    label: 'Clients Served',
    detail: 'Churches, schools, independent founders, and regional businesses.',
  },
  {
    value: '4+ Years',
    label: 'Design & Code Practice',
    detail: 'Combining graphic print craft with modern frontend engineering.',
  },
  {
    value: 'Ogun State',
    label: 'Idi Ayin, Nigeria',
    detail: 'Rooted locally while collaborating with teams across Nigeria and abroad.',
  },
];

export const STUDIO_DISCIPLINES: StudioDiscipline[] = [
  {
    number: '01',
    title: 'Web Development & Responsive Portals',
    description:
      'Fast, mobile-friendly websites and institutional portals built with clean HTML, CSS, JavaScript, and React.',
    tools: 'HTML5 · CSS3 · JavaScript · React · Responsive Grid',
  },
  {
    number: '02',
    title: 'Brand Identity & Logo Systems',
    description:
      'Distinctive visual marks, color systems, stationery, and typography guidelines that give organizations lasting credibility.',
    tools: 'CorelDRAW · Figma · Brand Guidelines · Stationery',
  },
  {
    number: '03',
    title: 'Church, School & Event Publications',
    description:
      'Revival flyers, anniversary booklets, graduation programs, and print-ready layouts shaped with warmth and clarity.',
    tools: 'Adobe Photoshop · CorelDRAW · Print Prepress',
  },
  {
    number: '04',
    title: 'Editorial Portrait Retouching & Posters',
    description:
      'Culturally grounded celebration posters and clean portrait finishing for milestones, ministries, and personal brands.',
    tools: 'Photoshop · Color Grading · Studio Compositing',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'university-portal',
    title: 'University Academic Portal Redesign',
    category: 'Web Development',
    year: '2025',
    client: 'Academic Administration Demo',
    deliverables: 'UI Architecture · Responsive Frontend · Admissions Flow',
    summary:
      'A structured institutional web portal built to clarify admissions guidance, course directories, and campus announcements across desktop and mobile.',
    outcome: 'Cut navigation depth from five clicks to two for prospective students.',
    image: '/src/assets/images/project_university_web_1796675198896.jpg',
    imageAlt: 'Laptop displaying a blue and white academic portal website',
  },
  {
    id: 'tacn-revival',
    title: 'TACN Church Revival Program & Flyer Series',
    category: 'Print & Editorial',
    year: '2025',
    client: 'TACN Idi Ayin Area',
    deliverables: 'Event Booklet · Print Flyers · Social Announcements',
    summary:
      'A coordinated print and digital series for a multi-day revival gathering, pairing disciplined typography with celebratory royal blue and crisp white layouts.',
    outcome: 'Printed across 1,200+ physical program booklets and shared congregation-wide.',
    image: '/src/assets/images/project_church_revival_1796675198070.jpg',
    imageAlt: 'Printed royal blue and white event program booklets on linen surface',
  },
  {
    id: 'princevicky-brand',
    title: 'PrinceVicky Tech Corporate Stationery System',
    category: 'Brand Design',
    year: '2026',
    client: 'PrinceVicky Tech Studio',
    deliverables: 'Hexagon Emblem · Business Cards · Letterhead & Folders',
    summary:
      'Complete brand identity system anchored by the deep navy hexagon mark, crisp white stationery, and clear geometric typography across digital and print.',
    outcome: 'Unified studio presentation across client proposals, CVs, and web presence.',
    image: '/src/assets/images/project_brand_identity_1796675198269.jpg',
    imageAlt: 'Navy blue and white business cards, letterhead, and presentation folder',
  },
  {
    id: 'grammar-school-program',
    title: 'Grammar School Inauguration Booklet',
    category: 'Print & Editorial',
    year: '2024',
    client: 'Community Grammar School',
    deliverables: '24-Page Order of Events · Cover Typography · Print Prep',
    summary:
      'Formal yet approachable ceremony program booklet balancing institutional heritage, guest speaker profiles, and clear schedule tables.',
    outcome: 'Delivered press-ready PDF spreads ahead of the inauguration ceremony.',
    visualVariant: 'school',
  },
  {
    id: 'luxury-celebration-poster',
    title: 'Milestone Birthday Celebration Poster',
    category: 'Print & Editorial',
    year: '2024',
    client: 'Private Commission',
    deliverables: 'Bespoke Poster Layout · Custom HTML Invitation Page',
    summary:
      'A celebratory milestone poster and matching mobile invitation page designed from scratch with balanced serif and sans-serif hierarchy.',
    outcome: 'Shared across WhatsApp and printed at A2 scale without loss of crispness.',
    visualVariant: 'poster',
  },
  {
    id: 'traditional-portrait-series',
    title: 'Traditional Attire Editorial Portrait Series',
    category: 'Portrait Craft',
    year: '2025',
    client: 'Ogun State Cultural Commissions',
    deliverables: 'Studio Retouching · Color Harmony · Print Framing',
    summary:
      'A portrait finishing series celebrating traditional Nigerian attire with accurate skin tones, fabric detail preservation, and calm studio backgrounds.',
    outcome: 'Produced gallery-ready prints and cohesive social announcement frames.',
    visualVariant: 'portrait',
  },
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'adebayo',
    name: 'Pastor Emmanuel Adebayo',
    role: 'Area Leadership',
    organization: 'TACN Idi Ayin Area',
    projectType: 'Revival Flyer & Program Series',
    quote:
      'PrinceVicky designed our revival flyers and program booklet with remarkable care and clarity. Every schedule detail was legible, and the congregation loved the finished print.',
  },
  {
    id: 'ogundele',
    name: 'Mrs. Folake Ogundele',
    role: 'School Administrator',
    organization: 'Community Grammar School',
    projectType: 'Inauguration Program Booklet',
    quote:
      'Dependable, prompt, and attentive to every correction. Our ceremony booklet looked cleaner and more organized than any publication we had commissioned previously.',
  },
  {
    id: 'bakare',
    name: 'Tunde Bakare',
    role: 'Founder',
    organization: 'Bakare Ventures',
    projectType: 'Brand Identity & Business Website',
    quote:
      'The new visual identity and website gave our company immediate credibility with corporate buyers. Customers consistently remark on how clear and trustworthy our brand looks.',
  },
  {
    id: 'olawale',
    name: 'Grace Olawale',
    role: 'Private Client',
    organization: 'Ogun State',
    projectType: 'Traditional Attire Portrait Series',
    quote:
      'My portraits came out natural, vibrant, and respectful of every fabric detail. Nothing felt over-processed—just crisp, thoughtful craftsmanship.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'honor-the-occasion',
    category: 'Print & Typography',
    title: 'Designing Event Programs That Respect the Occasion',
    excerpt:
      'Practical principles for balancing hierarchy, margins, and cultural warmth when laying out church revivals and school ceremonies.',
    date: '2026-06-14',
    readTime: '5 min read',
    paragraphs: [
      'A good event program is a functional guide before it is a decorative poster. When guests sit down at a church revival or school inauguration, their first need is clarity: who is speaking, what comes next, and where to turn.',
      'I start every layout by organizing the raw text into three visual tiers—headline moments, timed schedules, and supporting credits—before touching color or ornament. Giving generous margins around dense lists immediately makes a multi-page booklet feel calm and dignified.',
      'When choosing colors, restrained contrast wins every time. Pairing a deep navy or royal blue with crisp paper white lets photography and ceremonial titles breathe, ensuring the printed booklet looks just as crisp in hand as it did on screen.',
    ],
  },
  {
    id: 'honest-business-websites',
    category: 'Web Engineering',
    title: 'Why Growing Businesses Need Fast, Honest Websites',
    excerpt:
      'Heavy animations rarely win clients. Clear positioning, mobile speed, and straightforward contact paths consistently outperform spectacle.',
    date: '2026-05-22',
    readTime: '4 min read',
    paragraphs: [
      'Most visitors arrive at a local business or studio website on a mobile connection with one practical question: can this team solve my problem, and how quickly can I reach them?',
      'Over the past four years building sites for Nigerian churches, schools, and small enterprises, I have seen simple, fast-loading pages outperform bloated templates every single time. When navigation stays on a single line, phone numbers are easy to read, and work samples load smoothly, trust follows naturally.',
      'Good web engineering respects the visitor’s bandwidth and attention. Clean HTML semantics, purposeful typography, and honest photography do more heavy lifting than gimmicks ever could.',
    ],
  },
  {
    id: 'print-to-web',
    category: 'Studio Practice',
    title: 'What Print Graphic Design Taught Me About Writing Web Code',
    excerpt:
      'How years of setting grids in CorelDRAW and Photoshop shaped the way I build responsive layouts with CSS and React.',
    date: '2026-04-30',
    readTime: '6 min read',
    paragraphs: [
      'Before writing my first stylesheet, I spent years laying out flyers, banners, and booklets where every millimeter of paper mattered. Print teaches discipline quickly—once a job goes to press, misaligned columns cannot be patched.',
      'Moving into web development felt natural because CSS Grid and Flexbox solve the exact same alignment problems across shifting screen sizes. Thinking in consistent spacing scales, optical alignment, and typographic contrast translates directly from CorelDRAW artboards to React components.',
      'Today, running PrinceVicky Tech lets both worlds strengthen each other: brand systems are built with screen legibility in mind from day one, and websites carry the warmth and intentional composition of editorial print.',
    ],
  },
];
