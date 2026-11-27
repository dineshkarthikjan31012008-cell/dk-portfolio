import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
} from 'docx';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const RESUME_DATA = {
  name: 'H Dinesh Karthik',
  headline:
    'Electronics and Communication Engineering Student | Aspiring Software Developer | Python Developer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'dineshkarthikjan31012008@gmail.com',
  githubUrl: 'https://github.com/dineshkarthikjan31012008-cell',
  githubDisplay: 'github.com/dineshkarthikjan31012008-cell',
  linkedinUrl: 'https://www.linkedin.com/in/h-dinesh-karthik/',
  linkedinDisplay: 'linkedin.com/in/h-dinesh-karthik',
  summary:
    'Electronics and Communication Engineering (ECE) student at Sathyabama Institute of Science and Technology, Chennai, with a focused interest in software development, Python programming, and structured data analysis. Experienced in applying Python, Pandas, NumPy, and visualization libraries to analytical datasets alongside foundational coursework in electronic circuits, analog electronics, circuit simulation, and data structures and algorithms.',
  education: {
    institution: 'Sathyabama Institute of Science and Technology',
    department: 'Department of Electronics and Communication Engineering (ECE)',
    location: 'Chennai, Tamil Nadu, India',
    details: [
      'Core areas of study: Electronic Circuits, Analog Electronics, Circuit Design, Electronic Circuit Simulation, and embedded system concepts.',
      'Software and problem-solving coursework: Programming in C and Python, Data Structures, and Algorithms.',
    ],
  },
  skills: [
    { label: 'Programming', items: ['C', 'Python'] },
    {
      label: 'Data Science',
      items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Data Analysis'],
    },
    {
      label: 'Electronics',
      items: [
        'Electronic Circuits',
        'Analog Electronics',
        'Circuit Design',
        'Electronic Circuit Simulation',
      ],
    },
    {
      label: 'Computer Science',
      items: ['Data Structures', 'Algorithms', 'Problem Solving', 'LeetCode Practice'],
    },
    {
      label: 'Tools & Platforms',
      items: ['Git', 'GitHub', 'Python IDLE', 'Visual Studio Code'],
    },
  ],
  internship: {
    role: 'Data Science Intern',
    organization: 'Big Bucks Innovation Pvt Ltd',
    mentor: 'Mr. Balaji Arumugam',
    bullets: [
      'Completed a structured data analysis learning experience applying Python-based workflows to inspect and process tabular datasets.',
      'Used Pandas and data visualization techniques to clean records, explore patterns, and summarize observations.',
      'Practiced sports dataset analysis to strengthen exploratory reasoning, analytical accuracy, and clear reporting.',
    ],
  },
};

function createSectionHeading(title) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 200, after: 80 },
    border: {
      bottom: {
        color: '1E293B',
        size: 6,
        style: BorderStyle.SINGLE,
      },
    },
    children: [
      new TextRun({
        text: title.toUpperCase(),
        bold: true,
        size: 22,
        font: 'Calibri',
        color: '0F172A',
      }),
    ],
  });
}

async function generateDocx(outputPath) {
  const doc = new Document({
    creator: RESUME_DATA.name,
    title: `${RESUME_DATA.name} - Resume`,
    description: 'ATS-friendly professional resume for H Dinesh Karthik',
    styles: {
      default: {
        document: {
          run: {
            font: 'Calibri',
            size: 21, // 10.5pt
            color: '1E293B',
          },
          paragraph: {
            spacing: { line: 264 },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720, // 0.5 in
              right: 792, // 0.55 in
              bottom: 720,
              left: 792,
            },
          },
        },
        children: [
          // Name
          new Paragraph({
            alignment: AlignmentType.LEFT,
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: RESUME_DATA.name,
                bold: true,
                size: 36, // 18pt
                font: 'Calibri',
                color: '0F172A',
              }),
            ],
          }),
          // Role headline
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: RESUME_DATA.headline,
                size: 21,
                bold: true,
                color: '334155',
              }),
            ],
          }),
          // Contact / Links lines (NO phone number)
          new Paragraph({
            spacing: { after: 30 },
            children: [
              new TextRun({
                text: `${RESUME_DATA.location}  |  `,
                size: 19,
                color: '334155',
              }),
              new ExternalHyperlink({
                link: `mailto:${RESUME_DATA.email}`,
                children: [
                  new TextRun({
                    text: RESUME_DATA.email,
                    size: 19,
                    color: '1D4ED8',
                    underline: {},
                  }),
                ],
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 140 },
            children: [
              new ExternalHyperlink({
                link: RESUME_DATA.githubUrl,
                children: [
                  new TextRun({
                    text: RESUME_DATA.githubDisplay,
                    size: 19,
                    color: '1D4ED8',
                    underline: {},
                  }),
                ],
              }),
              new TextRun({
                text: '  |  ',
                size: 19,
                color: '334155',
              }),
              new ExternalHyperlink({
                link: RESUME_DATA.linkedinUrl,
                children: [
                  new TextRun({
                    text: RESUME_DATA.linkedinDisplay,
                    size: 19,
                    color: '1D4ED8',
                    underline: {},
                  }),
                ],
              }),
            ],
          }),

          // Summary
          createSectionHeading('Professional Summary'),
          new Paragraph({
            spacing: { after: 100 },
            children: [
              new TextRun({
                text: RESUME_DATA.summary,
                size: 20.5,
              }),
            ],
          }),

          // Education
          createSectionHeading('Education'),
          new Paragraph({
            spacing: { after: 20 },
            children: [
              new TextRun({
                text: RESUME_DATA.education.institution,
                bold: true,
                size: 21.5,
                color: '0F172A',
              }),
              new TextRun({
                text: ` — ${RESUME_DATA.education.location}`,
                size: 20,
                color: '475569',
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: RESUME_DATA.education.department,
                italics: true,
                size: 20.5,
                color: '334155',
              }),
            ],
          }),
          ...RESUME_DATA.education.details.map(
            (detail) =>
              new Paragraph({
                bullet: { level: 0 },
                spacing: { after: 40 },
                children: [new TextRun({ text: detail, size: 20 })],
              })
          ),

          // Technical Skills
          createSectionHeading('Technical Skills'),
          ...RESUME_DATA.skills.map(
            (cat) =>
              new Paragraph({
                spacing: { after: 55 },
                children: [
                  new TextRun({
                    text: `${cat.label}: `,
                    bold: true,
                    size: 20.5,
                    color: '0F172A',
                  }),
                  new TextRun({
                    text: cat.items.join(', '),
                    size: 20.5,
                  }),
                ],
              })
          ),

          // Internship Experience
          createSectionHeading('Internship Experience'),
          new Paragraph({
            spacing: { after: 20 },
            children: [
              new TextRun({
                text: RESUME_DATA.internship.role,
                bold: true,
                size: 21.5,
                color: '0F172A',
              }),
              new TextRun({
                text: ` — ${RESUME_DATA.internship.organization}`,
                bold: true,
                size: 20.5,
                color: '334155',
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: `Mentor: ${RESUME_DATA.internship.mentor}`,
                italics: true,
                size: 20,
                color: '475569',
              }),
            ],
          }),
          ...RESUME_DATA.internship.bullets.map(
            (bullet) =>
              new Paragraph({
                bullet: { level: 0 },
                spacing: { after: 45 },
                children: [new TextRun({ text: bullet, size: 20 })],
              })
          ),

          // Online Profiles
          createSectionHeading('Profiles & Links'),
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({ text: 'GitHub: ', bold: true, size: 20 }),
              new ExternalHyperlink({
                link: RESUME_DATA.githubUrl,
                children: [
                  new TextRun({
                    text: RESUME_DATA.githubUrl,
                    size: 20,
                    color: '1D4ED8',
                    underline: {},
                  }),
                ],
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({ text: 'LinkedIn: ', bold: true, size: 20 }),
              new ExternalHyperlink({
                link: RESUME_DATA.linkedinUrl,
                children: [
                  new TextRun({
                    text: RESUME_DATA.linkedinUrl,
                    size: 20,
                    color: '1D4ED8',
                    underline: {},
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  writeFileSync(outputPath, buffer);
}

function buildResumeHtml() {
  const skillsRows = RESUME_DATA.skills
    .map(
      (cat) => `
      <div class="skill-row">
        <span class="skill-label">${cat.label}:</span>
        <span class="skill-items">${cat.items.join(', ')}</span>
      </div>`
    )
    .join('');

  const eduBullets = RESUME_DATA.education.details
    .map((item) => `<li>${item}</li>`)
    .join('');

  const expBullets = RESUME_DATA.internship.bullets
    .map((item) => `<li>${item}</li>`)
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${RESUME_DATA.name} — Resume</title>
  <style>
    @page {
      size: letter;
      margin: 0.5in 0.58in;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: "Calibri", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
      color: #1e293b;
      background: #ffffff;
      font-size: 10.4pt;
      line-height: 1.42;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    header {
      margin-bottom: 14px;
    }
    h1 {
      font-size: 20pt;
      font-weight: 700;
      color: #0f172a;
      letter-spacing: -0.01em;
      margin-bottom: 3px;
    }
    .headline {
      font-size: 10.5pt;
      font-weight: 600;
      color: #334155;
      margin-bottom: 6px;
    }
    .contact-line {
      font-size: 9.5pt;
      color: #334155;
      line-height: 1.5;
    }
    .contact-line a {
      color: #1d4ed8;
      text-decoration: underline;
    }
    .sep {
      color: #94a3b8;
      margin: 0 6px;
    }
    section {
      margin-top: 13px;
    }
    h2 {
      font-size: 11pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #0f172a;
      border-bottom: 1.4px solid #1e293b;
      padding-bottom: 3px;
      margin-bottom: 7px;
    }
    p {
      margin-bottom: 5px;
    }
    .entry-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      margin-bottom: 2px;
    }
    .entry-title {
      font-size: 10.6pt;
      font-weight: 700;
      color: #0f172a;
    }
    .entry-meta {
      font-size: 9.8pt;
      color: #475569;
    }
    .entry-sub {
      font-size: 10.1pt;
      font-style: italic;
      color: #334155;
      margin-bottom: 5px;
    }
    ul {
      padding-left: 18px;
      margin-top: 3px;
    }
    li {
      margin-bottom: 4px;
    }
    .skill-row {
      margin-bottom: 4.5px;
    }
    .skill-label {
      font-weight: 700;
      color: #0f172a;
    }
    .profile-row {
      margin-bottom: 4px;
    }
    .profile-row a {
      color: #1d4ed8;
      text-decoration: underline;
    }
  </style>
</head>
<body>
  <header>
    <h1>${RESUME_DATA.name}</h1>
    <div class="headline">${RESUME_DATA.headline}</div>
    <div class="contact-line">
      <div>
        <span>${RESUME_DATA.location}</span>
        <span class="sep">|</span>
        <a href="mailto:${RESUME_DATA.email}">${RESUME_DATA.email}</a>
      </div>
      <div>
        <a href="${RESUME_DATA.githubUrl}">${RESUME_DATA.githubDisplay}</a>
        <span class="sep">|</span>
        <a href="${RESUME_DATA.linkedinUrl}">${RESUME_DATA.linkedinDisplay}</a>
      </div>
    </div>
  </header>

  <section>
    <h2>Professional Summary</h2>
    <p>${RESUME_DATA.summary}</p>
  </section>

  <section>
    <h2>Education</h2>
    <div class="entry-header">
      <span class="entry-title">${RESUME_DATA.education.institution}</span>
      <span class="entry-meta">${RESUME_DATA.education.location}</span>
    </div>
    <div class="entry-sub">${RESUME_DATA.education.department}</div>
    <ul>${eduBullets}</ul>
  </section>

  <section>
    <h2>Technical Skills</h2>
    ${skillsRows}
  </section>

  <section>
    <h2>Internship Experience</h2>
    <div class="entry-header">
      <span class="entry-title">${RESUME_DATA.internship.role} — ${RESUME_DATA.internship.organization}</span>
    </div>
    <div class="entry-sub">Mentor: ${RESUME_DATA.internship.mentor}</div>
    <ul>${expBullets}</ul>
  </section>

  <section>
    <h2>Profiles &amp; Links</h2>
    <div class="profile-row">
      <strong>GitHub:</strong> <a href="${RESUME_DATA.githubUrl}">${RESUME_DATA.githubUrl}</a>
    </div>
    <div class="profile-row">
      <strong>LinkedIn:</strong> <a href="${RESUME_DATA.linkedinUrl}">${RESUME_DATA.linkedinUrl}</a>
    </div>
  </section>
</body>
</html>`;
}

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe',
  ].filter(Boolean);

  return candidates.find((candidate) => existsSync(candidate)) || null;
}

function generatePdf(outputPdfPath) {
  const browserPath = findBrowserExecutable();
  if (!browserPath) {
    throw new Error(
      'No Chromium/Chrome/Edge executable found to render Resume.pdf. Set CHROME_PATH and retry.'
    );
  }

  const tempHtmlPath = path.join(__dirname, '.tmp-resume.html');
  writeFileSync(tempHtmlPath, buildResumeHtml(), 'utf8');

  try {
    const fileUrl = pathToFileURL(tempHtmlPath).href;
    execFileSync(
      browserPath,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--no-pdf-header-footer',
        `--print-to-pdf=${outputPdfPath}`,
        fileUrl,
      ],
      { stdio: 'pipe' }
    );
  } finally {
    if (existsSync(tempHtmlPath)) {
      unlinkSync(tempHtmlPath);
    }
  }
}

async function main() {
  mkdirSync(PUBLIC_DIR, { recursive: true });

  const rootDocx = path.join(ROOT_DIR, 'Resume.docx');
  const publicDocx = path.join(PUBLIC_DIR, 'Resume.docx');
  const rootPdf = path.join(ROOT_DIR, 'Resume.pdf');
  const publicPdf = path.join(PUBLIC_DIR, 'Resume.pdf');

  await generateDocx(rootDocx);
  copyFileSync(rootDocx, publicDocx);

  generatePdf(publicPdf);
  copyFileSync(publicPdf, rootPdf);

  console.log('Generated editable DOCX:', rootDocx);
  console.log('Generated ATS PDF:', publicPdf);
  console.log('Synced root PDF:', rootPdf);
}

main().catch((err) => {
  console.error('Resume generation failed:', err);
  process.exit(1);
});
