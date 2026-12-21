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
| Colors (light and dark)                          | `src/index.css` (top of file) |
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
},
```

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
- It is a single page with in-page links (`#projects`, `#contact`), so there are no routes that could 404.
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
│   ├── components/                # one component per section + shared pieces
│   ├── hooks/                     # theme toggle, active nav section
│   ├── lib/asset.js               # builds URLs for files in public/
│   ├── index.css                  # Tailwind + color tokens (light/dark)
│   ├── App.jsx                    # page layout (section order)
│   └── main.jsx                   # entry point
├── vite.config.js
└── package.json
```

To reorder or remove a whole section, edit the list inside `<main>` in `src/App.jsx` (and the `NAV` list in `src/components/Navbar.jsx`).

---

## Features

- Light mode by default, dark mode toggle (remembered per browser)
- Responsive layout for desktop, tablet and mobile
- Live hero figure: phase portrait of a damped pendulum with its region of attraction, the benchmark from my Master's thesis (pauses off-screen; static for visitors who prefer reduced motion)
- Project filter by category, detail panel for each project
- Sticky navigation with active-section highlight, mobile menu, back-to-top button
- SEO: meta description, Open Graph image, JSON-LD profile data, sitemap, robots.txt
- Self-hosted font (Schibsted Grotesk), no external requests on load
- Keyboard accessible with visible focus states
