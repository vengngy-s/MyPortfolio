/**
 * ============================================================
 *  SITE CONFIG — your personal information lives here.
 *  Edit this file to change your name, links, photo, CV, etc.
 *  You do not need to touch any component to update these.
 * ============================================================
 */

const site = {
  // ---- Identity -------------------------------------------------
  // Shown exactly in this order everywhere. In the hero, the first word is on
  // line one and the rest is on line two (in the gradient).
  fullName: 'SEAN Vengngy',
  initials: 'VS',
  title: 'Data Scientist | Machine Learning Engineer | AI Enthusiast',
  currentRole: 'Data Scientist',
  location: 'Phnom Penh, Cambodia',

  headline: 'Turning data into insights, building intelligent solutions.',

  // Titles cycled by the typing effect in the hero.
  typingTitles: [
    'Data Scientist',
    'Machine Learning Engineer',
    'Statistical Modeler',
    'AI Enthusiast',
  ],

  // Short status line above your name in the hero.
  status: 'Data Scientist in banking sector',

  // Countries where you have studied or worked (used for the count in "About").
  countries: ['Cambodia', 'Belgium', 'Japan'],

  // Short intro shown in the hero (1–2 sentences).
  intro:
    'I build machine learning models that help businesses decide who to reach, when, and with what. ' +
    'My work spans predictive modeling, customer analytics and data engineering, from raw tables to models in production.',

  // Longer summary shown in "About".
  about: [
    'I am a Data Scientist in Phnom Penh, working in the banking sector. Most of my day goes into propensity models, customer segmentation and the data pipelines that feed them — cleaning and joining large transaction tables, engineering features, selecting variables and checking that a model still holds up months after launch.',
    'Alongside work, I am completing a Master’s in Data Science in the joint program between the Institute of Technology of Cambodia and the University of Namur, Belgium. My thesis applies Koopman operator theory and spectral methods to estimate how far a nonlinear system can be pushed before it stops returning to rest.',
    'I like problems where statistics, code and the business question meet, and I am increasingly building automation and AI-assisted tools that remove repetitive analytical work.',
  ],

  // Focus areas listed in "About".
  focusAreas: [
    'Data science and machine learning',
    'Predictive modeling',
    'Artificial intelligence',
    'Statistical analysis',
    'Data analytics and business intelligence',
    'Automation and AI-powered solutions',
  ],

  // ---- Files ----------------------------------------------------
  // Your photo (public/images/profile/). Not shown on the page at the moment;
  // kept here so it is easy to use again later.
  photo: 'images/profile/sean.jpg',

  // Put your CV in  public/cv/  and write its file name here,
  // e.g. 'cv/Vengngy-SEAN-CV.pdf'. Leave empty to show "CV coming soon".
  cv: '',

  // ---- Links ----------------------------------------------------
  email: 'vengngy.seann@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/sean-vengngy',
    github: 'https://github.com/vengngy-s',
  },

  // ---- Contact form ---------------------------------------------
  // Leave formspreeId empty: the form opens the visitor's email app (mailto).
  // To receive messages directly, create a free form at https://formspree.io
  // and paste its ID here (the part after /f/, e.g. 'xyzabcd').
  formspreeId: '',

  // ---- SEO (also edit index.html <head> if you change the URL) ---
  siteUrl: 'https://vengngy-s.github.io/MyPortfolio/',
}

export default site
