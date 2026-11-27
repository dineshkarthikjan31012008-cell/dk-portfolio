export interface SkillCategory {
  id:
    | 'programming'
    | 'development'
    | 'data-science'
    | 'electronics'
    | 'tools';
  title: string;
  code: string;
  accent: 'cyan' | 'blue' | 'purple';
  summary: string;
  items: string[];
}

export interface NavItem {
  id: string;
  label: string;
}

export const PROFILE = {
  monogram: 'DK',
  displayName: 'DINESH KARTHIK',
  fullName: 'H Dinesh Karthik',
  identityLine: 'ECE STUDENT | DEVELOPER | TECH ENTHUSIAST',
  shortTagline:
    'Electronics & Communication Engineering Student • Python & Software Developer',
  roles: [
    'ECE Student at Sathyabama',
    'Aspiring Software Developer',
    'Python Developer',
  ],
  heroIntro:
    'Electronics and Communication Engineering student at Sathyabama Institute of Science and Technology, Chennai. Exploring software development, Python data analysis, algorithmic problem-solving in C, and electronic circuit design.',
  email: 'dineshkarthikjan31012008@gmail.com',
  githubUrl: 'https://github.com/dineshkarthikjan31012008-cell',
  githubHandle: 'dineshkarthikjan31012008-cell',
  linkedinUrl: 'https://www.linkedin.com/in/h-dinesh-karthik/',
  linkedinHandle: 'in/h-dinesh-karthik',
  location: 'Chennai, Tamil Nadu, India',
  resumePdfFilename: 'H_Dinesh_Karthik_Resume.pdf',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const MARQUEE_ITEMS_ROW_ONE = [
  'Python',
  'C Programming',
  'Data Structures',
  'Algorithms',
  'Pandas',
  'NumPy',
  'Matplotlib',
  'Seaborn',
];

export const MARQUEE_ITEMS_ROW_TWO = [
  'Electronic Circuits',
  'Analog Electronics',
  'Circuit Design',
  'Circuit Simulation',
  'LeetCode Practice',
  'Git & GitHub',
  'Visual Studio Code',
  'Jupyter Notebook',
];

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am H Dinesh Karthik, an Electronics and Communication Engineering (ECE) student at Sathyabama Institute of Science and Technology in Chennai, India. My learning sits at the intersection of electronics engineering principles and modern software development.',
    'Alongside foundational coursework in electronic circuits, analog electronics, and circuit simulation, I build programming fluency in C and Python. I apply Python data libraries—including Pandas, NumPy, Matplotlib, and Seaborn—to clean datasets, explore patterns, and visualize structured metrics.',
    'With a focus on continuous improvement, I practice data structures and algorithms regularly on LeetCode and explore how software engineering complements electronics and emerging technologies.',
  ],
  pillars: [
    {
      title: 'Electronics & Embedded Systems',
      description:
        'Studying electronic circuits, analog electronics, circuit design, and electronic circuit simulation to understand hardware systems.',
      accent: 'cyan' as const,
      tag: 'CORE // ECE',
    },
    {
      title: 'Python & Data Science',
      description:
        'Working with Pandas, NumPy, Matplotlib, Seaborn, and Jupyter Notebooks for exploratory data processing and visual analysis.',
      accent: 'blue' as const,
      tag: 'CORE // DATA',
    },
    {
      title: 'Software & Problem Solving',
      description:
        'Building algorithmic discipline through C, Python, data structures, and structured LeetCode problem-solving.',
      accent: 'purple' as const,
      tag: 'CORE // DSA',
    },
  ],
};

export const EDUCATION = {
  institution: 'Sathyabama Institute of Science and Technology',
  department: 'Electronics and Communication Engineering (ECE)',
  location: 'Chennai, Tamil Nadu, India',
  status: 'Undergraduate Student',
  focusAreas: [
    'Electronic Circuits & Analog Electronics',
    'Circuit Design & Electronic Circuit Simulation',
    'Embedded-System Concepts',
    'Programming in C & Python',
    'Data Structures & Algorithms',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    code: 'MOD // 01',
    accent: 'cyan',
    summary: 'Core procedural and high-level languages for systems and data workflows.',
    items: ['C', 'Python'],
  },
  {
    id: 'development',
    title: 'Development',
    code: 'MOD // 02',
    accent: 'blue',
    summary: 'Algorithmic problem solving, structured codebases, and collaborative version control.',
    items: [
      'Data Structures',
      'Algorithms',
      'Problem Solving',
      'LeetCode Practice',
      'Git',
      'GitHub',
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    code: 'MOD // 03',
    accent: 'purple',
    summary: 'Python scientific computing, dataframe pipelines, and exploratory plotting.',
    items: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Data Analysis',
      'Jupyter Notebook',
    ],
  },
  {
    id: 'electronics',
    title: 'Electronics and Embedded Systems',
    code: 'MOD // 04',
    accent: 'cyan',
    summary: 'Circuit analysis, analog systems, schematic design, and simulation.',
    items: [
      'Electronic Circuits',
      'Analog Electronics',
      'Circuit Design',
      'Electronic Circuit Simulation',
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Technologies',
    code: 'MOD // 05',
    accent: 'blue',
    summary: 'Everyday coding editors, interactive notebooks, and repository tooling.',
    items: ['Visual Studio Code', 'Python IDLE', 'Git', 'GitHub', 'Jupyter Notebook'],
  },
];

export const INTERNSHIP = {
  role: 'Data Science Intern',
  organization: 'Big Bucks Innovation Pvt Ltd',
  mentor: 'Mr. Balaji Arumugam',
  highlights: [
    'Gained hands-on data analysis learning experience in an applied industry mentorship environment.',
    'Implemented Python-based data processing workflows for inspecting, cleaning, and organizing structured datasets.',
    'Applied Pandas and data visualization techniques to examine trends and summarize findings clearly.',
    'Conducted sports dataset analysis practice to strengthen exploratory reasoning and analytical discipline.',
  ],
  tags: [
    'Python',
    'Pandas',
    'Data Visualization',
    'Data Processing',
    'Sports Dataset Analysis',
  ],
};
