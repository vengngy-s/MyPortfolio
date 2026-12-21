/**
 * CERTIFICATES & ACHIEVEMENTS
 *
 * certificates — add one object per certificate. Put the image in
 *   public/certificates/ and/or the PDF there too, then reference it:
 *   {
 *     title: 'Machine Learning Specialization',
 *     issuer: 'DeepLearning.AI / Coursera',
 *     year: '2025',
 *     image: 'certificates/ml-specialization.jpg', // optional preview image
 *     pdf: 'certificates/ml-specialization.pdf',   // optional
 *     url: 'https://coursera.org/verify/...',       // optional verification link
 *   },
 *   The certificate grid stays hidden while this list is empty.
 *
 * achievements — academic achievements, research, exchanges, workshops, conferences.
 *   type: 'Research' | 'Exchange' | 'Academic' | 'Workshop' | 'Conference'
 */

export const certificates = []

export const achievements = [
  {
    type: 'Research',
    title: 'Master’s thesis on spectral methods for stability analysis',
    detail: 'Koopman-based Lyapunov functions for estimating regions of attraction.',
    year: '2026',
  },
  {
    type: 'Exchange',
    title: 'Research mobility, University of Namur, Belgium',
    detail: 'Applied Mathematics exchange under the ITC–UNamur partnership.',
    year: '2026',
  },
  {
    type: 'Exchange',
    title: 'Sakura Science Exchange Program, Osaka Metropolitan University',
    detail: 'Human detection with WiFi CSI and air pollution analysis.',
    year: '2024',
  },
]
