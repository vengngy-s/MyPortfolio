/**
 * EDUCATION, EXCHANGES AND RESEARCH
 * Newest first. `kind` controls the small marker: 'degree' | 'exchange'.
 * `year` is shown as written, so '2027 (expected)' is fine.
 */

export const education = [
  {
    kind: 'degree',
    title: 'Master’s Degree in Data Science',
    institutions: [
      'Institute of Technology of Cambodia (ITC)',
      'University of Namur (UNamur), Belgium',
    ],
    year: '2027',
    note: 'Joint program between ITC and UNamur.',
  },
  {
    kind: 'exchange',
    title: 'Research exchange in Applied Mathematics',
    institutions: ['University of Namur (UNamur), Belgium'],
    year: '2026',
    note: 'Academic research mobility under the ITC–UNamur partnership. Project: Global stability analysis and numerical estimation of regions of attraction through spectral methods.',
  },
  {
    kind: 'degree',
    title: 'Engineering Degree in Data Science Engineering',
    institutions: ['Institute of Technology of Cambodia (ITC)'],
    year: '2025',
    note: '',
  },
  {
    kind: 'exchange',
    title: 'Sakura Science Exchange Program',
    institutions: ['Osaka Metropolitan University, Japan'],
    year: '2024',
    note: 'Topics: human detection with WiFi CSI, and air pollution analysis.',
  },
]

/** Master's thesis — shown as the research highlight. */
export const thesis = {
  title:
    'Global Stability Analysis and Numerical Estimation of Regions of Attraction Through Spectral Methods',
  context: 'Master’s thesis, ITC – University of Namur',
  abstract:
    'A region of attraction is the set of starting points from which a nonlinear system settles back to its equilibrium. ' +
    'This work builds Lyapunov functions from the spectrum of the Koopman operator and uses them to certify those regions numerically. ' +
    'It compares standard Extended Dynamic Mode Decomposition (EDMD) with Analytic EDMD on two benchmark systems — the competitive Lotka–Volterra model and the damped pendulum — and studies how accurately each recovers the operator’s eigenvalues and how large a region each can certify.',
  keywords: ['Koopman operator', 'Spectral methods', 'EDMD', 'Lyapunov functions', 'Dynamical systems'],
  link: '', // add a link to the PDF or paper when it is public
}

/** Research interests listed beside the thesis. */
export const researchInterests = [
  'Data-driven dynamical systems',
  'Koopman operator theory',
  'Interpretable machine learning',
  'Customer behavior modeling',
  'Generative AI and AI agents',
]
