export type ProjectCategory = 'all' | 'hardware' | 'software';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  role: string;
  summary: string;
  problem?: string;
  highlights: string[];
  stack: string[];
  hasSimulator?: boolean;
  diagramType: 'vehicle-intrusion' | 'dc-motor' | 'resume-eval' | 'cyber-portal';
}

export interface CertificationItem {
  title: string;
  issuer: string;
  detail: string;
  period?: string;
  highlightMetric?: string;
}

export interface StrengthItem {
  title: string;
  description: string;
}

export const PROFILE = {
  name: 'Hariprasanth S',
  degree: 'B.E. Electronics and Communication Engineering',
  period: '2025–2029',
  college: 'M. Kumarasamy College of Engineering, Karur',
  collegeShort: 'MKCE, Karur',
  location: 'Coimbatore, Tamil Nadu, India',
  roleLine: 'ECE Student · Aspiring Embedded Systems & Semiconductor Engineer',
  stackLine: 'Python · Java · React · Electronics & Code',
  availability: 'Open to internships, engineering projects, and technical conversations',
  lead: 'I am an optimistic and motivated Electronics and Communication Engineering student at M. Kumarasamy College of Engineering, focused on turning core circuit concepts and software into practical systems that work reliably.',
  email: 'prasanthhariak@gmail.com',
  phoneDisplay: '+91 8807897605',
  phoneHref: '+918807897605',
  linkedinUrl: 'https://www.linkedin.com/in/hariprasanth-s-460444380',
  linkedinLabel: 'linkedin.com/in/hariprasanth-s',
  portraitSrc: '/assets/portrait.webp',
  portraitAlt: 'Portrait of Hariprasanth S in a black suit and glasses',
};

export const PROOF_METRICS = [
  {
    value: '87%',
    label: 'NPTEL Cloud Computing',
    detail: 'Elite + Silver · IIT Kharagpur',
  },
  {
    value: '4',
    label: 'Engineering Projects',
    detail: 'Hardware, Embedded & Software',
  },
  {
    value: '6',
    label: 'Certifications',
    detail: 'IIT Kharagpur, Code Galatta, UNICEF',
  },
  {
    value: '2025–2029',
    label: 'B.E. ECE Cohort',
    detail: 'M. Kumarasamy College of Engineering',
  },
];

export const MARQUEE_ITEMS = [
  'Embedded Systems',
  'Semiconductors',
  'Analog & Digital',
  'Signals and Systems',
  'Python',
  'Java',
  'React',
  'Flask',
];

export const ABOUT_PARAGRAPHS = [
  "I'm Hariprasanth S, an Electronics and Communication Engineering student (2025–2029) at M. Kumarasamy College of Engineering, working toward a career in embedded systems, semiconductors, and software engineering.",
  'I enjoy learning, communicating clearly, taking responsibility, and approaching unfamiliar technical challenges with a structured problem-solving mindset.',
  'My focus areas also extend to IT support, cybersecurity, networking, and business growth consulting. I value leadership, teamwork, and continuous growth through real hands-on building.',
];

export const ABOUT_HIGHLIGHTS = [
  'Analog DC motor monitoring and protection circuit (team of four) tracking current and voltage with LED, buzzer, and trip control',
  'AI-assisted resume evaluation in Java benchmarked against industry skill requirements',
  'Web software projects in React and Flask, including a cyber security complaint portal',
];

export const STRENGTHS: StrengthItem[] = [
  {
    title: 'Positive Mindset',
    description: 'Approaching technical challenges with optimism, patience, and a consistent willingness to learn.',
  },
  {
    title: 'Leadership',
    description: 'Taking initiative, coordinating across team members, and driving shared engineering goals to completion.',
  },
  {
    title: 'Problem-Solving',
    description: 'Breaking unfamiliar problems down logically and testing practical, reliable solutions.',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Electronics & Core ECE',
    description: 'Foundational circuit analysis, logic design, and signal fundamentals.',
    skills: ['Analog Electronics', 'Digital Electronics', 'Signals and Systems'],
  },
  {
    title: 'Software & Web Development',
    description: 'Programming languages, data structures, and full-stack application building.',
    skills: ['Python', 'Java', 'Data Structures', 'React', 'Flask'],
  },
  {
    title: 'Professional Foundations',
    description: 'Interpersonal and execution skills developed through coursework and team projects.',
    skills: ['Leadership', 'Problem-Solving', 'Communication', 'Teamwork & Collaboration'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vehicle-intrusion',
    index: '01',
    title: 'Confidence-Scored Multi-Sensor Vehicle Intrusion Detection and Alert System',
    shortTitle: 'Vehicle Intrusion Detection System',
    category: 'hardware',
    categoryLabel: 'Embedded Systems',
    role: 'System Architecture & Logic Design',
    summary:
      'Replaces single-trigger car alarms with a weighted multi-sensor confidence score to eliminate false alarms and ensure alerts survive weak cellular signals or power loss.',
    problem:
      'Most car alarms rely on a single vibration sensor, so a cat jumping on the bonnet can trigger them. After repeated false alarms, owners switch the system off, causing it to fail during a real break-in.',
    highlights: [
      'Arduino reads an SW-420 vibration sensor and a reed switch door sensor; two distinct sensors firing within 5 seconds add a correlation bonus.',
      'High confidence (70+): activates buzzer and LED immediately and sends an SMS alert to the owner via a SIM800L module.',
      'Medium confidence (40–69): holds the alert for 8 seconds; escalates if a second sensor confirms, otherwise dismisses it as a false alarm.',
      'Low confidence (under 40): logs the event quietly without issuing an alert (e.g., incidental animal contact).',
      'Fault tolerance: if SMS dispatch fails, retries 3 times with a louder buzzer, persists an unsent-alert flag in EEPROM, and retries every 60 seconds until delivered.',
    ],
    stack: ['Arduino', 'SW-420', 'Reed Switch', 'SIM800L', 'Buzzer & LED', 'EEPROM'],
    hasSimulator: true,
    diagramType: 'vehicle-intrusion',
  },
  {
    id: 'dc-motor-protection',
    index: '02',
    title: 'Analog DC Motor Monitoring & Protection Circuit',
    shortTitle: 'DC Motor Monitoring Circuit',
    category: 'hardware',
    categoryLabel: 'Analog Electronics',
    role: 'Team of Four',
    summary:
      'An analog monitoring and protection circuit that continuously watches DC motor current and voltage, issues LED and buzzer warnings, and trips the motor when safe operating limits are exceeded.',
    problem:
      'Unmonitored overcurrent or voltage anomalies can overheat windings and damage DC motors before operators notice.',
    highlights: [
      'Continuously monitors motor current and voltage using analog sensing stages.',
      'Triggers immediate visual (LED) and audible (buzzer) warnings when operating thresholds approach limits.',
      'Safely trips the motor supply automatically when fault thresholds are exceeded.',
      'Collaboratively built and validated in a four-member student engineering team.',
    ],
    stack: ['Analog Electronics', 'Current & Voltage Sensing', 'LED & Buzzer Alerts', 'Motor Trip Protection'],
    diagramType: 'dc-motor',
  },
  {
    id: 'resume-evaluation',
    index: '03',
    title: 'AI-Assisted Resume Evaluation',
    shortTitle: 'AI-Assisted Resume Evaluation',
    category: 'software',
    categoryLabel: 'Java Application',
    role: 'Software Development',
    summary:
      'A Java project that evaluates candidate resumes against structured industry skill requirements to surface alignment and technical skill gaps.',
    highlights: [
      'Built in Java to compare resume content against target industry skill sets.',
      'Structures evaluation output around relevant competency requirements for clearer feedback.',
    ],
    stack: ['Java', 'Skill Requirement Analysis'],
    diagramType: 'resume-eval',
  },
  {
    id: 'cyber-security-portal',
    index: '04',
    title: 'Cyber Security Complaint Portal',
    shortTitle: 'Cyber Security Complaint Portal',
    category: 'software',
    categoryLabel: 'Full-Stack Web',
    role: 'React & Flask Project',
    summary:
      'A web application built as part of React and Flask software coursework, focused on structured submission and management of cybersecurity complaints.',
    highlights: [
      'Frontend interface built with React for clear complaint intake and tracking.',
      'Backend service developed using Python and Flask.',
    ],
    stack: ['React', 'Flask', 'Python'],
    diagramType: 'cyber-portal',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Engineering (B.E.)',
  major: 'Electronics and Communication Engineering',
  institution: 'M. Kumarasamy College of Engineering, Karur',
  period: '2025–2029',
  status: 'Currently pursuing',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Cloud Computing (Elite + Silver)',
    issuer: 'NPTEL · IIT Kharagpur',
    detail: '12-week course. Consolidated score 87% (assignments 25/25, proctored exam 61.5/75).',
    period: 'Jul–Oct 2026',
    highlightMetric: '87% Score',
  },
  {
    title: 'Debugging Logic Champion',
    issuer: 'Code Galatta',
    detail: 'Challenge by Cogtis Technologies Pvt Ltd.',
    period: 'Nov 2026',
  },
  {
    title: 'Number Logic Champion',
    issuer: 'Code Galatta',
    detail: 'Challenge by Cogtis Technologies Pvt Ltd.',
    period: 'Nov 2026',
  },
  {
    title: 'Communication Skills',
    issuer: 'Passport to Earning · UNICEF YuWaah',
    detail: 'Completed with a score of 100%.',
    highlightMetric: '100% Score',
  },
  {
    title: 'Bano Job Ready',
    issuer: 'Passport to Earning · UNICEF YuWaah',
    detail: 'Career readiness and workplace fundamentals program.',
  },
  {
    title: 'Corporate Communication Mastery',
    issuer: 'Evoriea Skills',
    detail: 'Program conducted with M. Kumarasamy College of Engineering.',
  },
];
