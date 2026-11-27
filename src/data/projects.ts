export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  repoName: string;
  subtitle: string;
  shortDescription: string;
  detailedSummary: string;
  technologies: string[];
  repoUrl: string;
  statusLabel: string;
  highlights: string[];
  filesObserved: string[];
  visualTheme: 'football' | 'python' | 'c-dsa' | 'jarvis';
  accent: 'cyan' | 'blue' | 'purple';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'python-data-notebooks',
    code: 'PRJ // 01',
    title: 'Python Data Analysis & IPL Notebooks',
    repoName: 'Python',
    subtitle: 'Exploratory Sports Analytics & Scientific Computing',
    shortDescription:
      'Jupyter Notebook workspace exploring IPL player statistics with Pandas, NumPy, Matplotlib, and Seaborn alongside foundational NumPy and DataFrame workflows.',
    detailedSummary:
      'Contains executable Jupyter Notebooks built around structured tabular inspection and statistical plotting. Python_ipl_Dataset.ipynb analyzes IPL_Player_Stats.csv using head/tail/describe profiling and visualizes player runs, strike rates, wickets, and correlation matrices via line plots, scatter plots, bar charts, histograms, count plots, and heatmaps. intern.ipynb documents NumPy multi-dimensional array indexing, splitting, sorting, linear algebra statistics, and Pandas Series/DataFrame construction.',
    technologies: ['Python', 'Jupyter Notebook', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    repoUrl: 'https://github.com/dineshkarthikjan31012008-cell/Python',
    statusLabel: 'Jupyter Notebooks',
    highlights: [
      'IPL player statistics exploration (Runs, Matches, Wickets, Strike Rate, Role)',
      'Multi-chart Seaborn & Matplotlib plotting (Line, Scatter, Bar, Histogram, Heatmap)',
      'NumPy array reshaping, statistical measures (mean, median, std, var), and Pandas DataFrames',
    ],
    filesObserved: ['Python_ipl_Dataset.ipynb', 'intern.ipynb'],
    visualTheme: 'python',
    accent: 'cyan',
  },
  {
    id: 'c-programming-dsa',
    code: 'PRJ // 02',
    title: 'C Programming & LeetCode DSA',
    repoName: 'C-Programming',
    subtitle: 'Algorithmic Problem Solving & Core C Fundamentals',
    shortDescription:
      'Structured C programming repository covering algorithmic LeetCode solutions, placement practice exercises, and foundational data structures.',
    detailedSummary:
      'Dedicated C problem-solving codebase focused on building core algorithmic reasoning and memory-level fluency. Covers C basics, conditionals, loops, arrays, strings, functions, pointers, data structures, and curated LeetCode solutions.',
    technologies: ['C', 'Data Structures', 'Algorithms', 'LeetCode', 'Problem Solving'],
    repoUrl: 'https://github.com/dineshkarthikjan31012008-cell/C-Programming',
    statusLabel: 'Active Codebase',
    highlights: [
      '0007 — Reverse Integer & 0009 — Palindrome Number',
      '0231 — Power of Two & 1342 — Number of Steps to Reduce a Number to Zero',
      '1295 — Find Numbers with Even Number of Digits & Placement Practice',
    ],
    filesObserved: [
      'README.md',
      'LeetCode/0007_Reverse Integer',
      'LeetCode/0009_palindrome_number.c',
      'LeetCode/0231_power_of_two.c',
      'LeetCode/1295_find_numbers_with_even_number_of_digits.c',
      'LeetCode/1342_number_of_steps.c',
      'Placement/Placement',
    ],
    visualTheme: 'c-dsa',
    accent: 'blue',
  },
  {
    id: 'football-data-analysis',
    code: 'PRJ // 03',
    title: 'Football Data Analysis',
    repoName: 'Football-Data-Analysis-',
    subtitle: 'Sports Dataset Pipeline & Visualization Track',
    shortDescription:
      'Dedicated repository initialized for football data analysis using Python, Pandas, Matplotlib, and Seaborn.',
    detailedSummary:
      'Repository created as part of sports analytics practice to explore match metrics, team comparisons, and player performance distributions using Python data-science libraries. Repository workspace is currently initialized on GitHub ahead of notebook uploads.',
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    repoUrl: 'https://github.com/dineshkarthikjan31012008-cell/Football-Data-Analysis-',
    statusLabel: 'Repository Initialized',
    highlights: [
      'Target stack configured for Pandas dataframe cleaning and aggregation',
      'Designed around Matplotlib and Seaborn visual exploration of sports datasets',
      'Directly aligned with sports dataset analysis practice during internship learning',
    ],
    filesObserved: ['Repository initialized on GitHub (awaiting initial file push)'],
    visualTheme: 'football',
    accent: 'purple',
  },
  {
    id: 'jarvis-assistant',
    code: 'PRJ // 04',
    title: 'JARVIS',
    repoName: 'JARVIS',
    subtitle: 'Personal Assistant & Automation Exploration',
    shortDescription:
      'GitHub repository initialized for building and organizing future personal assistant automation workflows.',
    detailedSummary:
      'Workspace initialized under GitHub for exploring modular automation utilities and assistant scripting concepts. Currently an empty repository scaffold awaiting initial code commits.',
    technologies: ['Python', 'Automation Concept'],
    repoUrl: 'https://github.com/dineshkarthikjan31012008-cell/JARVIS',
    statusLabel: 'Repository Initialized',
    highlights: [
      'Modular repository reserved for future Python utility and assistant scripts',
      'No fabricated features or claims—cleanly tracked on GitHub',
    ],
    filesObserved: ['Repository initialized on GitHub (awaiting initial commit)'],
    visualTheme: 'jarvis',
    accent: 'cyan',
  },
];
