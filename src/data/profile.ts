export interface SkillCategory {
  id: 'programming' | 'data-science' | 'electronics' | 'computer-science' | 'tools';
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
  fullName: 'H Dinesh Karthik',
  shortTagline: 'Electronics & Communication Engineering Student • Python & Data Science Enthusiast',
  roles: [
    'ECE Student at Sathyabama',
    'Aspiring Software Developer',
    'Python Developer',
  ],
  heroIntro:
    'Undergraduate in Electronics and Communication Engineering at Sathyabama Institute of Science and Technology, Chennai. Building a strong foundation across Python development, structured data analysis, core data structures and algorithms, and electronic circuit design.',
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
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am H Dinesh Karthik, an Electronics and Communication Engineering (ECE) student at Sathyabama Institute of Science and Technology in Chennai, India. My academic journey bridges hardware-oriented engineering concepts with practical software development.',
    'Alongside my core studies in electronic circuits, analog electronics, and circuit simulation, I actively cultivate programming fluency in C and Python. I enjoy working with data analysis tools—including Pandas, NumPy, Matplotlib, and Seaborn—to inspect datasets, uncover clear patterns, and translate raw records into structured insights.',
    'Driven by continuous learning and methodical problem-solving, I practice data structures and algorithms regularly on LeetCode and explore how software engineering principles complement electronics and embedded-system concepts.',
  ],
  pillars: [
    {
      title: 'Electronics & Embedded Foundations',
      description:
        'Studying electronic circuits, analog electronics, circuit design, and circuit simulation to understand signal behavior and hardware-level systems.',
      accent: 'cyan' as const,
    },
    {
      title: 'Python & Data Analysis',
      description:
        'Applying Python with Pandas, NumPy, Matplotlib, and Seaborn for data processing, exploratory analysis, and clean visual interpretation.',
      accent: 'blue' as const,
    },
    {
      title: 'Software & Problem Solving',
      description:
        'Strengthening core computer science fundamentals in C, Python, data structures, and algorithms through consistent LeetCode practice.',
      accent: 'purple' as const,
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
    summary: 'Core procedural and object-oriented programming languages.',
    items: ['C', 'Python'],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    code: 'MOD // 02',
    accent: 'blue',
    summary: 'Python ecosystem for data processing, exploration, and visualization.',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Data Analysis'],
  },
  {
    id: 'electronics',
    title: 'Electronics',
    code: 'MOD // 03',
    accent: 'purple',
    summary: 'Hardware analysis, analog principles, and circuit simulation.',
    items: [
      'Electronic Circuits',
      'Analog Electronics',
      'Circuit Design',
      'Electronic Circuit Simulation',
    ],
  },
  {
    id: 'computer-science',
    title: 'Computer Science',
    code: 'MOD // 04',
    accent: 'cyan',
    summary: 'Algorithmic thinking and structured coding practice.',
    items: [
      'Data Structures',
      'Algorithms',
      'Problem Solving',
      'LeetCode Practice',
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Platforms',
    code: 'MOD // 05',
    accent: 'blue',
    summary: 'Version control and everyday development environments.',
    items: ['Git', 'GitHub', 'Python IDLE', 'Visual Studio Code'],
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
  tags: ['Python', 'Pandas', 'Data Visualization', 'Data Processing', 'Sports Dataset Analysis'],
};
