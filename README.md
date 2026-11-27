# DK — Personal Portfolio & ATS-Friendly Resume

Personal portfolio website and matching ATS-friendly resume (`Resume.pdf` and editable `Resume.docx`) built for **H Dinesh Karthik**, Electronics and Communication Engineering (ECE) student at **Sathyabama Institute of Science and Technology**, Chennai, India.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **3D & Scroll Choreography:** Three.js (lazy-loaded explodable 3D processor assembly & particle nebula with Assembled / Exploded / Wireframe modes), GSAP + ScrollTrigger (cinematic opening timeline, masked text reveals, scrubbed education & experience timelines, interactive project stage transitions), Lenis smooth scroll
- **Interactive Modules:** Dual-row opposing tech signal marquee, asymmetric editorial About bento grid, interactive 5-domain Skill Constellation, GitHub-backed Projects showcase (`Python`, `C-Programming`, `Football-Data-Analysis-`, `JARVIS`) with fullscreen inspection modal, Framer Motion navigation indicator & mobile drawer, magnetic buttons, 3D tilt cards, custom desktop cursor
- **Styling:** Tailwind CSS v4 (deep obsidian/cyberpunk design tokens, volumetric lighting, reduced-motion support)
- **Icons:** Lucide React
- **Resume Generation:** `docx` (editable `.docx`) + Chromium headless print-to-PDF (`Resume.pdf`)

## Project Structure

```text
dk-portfolio/
├── .github/workflows/deploy.yml   # GitHub Pages automated deployment workflow
├── public/
│   ├── favicon.svg                # DK monogram favicon
│   ├── Resume.pdf                 # Served PDF resume for Download Resume button
│   └── Resume.docx                # Synced editable DOCX resume
├── scripts/
│   └── generate-resume.mjs        # Generates ATS-friendly Resume.pdf & Resume.docx
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── CyberBackground.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── Footer.tsx
│   │   ├── GlowCard.tsx
│   │   ├── HeroSection.tsx
│   │   ├── MagneticButton.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectPreviewArtwork.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── TechMarquee.tsx
│   │   └── ThreeStage.tsx         # Lazy-loaded Three.js 3D processor & particle nebula
│   ├── context/
│   │   ├── SceneControlContext.tsx
│   │   └── SmoothScrollContext.tsx # Lenis smooth-scroll synchronized with GSAP ScrollTrigger
│   ├── data/
│   │   ├── achievements.ts        # Typed verified credentials registry (empty until verified files added)
│   │   ├── profile.ts             # Verified personal, education, skills & internship data
│   │   └── projects.ts            # Verified GitHub repository showcase metadata
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   ├── useReducedMotionPreference.ts
│   │   └── useTypewriter.ts
│   ├── lib/
│   │   └── gsap.ts                # Centralized GSAP + ScrollTrigger registration
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── Resume.pdf                     # Root copy of ATS-friendly PDF resume
├── Resume.docx                    # Root copy of editable DOCX resume
├── index.html
├── package.json
└── vite.config.ts
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
   *(On Windows PowerShell if script execution policy blocks `npm.ps1`, run `npm.cmd install`.)*

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Type-check and build for production:
   ```bash
   npm run build
   ```

4. Preview the production bundle locally:
   ```bash
   npm run preview
   ```

## Regenerating the ATS Resume (`Resume.pdf` & `Resume.docx`)

To regenerate both `Resume.docx` and `Resume.pdf` (requires Google Chrome or Microsoft Edge installed locally for headless PDF rendering):

```bash
npm run generate-resume
```

You can edit `Resume.docx` directly in Microsoft Word or LibreOffice Writer, or update `scripts/generate-resume.mjs` and re-run the generator.

## Adding Verified Achievements & Certifications

No fabricated credentials are included. When verified certificates or achievements are available, add entries to `src/data/achievements.ts`:

```ts
export const VERIFIED_CREDENTIALS: VerifiedCredential[] = [
  {
    id: 'cert-example',
    title: 'Certificate Title',
    issuer: 'Issuing Organization',
    category: 'Certification',
    verificationNote: 'Verified credential details',
    credentialUrl: 'https://...',
  },
];
```

## Deploying to GitHub Pages (`dineshkarthikjan31012008-cell`)

This repository includes `.github/workflows/deploy.yml`, which automatically sets `VITE_BASE_PATH` for either a user site (`dineshkarthikjan31012008-cell.github.io`) or a project repository (`dk-portfolio`) and deploys `./dist` to GitHub Pages.

1. Create a GitHub repository under `https://github.com/dineshkarthikjan31012008-cell` (either `dineshkarthikjan31012008-cell.github.io` or `dk-portfolio`).
2. Initialize/push this project to the `main` branch:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial portfolio and ATS resume"
   git remote add origin https://github.com/dineshkarthikjan31012008-cell/dk-portfolio.git
   git push -u origin main
   ```
3. In the repository on GitHub, open **Settings -> Pages**, set **Source** to **GitHub Actions**.
4. The workflow deploys automatically on push to `main`.
   - Project repo URL: `https://dineshkarthikjan31012008-cell.github.io/dk-portfolio/`
   - User-site repo URL (`dineshkarthikjan31012008-cell.github.io`): `https://dineshkarthikjan31012008-cell.github.io/`
