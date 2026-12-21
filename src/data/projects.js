/**
 * PROJECTS
 * Add a project: copy one object and fill it in. Order here = order on the site.
 *
 *   id          – unique, lowercase-with-dashes
 *   title       – project name
 *   category    – one of CATEGORIES below (used by the filter buttons)
 *   summary     – one or two sentences shown on the card
 *   details     – bullet points shown in the "View details" panel
 *   tech        – technologies used
 *   art         – built-in illustration when there is no image:
 *                 'roc' | 'funnel' | 'bars' | 'network' | 'pipeline' | 'bell' |
 *                 'calendar' | 'phase' | 'signal' | 'air'
 *   image       – optional path to your own image in public/images/projects/
 *                 (e.g. 'images/projects/thesis.png'); replaces the illustration
 *   github      – optional repository URL. Leave '' for private work.
 *   link        – optional live demo / paper URL
 *   private     – true for work done for an employer (shows "Internal work")
 */

export const CATEGORIES = ['Machine Learning', 'Analytics', 'Data Engineering', 'Automation', 'Research']

const projects = [
  {
    id: 'propensity-modeling',
    title: 'Customer Propensity Modeling',
    category: 'Machine Learning',
    summary:
      'Models that score each customer’s likelihood of adopting a product, so campaigns reach the people most likely to respond.',
    details: [
      'Built propensity models for several products, including e-commerce purchases, international outbound money transfer and loans.',
      'Engineered behavioral features from transaction history, product holdings and channel activity.',
      'Applied statistical variable selection to keep models compact and explainable.',
      'Compared Logistic Regression, Random Forest, XGBoost and LightGBM, and evaluated them with AUC, KS, lift and precision–recall.',
      'Delivered ranked target lists to support cross-selling campaigns.',
    ],
    tech: ['Python', 'SQL', 'XGBoost', 'LightGBM', 'scikit-learn'],
    art: 'roc',
    image: '',
    github: '',
    link: '',
    private: true,
  },
  {
    id: 'fraud-analytics',
    title: 'Fraud Analytics',
    category: 'Machine Learning',
    summary:
      'Finding unusual transaction patterns that point to fraud, and turning them into rules and signals that teams can act on.',
    details: [
      'Profiled normal transaction behavior to highlight outliers and suspicious sequences.',
      'Built features on velocity, amount, counterparties and time of day.',
      'Combined rule-based checks with statistical and machine learning approaches to flag cases for review.',
    ],
    tech: ['Python', 'SQL', 'Statistics', 'Anomaly detection'],
    art: 'network',
    image: '',
    github: '',
    link: '',
    private: true,
  },
  {
    id: 'customer-journey',
    title: 'Customer Journey Analysis',
    category: 'Analytics',
    summary:
      'Tracing how customers move from sign-up to active use, and where they drop off along the way.',
    details: [
      'Mapped key steps in the customer lifecycle from onboarding to repeat use.',
      'Measured conversion and drop-off between stages to locate friction points.',
      'Shared findings with product and marketing teams to prioritize improvements.',
    ],
    tech: ['SQL', 'Python', 'Pandas', 'Power BI'],
    art: 'funnel',
    image: '',
    github: '',
    link: '',
    private: true,
  },
  {
    id: 'customer-transactions',
    title: 'Customer Transaction Analysis & RFM Segmentation',
    category: 'Analytics',
    summary:
      'Grouping customers by how recently, how often and how much they transact, to find who to grow, keep or win back.',
    details: [
      'Analyzed customer transaction behavior across channels and products.',
      'Applied RFM (recency, frequency, monetary) scoring and clustering to segment the customer base.',
      'Described each segment and the business opportunity it represents.',
    ],
    tech: ['Python', 'SQL', 'Pandas', 'K-Means', 'Seaborn'],
    art: 'bars',
    image: '',
    github: '',
    link: '',
    private: true,
  },
  {
    id: 'digital-ads',
    title: 'Digital Ads Performance Analysis',
    category: 'Analytics',
    summary:
      'Measuring which digital campaigns bring real customers, not just clicks.',
    details: [
      'Combined campaign data with downstream customer activity to measure results beyond clicks.',
      'Tracked reach, cost and conversion across channels and creatives.',
      'Built reports that helped the marketing team shift budget toward better-performing campaigns.',
    ],
    tech: ['SQL', 'Python', 'Excel', 'Power BI'],
    art: 'bell',
    image: '',
    github: '',
    link: '',
    private: true,
  },
  {
    id: 'payroll-analysis',
    title: 'Payroll Data Analysis',
    category: 'Analytics',
    summary:
      'Understanding payroll customers’ behavior to support products built around salary accounts.',
    details: [
      'Analyzed payroll inflows and the spending and saving patterns that follow payday.',
      'Profiled payroll customer groups to inform product and campaign design.',
    ],
    tech: ['SQL', 'Python', 'Pandas'],
    art: 'calendar',
    image: '',
    github: '',
    link: '',
    private: true,
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering for Analytics',
    category: 'Data Engineering',
    summary:
      'Reusable data pipelines and feature tables that make modeling and reporting faster and consistent.',
    details: [
      'Wrote SQL and Hive queries that turn raw transaction data into clean, documented analytical tables.',
      'Built feature tables shared across several models and reports.',
      'Added checks so downstream models and dashboards receive consistent data.',
    ],
    tech: ['SQL', 'Hive', 'Python', 'DBeaver'],
    art: 'pipeline',
    image: '',
    github: '',
    link: '',
    private: true,
  },
  {
    id: 'loan-reminder-automation',
    title: 'Loan Repayment Reminder Automation',
    category: 'Automation',
    summary:
      'An automated workflow that prepares the data behind timely loan repayment reminders.',
    details: [
      'Computed upcoming, outstanding and overdue amounts for each borrower.',
      'Automated the daily preparation of customer attributes used by the reminder messages.',
      'Replaced a manual step with a repeatable Python and SQL job.',
    ],
    tech: ['Python', 'SQL', 'Automation'],
    art: 'calendar',
    image: '',
    github: '',
    link: '',
    private: true,
  },
  {
    id: 'thesis-roa',
    title: 'Global Stability Analysis and Numerical Estimation of Regions of Attraction Through Spectral Methods',
    category: 'Research',
    summary:
      'Master’s research using Koopman operators and spectral methods to build Lyapunov functions and estimate regions of attraction.',
    details: [
      'Studied dynamical systems through the spectrum of the Koopman operator.',
      'Constructed Lyapunov functions from Koopman eigenfunctions to certify regions of attraction.',
      'Compared standard EDMD with Analytic EDMD on the Lotka–Volterra system and the damped pendulum.',
      'Started during a research exchange in Applied Mathematics at the University of Namur, Belgium.',
    ],
    tech: ['Python', 'NumPy', 'SciPy', 'SymPy', 'Matplotlib'],
    art: 'phase',
    image: '',
    github: '',
    link: '',
    private: false,
  },
  {
    id: 'wifi-csi',
    title: 'Human Detection with WiFi CSI',
    category: 'Research',
    summary:
      'Detecting people from changes in WiFi Channel State Information (CSI), without cameras. Sakura Science program, Osaka Metropolitan University.',
    details: [
      'Explored how human presence and movement change WiFi Channel State Information.',
      'Processed CSI signals and applied machine learning to detect people.',
      'Part of the Sakura Science Exchange Program in Japan, 2024.',
    ],
    tech: ['Python', 'Signal processing', 'Machine learning'],
    art: 'signal',
    image: '',
    github: '',
    link: '',
    private: false,
  },
  {
    id: 'air-pollution',
    title: 'Air Pollution Analysis',
    category: 'Research',
    summary:
      'Exploring air quality measurements to understand pollution patterns over time. Sakura Science program, Osaka Metropolitan University.',
    details: [
      'Cleaned and explored air quality data.',
      'Analyzed trends and patterns in pollutant levels over time.',
      'Part of the Sakura Science Exchange Program in Japan, 2024.',
    ],
    tech: ['Python', 'Pandas', 'Matplotlib'],
    art: 'air',
    image: '',
    github: '',
    link: '',
    private: false,
  },
]

export default projects
