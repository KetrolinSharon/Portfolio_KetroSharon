/**
 * Centralized Portfolio Content Model — Ketrolin Sharon K R
 * --------------------------------------------------------
 * Grounded strictly in verified resume information.
 * No fabricated metrics, awards, backend stacks, or fake URLs.
 */

export interface ProfileData {
  fullName: string;
  wordmark: string;
  location: string;
  title: string;
  tagline: string;
  introduction: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  leetcodeUrl: string;
  /** Real uploaded resume PDF path */
  resumePdfUrl: string | null;
  resumeFileName: string;
}

export interface ChapterNavMeta {
  id: string;
  index: string;
  shortLabel: string;
  title: string;
}

export interface StoryMilestone {
  id: string;
  index: string;
  period: string;
  title: string;
  institution?: string;
  points: string[];
}

export interface SkillItem {
  name: string;
  context: string;
  kind: 'listed' | 'project' | 'workflow' | 'interest';
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  note?: string;
  relatedIds: string[];
  items: SkillItem[];
}

export type ProjectMockupKey =
  | 'elphida'
  | 'aura'
  | 'ecommerce'
  | 'bec'
  | 'object-detection'
  | 'snake-ai'
  | 'smart-traffic';

export type ProjectDomain = 'web' | 'ai-ml' | 'algorithms';

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  domain: ProjectDomain;
  date?: string;
  type: string;
  teamSize?: string;
  organization?: string;
  role?: string;
  description: string;
  problem: string;
  stack: string[];
  stackNote?: string;
  contributions: string[];
  keyFeatures: string[];
  mockupKey: ProjectMockupKey;
  mockupCaption: string;
  fallbackImageSrc: string;
  fallbackImageAlt: string;
  /** Leave empty string when not yet published — buttons only render when populated */
  repoUrl: string;
  liveUrl: string;
}

export interface MilestoneEntry {
  id: string;
  index: string;
  category: string;
  period: string;
  title: string;
  organization: string;
  location?: string;
  highlight: string;
  details: string[];
}

export interface StrengthTheme {
  id: string;
  index: string;
  title: string;
  source: string;
  description: string;
}

export const PROFILE: ProfileData = {
  fullName: 'Ketrolin Sharon K R',
  wordmark: 'Ketrolin Sharon',
  location: 'Kanniyakumari, Tamil Nadu, India',
  title: 'Aspiring Software Developer | Frontend & Full-Stack Web Development',
  tagline: 'Curiosity to code. Ideas to experiences.',
  introduction:
    "I'm Ketrolin Sharon, an Information Technology student who enjoys exploring how technology transforms ideas into meaningful digital experiences. From learning programming fundamentals to developing web applications, my journey has been about experimenting, solving problems, building projects, and continuously improving.",
  email: 'ketrolinsharonkr95@gmail.com',
  phone: '+91 7418606319',
  githubUrl: 'https://github.com/KetrolinSharon',
  linkedinUrl: 'https://www.linkedin.com/in/ketrolin-sharon-k-r-607ab8323',
  leetcodeUrl: 'https://leetcode.com/u/SharonKR/',
  resumePdfUrl: '/assets/aistudio/Ketrolin_Sharon_resume_2092bf3e.pdf',
  resumeFileName: 'Ketrolin_Sharon_KR_Resume.pdf',
};

export const HERO_ARTWORK = {
  src: '/src/assets/images/hero_glass_sculpture_1797659045704.jpg',
  alt: 'Translucent fluted frosted glass arches refracting dusty rose and champagne light in a deep burgundy space',
};

export const PROFILE_PHOTO = {
  src: '/assets/aistudio/Formal_sharon_863aaaac.png',
  alt: 'Formal studio portrait of Ketrolin Sharon K R',
};

export const CHAPTERS: ChapterNavMeta[] = [
  { id: 'chapter-01', index: '01', shortLabel: 'Intro', title: 'The First Impression' },
  { id: 'chapter-02', index: '02', shortLabel: 'Story', title: 'The Story Begins' },
  { id: 'chapter-03', index: '03', shortLabel: 'Skills', title: 'My Technical Universe' },
  { id: 'chapter-04', index: '04', shortLabel: 'Projects', title: "Things I've Built" },
  { id: 'chapter-05', index: '05', shortLabel: 'Milestones', title: 'The Milestones' },
  { id: 'chapter-06', index: '06', shortLabel: 'Beyond', title: 'Beyond the Code' },
  { id: 'chapter-07', index: '07', shortLabel: 'Next', title: 'The Next Chapter' },
];

export const TOP_NAV_LINKS = [
  { id: 'chapter-02', label: 'Story' },
  { id: 'chapter-03', label: 'Skills' },
  { id: 'chapter-04', label: 'Projects' },
  { id: 'chapter-05', label: 'Milestones' },
  { id: 'chapter-07', label: 'Contact' },
] as const;

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: 'foundation',
    index: '01',
    period: '2021–2023',
    title: 'Building My Foundation',
    institution: 'Sacred Heart Matriculation Higher Secondary School, Padanthalumoodu',
    points: [
      'Completed school education (SSLC: 2021 — Pass).',
      'Achieved 96% in HSC in 2023.',
      'Developed the academic foundation that led me towards engineering.',
    ],
  },
  {
    id: 'technology',
    index: '02',
    period: '2023–2027',
    title: 'Entering the World of Technology',
    institution: 'Thiagarajar College of Engineering, Madurai',
    points: [
      'Pursuing B.Tech in Information Technology.',
      'Current CGPA: 8.18.',
      'Exploring programming, computer science fundamentals, databases, and software development.',
    ],
  },
  {
    id: 'exploring',
    index: '03',
    period: 'Ongoing',
    title: 'Exploring Development',
    points: [
      'Growing interest in frontend development and crafting responsive interfaces.',
      'Practicing structured problem solving using Java and core CS fundamentals.',
      'Learning how interactive web applications connect thoughtful design with clean logic.',
    ],
  },
  {
    id: 'building',
    index: '04',
    period: 'Applied Learning',
    title: 'Turning Learning into Projects',
    points: [
      'Aura Music — Music Streaming Web Application.',
      'Elphida — Collaborative E-learning Web Application.',
      'E-commerce Web Application built during my internship at Brassy Technologies.',
    ],
  },
];

export const PERSONAL_PHILOSOPHY =
  'Learning becomes meaningful when you turn what you know into something you can build, test, and improve.';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    shortLabel: 'Languages',
    relatedIds: ['databases', 'core-cs', 'ai-ml'],
    items: [
      { name: 'Java', context: 'Listed skill & problem solving', kind: 'listed' },
      { name: 'Python', context: 'Used across AI/ML, CV & game AI projects', kind: 'project' },
      { name: 'SQL', context: 'Listed skill', kind: 'listed' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Development',
    shortLabel: 'Frontend',
    note: 'Only confirmed skills are listed here.',
    relatedIds: ['backend', 'cloud-auth', 'tools'],
    items: [
      { name: 'React.js', context: 'Listed skill · Used across web projects', kind: 'listed' },
      { name: 'Bootstrap', context: 'Listed skill', kind: 'listed' },
      { name: 'GSAP', context: 'UI animations (Brassy internship)', kind: 'project' },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend Development',
    shortLabel: 'Backend',
    note: 'Used in the Elphida project.',
    relatedIds: ['frontend', 'databases', 'cloud-auth'],
    items: [
      { name: 'Node.js', context: 'Used in Elphida', kind: 'project' },
      { name: 'Express.js', context: 'Used in Elphida', kind: 'project' },
      { name: 'REST APIs', context: 'Backend integration (Elphida)', kind: 'project' },
    ],
  },
  {
    id: 'ai-ml',
    index: '04',
    title: 'AI, ML & Computer Vision',
    shortLabel: 'AI / ML',
    note: 'Applied across BEC detection, object detection, and traffic prediction.',
    relatedIds: ['languages', 'algorithms', 'core-cs'],
    items: [
      { name: 'Scikit-learn & XGBoost', context: 'Hybrid BEC classification', kind: 'project' },
      { name: 'Isolation Forest & Autoencoder', context: 'Behavioral anomaly detection', kind: 'project' },
      { name: 'YOLOv8 & OpenCV', context: 'Real-time object detection', kind: 'project' },
      { name: 'Tesseract OCR & NumPy', context: 'Attachment text & array processing', kind: 'project' },
    ],
  },
  {
    id: 'algorithms',
    index: '05',
    title: 'Algorithms & App Frameworks',
    shortLabel: 'Algorithms',
    note: 'Used in Snake AI strategies and interactive ML demos.',
    relatedIds: ['ai-ml', 'languages', 'core-cs'],
    items: [
      { name: 'A* & BFS Search', context: 'Survival AI pathfinding & safety', kind: 'project' },
      { name: 'Hamiltonian Cycle & Manhattan', context: 'Systematic & greedy AI modes', kind: 'project' },
      { name: 'Pygame', context: 'Snake AI game visualization', kind: 'project' },
      { name: 'Streamlit', context: 'Object detection web interface', kind: 'project' },
    ],
  },
  {
    id: 'databases',
    index: '06',
    title: 'Databases',
    shortLabel: 'Databases',
    relatedIds: ['languages', 'backend', 'cloud-auth'],
    items: [
      { name: 'Oracle SQL', context: 'Listed skill', kind: 'listed' },
      { name: 'MongoDB', context: 'Used in Elphida', kind: 'project' },
      { name: 'Cloud Firestore', context: 'Used in Aura Music', kind: 'project' },
    ],
  },
  {
    id: 'cloud-auth',
    index: '07',
    title: 'Authentication & Cloud',
    shortLabel: 'Auth & Cloud',
    relatedIds: ['frontend', 'backend', 'databases'],
    items: [
      { name: 'Firebase Authentication', context: 'Used in Aura Music', kind: 'project' },
      { name: 'Firebase Hosting', context: 'Used in Aura Music', kind: 'project' },
      { name: 'Auth0', context: 'Listed skill', kind: 'listed' },
      { name: 'JWT Authentication', context: 'Used in Elphida', kind: 'project' },
    ],
  },
  {
    id: 'tools',
    index: '08',
    title: 'Tools & Platforms',
    shortLabel: 'Tools',
    note: 'GitHub, Vercel, and Render reflect project workflow and deployment experience.',
    relatedIds: ['frontend', 'backend', 'core-cs'],
    items: [
      { name: 'Visual Studio Code', context: 'Development environment', kind: 'listed' },
      { name: 'Google Colab', context: 'Notebook environment', kind: 'listed' },
      { name: 'GitHub', context: 'Project workflow & CI/CD', kind: 'workflow' },
      { name: 'Vercel & Render', context: 'Deployment (Elphida)', kind: 'workflow' },
    ],
  },
  {
    id: 'core-cs',
    index: '09',
    title: 'Core Computer Science Interests',
    shortLabel: 'Core CS',
    relatedIds: ['languages', 'ai-ml', 'algorithms'],
    items: [
      { name: 'Object-Oriented Programming', context: 'Area of interest', kind: 'interest' },
      { name: 'Database Management Systems', context: 'Area of interest', kind: 'interest' },
      { name: 'Problem Solving', context: 'Area of interest', kind: 'interest' },
      { name: 'Java Programming', context: 'Area of interest', kind: 'interest' },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'elphida',
    index: '01',
    title: 'Elphida',
    subtitle: 'E-learning Web Application',
    category: 'Full-Stack Web',
    domain: 'web',
    date: 'June 2025',
    type: 'Team Project',
    description:
      'Elphida is a collaborative e-learning platform designed to make online studying more interactive through real-time study rooms and a responsive web experience.',
    problem:
      'Create a collaborative study environment where learners can interact and study together.',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'JWT',
      'REST APIs',
      'Vercel',
      'Render',
    ],
    contributions: [
      'Developed a full-stack collaborative study platform.',
      'Implemented JWT-based authentication.',
      'Built REST APIs using Node.js and Express.js.',
      'Integrated MongoDB for data storage.',
      'Implemented real-time study rooms using Socket.IO.',
      'Developed a responsive user interface.',
      'Deployed using Vercel and Render with GitHub CI/CD.',
    ],
    keyFeatures: [
      'Real-time collaborative study rooms',
      'JWT-secured user authentication',
      'RESTful backend architecture with MongoDB',
      'Responsive multi-device web experience',
    ],
    mockupKey: 'elphida',
    mockupCaption: 'Illustrative UI Mockup — Real-time study room concept (not an actual screenshot)',
    fallbackImageSrc: '/src/assets/images/project_plate_web_1797659043827.jpg',
    fallbackImageAlt: 'Translucent deep wine and rose glass planes representing collaborative layers',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'aura-music',
    index: '02',
    title: 'Aura Music',
    subtitle: 'Music Streaming Web Application',
    category: 'Web Application | Firebase',
    domain: 'web',
    date: 'January 2025',
    type: 'Team Project',
    description:
      'Aura Music is a Firebase-based music streaming application that provides secure user authentication, dynamic music browsing, and seamless audio playback.',
    problem:
      'Create a music streaming experience that makes discovering and listening to music convenient.',
    stack: [
      'React.js',
      'Firebase Authentication',
      'Firebase Hosting',
      'Cloud Firestore',
      'Audio API',
    ],
    contributions: [
      'Developed a music streaming web application.',
      'Integrated Firebase Authentication.',
      'Used Cloud Firestore.',
      'Implemented dynamic music browsing.',
      'Integrated a music API to fetch songs.',
      'Provided audio playback using browser audio capabilities.',
      'Used Firebase Hosting for deployment.',
    ],
    keyFeatures: [
      'Secure Firebase Authentication sign-in',
      'Dynamic song discovery & Cloud Firestore integration',
      'Browser-native Audio API playback controls',
      'Hosted on Firebase Hosting',
    ],
    mockupKey: 'aura',
    mockupCaption: 'Illustrative UI Mockup — Interactive audio player concept (not an actual screenshot)',
    fallbackImageSrc: '/src/assets/images/project_plate_interface_1797659045527.jpg',
    fallbackImageAlt: 'Curved frosted optical glass prisms refracting pink and champagne light',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'ecommerce-internship',
    index: '03',
    title: 'E-Commerce Web Application',
    subtitle: 'Professional Internship Project',
    category: 'Frontend | E-Commerce',
    domain: 'web',
    date: 'June 2025',
    type: 'Internship Project',
    organization: 'Brassy Technologies, Tirunelveli',
    role: 'Student Intern',
    description:
      'During my internship at Brassy Technologies, I built an e-commerce web application with product discovery, shopping features, and an improved user interface.',
    problem:
      'Build a cohesive shopping interface supporting intuitive product discovery, cart and wishlist management, and instant receipt generation.',
    stack: ['jsPDF', 'GSAP', 'Frontend UI Modules'],
    stackNote: 'Only confirmed technologies are listed; backend stack is intentionally omitted.',
    contributions: [
      'Implemented product listing.',
      'Developed product search functionality.',
      'Implemented category-based filters.',
      'Built cart and wishlist modules.',
      'Integrated dynamic PDF receipt generation using jsPDF.',
      'Enhanced the interface with smooth animations using GSAP.',
    ],
    keyFeatures: [
      'Product listing, search & category-based filtering',
      'Interactive shopping cart & wishlist flows',
      'Dynamic PDF receipt generation via jsPDF',
      'Smooth UI animations powered by GSAP',
    ],
    mockupKey: 'ecommerce',
    mockupCaption: 'Illustrative UI Mockup — Interactive storefront preview (not an actual screenshot)',
    fallbackImageSrc: '/src/assets/images/project_plate_system_1797659045506.jpg',
    fallbackImageAlt: 'Interlocking dark wine glass monoliths and frosted rose planes',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'bec-detection',
    index: '04',
    title: 'Hybrid AI-Based BEC Detection System',
    subtitle: 'Email Content & Behavioral Anomaly Detection',
    category: 'AI/ML | Cybersecurity',
    domain: 'ai-ml',
    type: 'Team Project',
    teamSize: 'Team of 3',
    description:
      'Developed a hybrid machine learning system to detect Business Email Compromise attacks by combining email content classification with behavioral anomaly detection.',
    problem:
      'Identify subtle Business Email Compromise threats—including text hidden in image attachments—that single-model email filters can miss.',
    stack: [
      'Python',
      'Scikit-learn',
      'XGBoost',
      'Isolation Forest',
      'Denoising Autoencoder',
      'Tesseract OCR',
    ],
    contributions: [
      'Combined Logistic Regression and XGBoost with Isolation Forest and Denoising Autoencoder.',
      'Integrated Tesseract OCR to analyze text embedded in image-based attachments.',
      'Developed a Hybrid Threat Score combining content and behavioral signals.',
      'Logistic Regression achieved 95.77% accuracy on the reported evaluation.',
    ],
    keyFeatures: [
      'Hybrid content classification & behavioral anomaly detection',
      'Tesseract OCR scanning for image-based email attachments',
      'Unified Hybrid Threat Score combining multiple detection signals',
      '95.77% reported evaluation accuracy with Logistic Regression',
    ],
    mockupKey: 'bec',
    mockupCaption: 'Illustrative UI Mockup — Threat analysis dashboard concept (not an actual screenshot)',
    fallbackImageSrc: '/src/assets/images/project_plate_system_1797659045506.jpg',
    fallbackImageAlt: 'Interlocking glass security planes representing layered threat detection',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'object-detection',
    index: '05',
    title: 'Real-Time Object Detection System',
    subtitle: 'Interactive YOLOv8 Vision Application',
    category: 'Deep Learning | Computer Vision',
    domain: 'ai-ml',
    type: 'Team Project',
    teamSize: 'Team of 2',
    description:
      'Built an interactive object detection application using YOLOv8 that identifies objects in uploaded images and displays annotated results.',
    problem:
      'Make multi-class object detection approachable by pairing YOLOv8 inference with instant visual annotations, summary metrics, and downloadable outputs.',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'NumPy', 'Streamlit'],
    contributions: [
      'Integrated YOLOv8 to detect 80+ object classes in uploaded images.',
      'Rendered annotated bounding boxes, labels, and confidence scores.',
      'Displayed inference time, average confidence, and total object count.',
      'Added downloadable annotated image export in the Streamlit app.',
    ],
    keyFeatures: [
      'Detects 80+ object classes',
      'Bounding boxes, labels, and confidence scores',
      'Inference time, average confidence, and object count readout',
      'Downloadable annotated image results',
    ],
    mockupKey: 'object-detection',
    mockupCaption: 'Illustrative UI Mockup — Bounding-box detection canvas concept (not an actual screenshot)',
    fallbackImageSrc: '/src/assets/images/project_plate_interface_1797659045527.jpg',
    fallbackImageAlt: 'Layered optical glass planes refracting light like computer vision filters',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'snake-ai',
    index: '06',
    title: 'Snake Game with Three AI Strategies',
    subtitle: 'Comparative Automated Decision-Making',
    category: 'AI | Algorithms | Game Development',
    domain: 'algorithms',
    type: 'Team Project',
    teamSize: 'Team of 2',
    description:
      'Developed a Snake game featuring three AI strategies to compare different approaches to automated decision-making.',
    problem:
      'Visually demonstrate how greedy, systematic, and safety-aware pathfinding algorithms behave under identical game constraints.',
    stack: [
      'Python',
      'Pygame',
      'A*',
      'BFS',
      'Manhattan Distance',
      'Hamiltonian Cycle',
    ],
    contributions: [
      'Implemented Greedy AI using Manhattan distance to chase food directly.',
      'Built Hamiltonian AI following a precomputed cycle for systematic navigation.',
      'Designed Survival AI combining A* pathfinding with BFS safety checks.',
      'Created visual comparisons across greedy, systematic, and safety-aware modes.',
    ],
    keyFeatures: [
      'Greedy AI driven by Manhattan distance heuristics',
      'Hamiltonian AI using a precomputed safe cycle',
      'Survival AI pairing A* pathfinding with BFS safety checks',
      'Clear side-by-side insight into strategy trade-offs',
    ],
    mockupKey: 'snake-ai',
    mockupCaption: 'Illustrative UI Mockup — Interactive grid comparison concept (not an actual screenshot)',
    fallbackImageSrc: '/src/assets/images/project_plate_creative_1797659048068.jpg',
    fallbackImageAlt: 'Geometric glowing planes representing algorithmic navigation grids',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'smart-traffic',
    index: '07',
    title: 'Smart Traffic Management Prediction',
    subtitle: 'Volume Forecasting & Condition Classification',
    category: 'Machine Learning | Smart Cities',
    domain: 'ai-ml',
    type: 'Team Project',
    teamSize: 'Team of 2',
    description:
      'Developed a machine learning-powered web application that predicts traffic volume and classifies traffic conditions into Low, Medium, and High categories.',
    problem:
      'Translate historical traffic features into clear volume predictions and easy-to-read congestion categories inside a web interface.',
    stack: [
      'Python',
      'Machine Learning',
      'Regression',
      'Classification',
      'Web Development',
    ],
    contributions: [
      'Implemented regression-based traffic volume prediction.',
      'Built classification into Low, Medium, and High traffic categories.',
      'Applied data preprocessing and feature engineering steps.',
      'Integrated the trained machine learning models into a web application.',
    ],
    keyFeatures: [
      'Traffic volume prediction',
      'Three-tier classification: Low, Medium, and High',
      'Data preprocessing and feature engineering pipeline',
      'Web application integration for accessible predictions',
    ],
    mockupKey: 'smart-traffic',
    mockupCaption: 'Illustrative UI Mockup — Traffic prediction dashboard concept (not an actual screenshot)',
    fallbackImageSrc: '/src/assets/images/project_plate_web_1797659043827.jpg',
    fallbackImageAlt: 'Translucent layered planes representing urban traffic flow patterns',
    repoUrl: '',
    liveUrl: '',
  },
];

export const MILESTONES: MilestoneEntry[] = [
  {
    id: 'tce-degree',
    index: '01',
    category: 'Academic Journey',
    period: '2023–2027',
    title: 'B.Tech in Information Technology',
    organization: 'Thiagarajar College of Engineering',
    location: 'Madurai, Tamil Nadu',
    highlight: 'CGPA: 8.18',
    details: [
      'Exploring core computer science, OOP, DBMS, and Java problem solving.',
      'Applying coursework through collaborative full-stack and frontend projects.',
    ],
  },
  {
    id: 'school-hsc',
    index: '02',
    category: 'Academic Achievement',
    period: '2023',
    title: 'Higher Secondary Certificate (HSC)',
    organization: 'Sacred Heart Matriculation Higher Secondary School',
    location: 'Padanthalumoodu, Tamil Nadu',
    highlight: 'HSC: 96% · SSLC: 2021',
    details: [
      'Achieved 96% in HSC examinations in 2023.',
      'Completed SSLC in 2021, building the discipline for engineering studies.',
    ],
  },
  {
    id: 'nptel-iiot',
    index: '03',
    category: 'Certification',
    period: 'August–October 2025',
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    organization: 'NPTEL',
    highlight: 'Verified Course Certification',
    details: [
      'Completed the NPTEL certification program spanning Industry 4.0 and Industrial IoT foundations.',
    ],
  },
  {
    id: 'ncc-corp',
    index: '04',
    category: 'NCC Achievement',
    period: '2023–2026',
    title: "NCC 'B' and 'C' Certificates — A Grade",
    organization: 'National Cadet Corps (NCC)',
    highlight: 'Rank: Corporal',
    details: [
      'Served as an NCC Cadet from 2023 to 2026.',
      'Achieved the rank of Corporal through discipline, teamwork, and leadership.',
    ],
  },
  {
    id: 'brassy-intern',
    index: '05',
    category: 'Professional Experience',
    period: 'June 2025',
    title: 'Student Intern',
    organization: 'Brassy Technologies',
    location: 'Tirunelveli, Tamil Nadu',
    highlight: 'E-Commerce Web Application',
    details: [
      'Built product listing, search, category filters, cart, and wishlist modules.',
      'Integrated dynamic PDF receipt generation using jsPDF and interface animations with GSAP.',
    ],
  },
];

export const STRENGTH_THEMES: StrengthTheme[] = [
  {
    id: 'discipline',
    index: '01',
    title: 'Discipline & Consistency',
    source: 'Developed through NCC',
    description:
      'Showing up prepared, staying steady under pressure, and committing to long-term improvement.',
  },
  {
    id: 'teamwork',
    index: '02',
    title: 'Teamwork & Communication',
    source: 'Team projects & NCC activities',
    description:
      'Sharing responsibilities openly, listening closely, and aligning around a common outcome.',
  },
  {
    id: 'leadership',
    index: '03',
    title: 'Leadership Experience',
    source: 'NCC Corporal',
    description:
      'Guiding peers with clarity and accountability while continuing to lead by example.',
  },
  {
    id: 'curiosity',
    index: '04',
    title: 'Willingness to Learn',
    source: 'Project development',
    description:
      'Embracing unfamiliar tools through hands-on experimentation, testing, and iteration.',
  },
  {
    id: 'problem-solving',
    index: '05',
    title: 'Problem-Solving Mindset',
    source: 'Java & CS fundamentals',
    description:
      'Breaking complex challenges down into understandable pieces and refining solutions step by step.',
  },
];

export const BEYOND_QUOTES = {
  teamwork: {
    label: 'My Approach to Teamwork',
    quote:
      'I believe good development is not only about writing code. It also involves listening to different perspectives, communicating clearly, sharing responsibilities, and working together to build something meaningful.',
  },
  problemSolving: {
    label: 'My Problem-Solving Mindset',
    quote:
      'I enjoy understanding how things work, breaking problems into smaller parts, experimenting with possible solutions, and improving the result.',
  },
};

export const MOTIVATIONS = [
  'Turning ideas into working applications.',
  'Learning technologies through practical implementation.',
  'Solving problems.',
  'Creating user-friendly digital experiences.',
  'Continuously improving my technical skills.',
];

export const PERSONAL_INTERESTS = [
  'Frontend development',
  'Building web applications',
  'Java problem-solving',
  'Exploring technology and new development approaches',
];

export const NEXT_CHAPTER = {
  aspiration:
    'I aspire to grow as a software developer by building meaningful applications, strengthening my technical foundation, collaborating with talented teams, and solving real-world problems.',
  futureExplorations: [
    'Deeper frontend engineering',
    'Advanced React development',
    'Full-stack application architecture',
    'Better software design and problem-solving',
    'Modern web technologies',
  ],
  opportunities: [
    'Software Developer opportunities',
    'Frontend Developer opportunities',
    'Full-Stack Developer opportunities',
    'Graduate and entry-level software engineering roles',
    'Internships and opportunities to learn through real-world development',
  ],
  contactHeadline: "Have an idea? Let's build something meaningful.",
  closingLine: 'Thank you for being part of my journey. This is only the beginning.',
};
