# Vengngy SEAN — Portfolio

Personal portfolio website of **Vengngy SEAN**, Data Scientist.

**Live site:** https://vengngy-s.github.io/MyPortfolio/

Built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons. It is hosted for free on GitHub Pages and deploys automatically on every push to `main`.

---

## Quick start (on your computer)

You need [Node.js](https://nodejs.org) 20 or newer and Git.

```bash
git clone https://github.com/vengngy-s/MyPortfolio.git
cd MyPortfolio
npm install
npm run dev        # opens http://localhost:5173 and updates as you edit
```

Other commands:

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm run build`   | Builds the production site into `dist/`             |
| `npm run preview` | Serves the built `dist/` locally to check it        |

---

## Updating your content

All content lives in a few plain files. You never need to edit components to change text, projects or links.

| What you want to change                          | File                          |
| ------------------------------------------------ | ----------------------------- |
| Name, title, intro, About text, email, links     | `src/config/site.js`          |
| Profile photo and CV                             | `src/config/site.js` + `public/` |
| Projects                                         | `src/data/projects.js`        |
| Work experience                                  | `src/data/experience.js`      |
| Education, exchanges, thesis, research interests | `src/data/education.js`       |
| About-section timeline                           | `src/data/journey.js`         |
| Skills                                           | `src/data/skills.js`          |
| Certificates and achievements                    | `src/data/certificates.js`    |
| Typing titles, status line, countries            | `src/config/site.js`          |
| Case-study pages (problem, approach, outcome)    | `src/data/projects.js`        |
| Colors and gradient (light and dark)             | `src/index.css` (top of file) |
| SEO title, description, share image              | `index.html`, `public/og-image.png` |

Every data file starts with a comment that explains each field.

### Add your profile photo

1. Put the photo in `public/images/profile/`, for example `public/images/profile/sean.jpg`. A square photo of at least 600 × 600 px works best.
2. In `src/config/site.js`, set `photo: 'images/profile/sean.jpg'`.

Until a photo is set, the site shows your initials.

### Add your CV

1. Put the PDF in `public/cv/`, for example `public/cv/Vengngy-SEAN-CV.pdf`.
2. In `src/config/site.js`, set `cv: 'cv/Vengngy-SEAN-CV.pdf'`.

The "Download my CV" button appears once this is set. Until then the button reads "CV coming soon".

### Add a project

Open `src/data/projects.js`, copy one project block, paste it where you want it in the list and edit it:

```js
{
  id: 'churn-prediction',               // unique, lowercase-with-dashes
  title: 'Customer Churn Prediction',
  category: 'Machine Learning',         // must be one of CATEGORIES at the top
  summary: 'One or two sentences shown on the card.',
  details: ['Bullet shown in the details panel', 'Another bullet'],
  tech: ['Python', 'LightGBM', 'SQL'],
  art: 'roc',                           // built-in illustration (see list in the file)
  image: '',                            // or 'images/projects/churn.png' to use your own image
  github: 'https://github.com/vengngy-s/churn-prediction', // '' if private
  link: '',                             // live demo or paper, optional
  private: false,                       // true shows "Internal work"
  featured: false,                      // true adds it to the large "Featured" showcase
  role: 'Data Scientist',
  year: '2026',                         // '' to hide
  problem: 'The question or problem, 1–3 sentences.',
  approach: ['Step one', 'Step two', 'Step three'],   // numbered on the case-study page
  outcome: 'What came out of it.',
},
```

Every project automatically gets its own case-study page at `#/projects/<id>`, linked from its card, from the search palette and from the previous/next links on other case studies.

To add a new category (for example "Generative AI"), add it to `CATEGORIES` at the top of the same file.

### Add a certificate

1. Put the certificate image (JPG/PNG) and/or PDF in `public/certificates/`.
2. Add an entry to `certificates` in `src/data/certificates.js`:

```js
{
  title: 'Machine Learning Specialization',
  issuer: 'DeepLearning.AI / Coursera',
  year: '2025',
  image: 'certificates/ml-specialization.jpg',
  pdf: 'certificates/ml-specialization.pdf',
  url: 'https://coursera.org/verify/XXXX',
},
```

The certificate grid appears automatically once the list has at least one entry.

### Add a job

Copy the object in `src/data/experience.js` and put the new job first. Set `period` (for example `'2027 – Present'`) or leave it empty to hide dates.

### Add a skill

Add a string to the right `items` list in `src/data/skills.js`.

### Contact form

By default the form opens the visitor's email app with the message filled in (no server needed).

To receive messages straight to your inbox instead:

1. Create a free account at [formspree.io](https://formspree.io) and create a form with your email.
2. Copy the form ID (the part after `/f/` in its URL).
3. In `src/config/site.js`, set `formspreeId: 'yourFormId'`.

---

## Deployment (GitHub Pages)

Deployment is automatic: `.github/workflows/deploy.yml` builds the site and publishes it whenever you push to `main`.

**One-time setup:**

1. Open the repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push any change to `main`, or open the **Actions** tab and run **Deploy to GitHub Pages** manually.

After a minute or two the site is live at https://vengngy-s.github.io/MyPortfolio/. Each push shows its progress in the **Actions** tab.

### Publishing an update

```bash
git add .
git commit -m "Add new project"
git push
```

### Why the site works on GitHub Pages

- `vite.config.js` uses `base: './'`, so every asset path is relative. The site works at `/MyPortfolio/` and also on a custom domain without changes.
- Pages use hash URLs (`#/projects/fraud-analytics`) through React Router's `HashRouter`, so case-study links work on GitHub Pages without a 404 workaround. Section links are handled in code (`src/lib/navigation.js`), not with `#about`-style anchors.
- Files in `public/` should be referenced in data files **without** a leading slash (`'cv/my-cv.pdf'`, not `'/cv/my-cv.pdf'`). The helper `src/lib/asset.js` turns them into working URLs.

### Using a custom domain (optional)

1. Add the domain in **Settings → Pages → Custom domain**.
2. Update the URLs in `index.html` (`canonical`, `og:url`, `og:image`), `public/robots.txt`, `public/sitemap.xml` and `siteUrl` in `src/config/site.js`.

---

## Project structure

```
MyPortfolio/
├── .github/workflows/deploy.yml   # automatic GitHub Pages deployment
├── index.html                     # SEO metadata, favicon, theme pre-load
├── public/                        # files copied as-is to the site
│   ├── favicon.svg                # "VS" initials icon
│   ├── og-image.png               # preview image for link sharing
│   ├── images/profile/            # your photo
│   ├── images/projects/           # optional project images
│   ├── cv/                        # your CV PDF
│   ├── certificates/              # certificate images and PDFs
│   ├── robots.txt, sitemap.xml
├── src/
│   ├── config/site.js             # personal info, links, photo, CV, form
│   ├── data/                      # projects, experience, education, skills, certificates, journey
│   ├── pages/Home.jsx             # the one-page portfolio (section order)
│   ├── pages/CaseStudy.jsx        # case-study page for each project
│   ├── components/                # one component per section + shared pieces (ui.jsx)
│   ├── hooks/                     # theme toggle, active nav section
│   ├── lib/                       # asset URLs, section navigation
│   ├── index.css                  # Tailwind + color/gradient tokens (light/dark)
│   ├── App.jsx                    # navbar, page transitions, routes, search palette
│   └── main.jsx                   # entry point
├── vite.config.js
└── package.json
```

To reorder or remove a whole section, edit `src/pages/Home.jsx` (and the `NAV` list in `src/components/Navbar.jsx`).

---

## Features

- Light mode by default, dark mode toggle (remembered per browser)
- Live hero figure: phase portrait of a damped pendulum with its region of attraction, the benchmark from my Master's thesis, with a live count of simulated trajectories that come to rest (pauses off-screen; static with reduced motion)
- Typing effect for professional titles, gradient name, drifting background glows over a faint grid
- Floating glass navbar with a sliding highlight on the section in view, mobile menu
- Ctrl/⌘ + K search palette to jump to any section or project, copy the email or switch theme
- Scrolling technology strip, card-based About with a self-typing Python terminal and count-up numbers
- Experience timeline whose line fills as you scroll
- Interactive skills explorer by category
- Featured work showcase (sticky project details beside large visuals), category filter, tilt-and-glow project cards
- A case-study page for every project with smooth page transitions and previous/next navigation
- Contact call-to-action with copy-email button and form (mailto or Formspree)
- SEO: meta description, Open Graph image, JSON-LD profile data, sitemap, robots.txt
- Self-hosted fonts (Schibsted Grotesk, JetBrains Mono), no external requests on load
- Keyboard accessible with visible focus states; animations respect "reduce motion"
