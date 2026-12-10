# Karthik S — Frontend Developer Portfolio

Personal portfolio website for **Karthik S**, showcasing frontend development skills, live web projects, education background, resume download, and contact options in a responsive single-page application.

Live URL: [https://karthikpro.vercel.app/](https://karthikpro.vercel.app/)

## Technologies Used

- **UI Library:** React (`^19.3.0`) & React DOM (`^19.3.0`)
- **Build Tool:** Vite (`^8.3.2`) with `@vitejs/plugin-react`
- **Styling:** Vanilla CSS3 organized with `@layer` (`base`, `components`, `utilities`), CSS custom properties, and responsive component stylesheets
- **Typography:** Google Fonts (`Inter` and `Playfair Display`)
- **Code Quality:** ESLint (`^10.11.0`) with `@eslint/js`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`

## Features

- **Responsive Navigation & Mobile Drawer:** Sticky header (`Navbar`) with active-section tracking on scroll and an accessible `<dialog>`-based slide-over drawer (`MobileNavDrawer`) for smaller screens.
- **Light & Dark Theme Toggle:** Switches `data-theme` between `light` and `dark` modes and persists the preference in `localStorage`.
- **Hero & Resume Download:** Introduces Karthik S with direct links to `#projects`, downloadable PDF resume (`/Karthik-Resume.pdf`), and social profiles (GitHub, LinkedIn, Email).
- **About & Highlights:** Displays personal summary, current degree details, and key portfolio metrics.
- **Skills & Tools:** Categorized skill chips covering frontend technologies and development tools.
- **Interactive Project Showcase:** Carousel-style project viewer (`ProjectShowcase` & `DevicePreview`) featuring desktop and mobile previews, keyboard arrow navigation, touch swipe support, thumbnail selector, and live project links.
- **Education Timeline:** Renders education entries from `src/data.js` and gracefully supports empty experience or certifications arrays without rendering empty cards.
- **Contact Form & Direct Links:** Client-side validated contact form (`Name`, `Email`, `Message`) that opens the visitor's email client via `mailto:`, alongside direct email, phone, GitHub, and LinkedIn links.
- **Accessibility & Motion Preferences:** Skip-to-content link, semantic landmarks, ARIA live regions, and `prefers-reduced-motion` support across CSS transitions and `useScrollReveal`.
- **SEO & Metadata:** Configured `<link rel="canonical">`, Open Graph and Twitter meta tags, JSON-LD (`WebSite` and `Person` schema), `public/sitemap.xml`, and `public/robots.txt`.

## Folder Structure

```text
Portfolio/
├── index.html                    # HTML entry point, SEO meta tags, JSON-LD, Google Fonts
├── package.json                  # Dependencies and npm scripts
├── vite.config.js                # Vite configuration (port 5173, React plugin)
├── eslint.config.js              # ESLint flat configuration
├── public/
│   ├── Karthik-Resume.pdf        # Downloadable resume
│   ├── Karthik.jpg               # Profile portrait
│   ├── favicon.svg               # Site favicon
│   ├── robots.txt                # Crawler rules and sitemap reference
│   ├── sitemap.xml               # XML sitemap for production URL
│   └── projects/                 # Desktop and mobile project preview images
└── src/
    ├── main.jsx                  # React root mount and global stylesheet import
    ├── App.jsx                   # Main layout assembling all portfolio sections
    ├── data.js                   # Personal info, summary, education, skills, projects, navLinks
    ├── components/
    │   ├── About.jsx
    │   ├── Contact.jsx
    │   ├── DevicePreview.jsx
    │   ├── Footer.jsx
    │   ├── Hero.jsx
    │   ├── Icon.jsx
    │   ├── MobileNavDrawer.jsx
    │   ├── Navbar.jsx
    │   ├── ProjectShowcase.jsx
    │   ├── Projects.jsx
    │   ├── SectionHeading.jsx
    │   ├── Skills.jsx
    │   ├── Timeline.jsx
    │   └── useScrollReveal.js
    └── styles/
        ├── stitch.css            # Base tokens, light/dark themes, shared utilities & layers
        ├── NavbarStitch.css
        ├── MobileNavDrawer.css
        ├── HeroStitch.css
        ├── AboutStitch.css
        ├── SkillsStitch.css
        ├── ProjectShowcase.css
        ├── TimelineStitch.css
        ├── ContactStitch.css
        └── FooterStitch.css
```

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Karthik23807/karthik-portfolio.git
   cd karthik-portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## Available Scripts

- **Start development server** (runs Vite on port `5173` and opens the browser):

  ```bash
  npm run dev
  ```

- **Run ESLint:**

  ```bash
  npm run lint
  ```

- **Build for production** (outputs static bundle to `dist/`):

  ```bash
  npm run build
  ```

- **Preview production build locally:**

  ```bash
  npm run preview
  ```

## Deployment

- The production site is configured for Vercel at [https://karthikpro.vercel.app/](https://karthikpro.vercel.app/).
- Running `npm run build` generates the static assets in `dist/`, ready to be served by Vercel or any static hosting platform.
- Canonical URLs, Open Graph metadata, JSON-LD structured data, `public/sitemap.xml`, and `public/robots.txt` all reference `https://karthikpro.vercel.app/`.
