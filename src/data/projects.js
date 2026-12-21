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
 *
 *   Case-study page (opened from "Read case study"):
 *   featured    – true to show it in the large "Featured work" showcase
 *   role        – your role, e.g. 'Data Scientist'
 *   year        – optional, e.g. '2026'. Leave '' to hide.
 *   problem     – the problem or question, 1–3 sentences
 *   approach    – numbered steps of what you did
 *   outcome     – what came out of it, 1–2 sentences
 *   (summary, details and tech above are also shown on the page)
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
    featured: true,
    role: 'Data Scientist',
    year: '',
    problem: 'Marketing campaigns reached many customers who were never likely to respond, which wasted budget and annoyed people. The business needed to know, for each product, which customers were most likely to take it up.',
    approach: [
      'Framed each product as a binary target: did the customer adopt it within a set window.',
      'Built a customer-level feature table from transactions, balances, product holdings and channel usage.',
      'Selected variables with statistical tests and stability checks so the models stay explainable.',
      'Trained and compared Logistic Regression, Random Forest, XGBoost and LightGBM with cross-validation.',
      'Evaluated with AUC, KS, lift by decile and precision–recall, then set score cut-offs with the campaign team.',
      'Monitored score distributions and performance after launch.',
    ],
    outcome: 'Ranked customer lists for e-commerce, international money transfer and loan campaigns, so each campaign could start with the customers most likely to respond.',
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
    featured: true,
    role: 'Data Scientist',
    year: '',
    problem: 'Fraudulent activity hides inside a very large volume of normal transactions. Reviewers need a short, well-ranked list of suspicious cases rather than every unusual transaction.',
    approach: [
      'Profiled normal behavior per customer and per channel.',
      'Engineered features on transaction velocity, amounts, counterparties and time of day.',
      'Combined rule-based checks with statistical outlier scores and machine learning signals.',
      'Reviewed flagged cases with the business to refine rules and reduce false alarms.',
    ],
    outcome: 'Signals and rules that help the team focus review effort on the most suspicious activity.',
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
    featured: false,
    role: 'Data Analyst / Data Scientist',
    year: '',
    problem: 'Many customers sign up but never become active users. Without a clear view of each step, it is hard to tell where people drop off and why.',
    approach: [
      'Defined the key lifecycle stages from onboarding to repeat use.',
      'Built stage-by-stage conversion tables from event and transaction data.',
      'Compared drop-off across customer groups and channels.',
      'Presented the friction points to product and marketing teams.',
    ],
    outcome: 'A clear map of where customers drop off, used to prioritize product and campaign improvements.',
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
    featured: true,
    role: 'Data Scientist',
    year: '',
    problem: 'Treating all customers the same hides very different behaviors. The business needed groups it could act on: who to grow, who to keep and who to win back.',
    approach: [
      'Aggregated transaction history into recency, frequency and monetary measures per customer.',
      'Scored and binned RFM values, then explored clustering to refine the groups.',
      'Profiled each segment by products, channels and demographics.',
      'Turned each segment into a recommended business action.',
    ],
    outcome: 'Customer segments with clear descriptions and suggested actions for marketing and product teams.',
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
    featured: false,
    role: 'Data Analyst',
    year: '',
    problem: 'Click and impression numbers alone do not show whether digital campaigns bring valuable customers.',
    approach: [
      'Linked campaign data to downstream sign-ups and customer activity.',
      'Compared reach, cost and conversion across channels and creatives.',
      'Built recurring reports for the marketing team.',
    ],
    outcome: 'Reporting that lets the marketing team move budget toward campaigns that bring active customers.',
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
    featured: false,
    role: 'Data Analyst',
    year: '',
    problem: 'Payroll customers receive regular income through their accounts, but their behavior after payday was not well understood.',
    approach: [
      'Identified payroll inflows and their timing.',
      'Analyzed spending, saving and transfer patterns around payday.',
      'Profiled payroll customer groups for product and campaign design.',
    ],
    outcome: 'A clearer picture of payroll customers that informs products built around salary accounts.',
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
    featured: false,
    role: 'Data Scientist',
    year: '',
    problem: 'Analysts and models were each rebuilding similar data from raw tables, which was slow and led to inconsistent numbers.',
    approach: [
      'Wrote SQL and Hive transformations from raw transaction data to clean analytical tables.',
      'Designed shared customer-level feature tables reused across models and reports.',
      'Documented tables and added data quality checks.',
    ],
    outcome: 'Reusable, documented tables that make new models and reports faster to build and more consistent.',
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
    featured: false,
    role: 'Data Scientist',
    year: '',
    problem: 'Repayment reminders need accurate, up-to-date amounts for every borrower, and preparing them by hand every day is slow and error-prone.',
    approach: [
      'Computed upcoming, outstanding and overdue amounts per borrower.',
      'Built the customer attributes that reminder messages use.',
      'Automated the daily job with Python and SQL.',
    ],
    outcome: 'A repeatable daily workflow that keeps reminder data accurate without manual preparation.',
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
    featured: true,
    role: 'Master’s researcher',
    year: '2026',
    problem: 'For a nonlinear system, it is hard to know which starting states will settle back to equilibrium. Classical Lyapunov methods need a hand-crafted function, which is difficult for complex systems.',
    approach: [
      'Reproduced a spectral-method pipeline for Koopman-based stability analysis in Python.',
      'Approximated the Koopman operator with standard EDMD and with Analytic EDMD.',
      'Constructed Lyapunov functions from the approximated Koopman eigenfunctions.',
      'Estimated regions of attraction on the competitive Lotka–Volterra system and the damped pendulum.',
      'Compared how accurately each method recovers eigenvalues and how large a region each certifies.',
    ],
    outcome: 'A comparison showing that the two methods differ clearly in spectral accuracy, and that this difference matters most for the non-polynomial pendulum system.',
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
    featured: false,
    role: 'Exchange participant',
    year: '2024',
    problem: 'Cameras raise privacy concerns. WiFi signals already fill most rooms and change when people move, which could make them a camera-free way to detect people.',
    approach: [
      'Collected and explored WiFi Channel State Information (CSI).',
      'Cleaned and processed the signals.',
      'Applied machine learning to detect human presence.',
    ],
    outcome: 'Hands-on experience with signal data and sensing research during the Sakura Science program in Japan.',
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
    featured: false,
    role: 'Exchange participant',
    year: '2024',
    problem: 'Air quality changes over time and between places. Understanding these patterns is a first step toward better monitoring.',
    approach: [
      'Cleaned air quality measurements.',
      'Explored trends and patterns in pollutant levels.',
      'Visualized the results.',
    ],
    outcome: 'An exploratory analysis of air pollution patterns, carried out during the Sakura Science program in Japan.',
  },
]

export default projects
