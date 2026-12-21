/**
 * WORK EXPERIENCE
 * Add a new job by copying one object and placing it at the TOP (newest first).
 *   role         – job title (required)
 *   organization – company name, or a general description if you prefer not to name it
 *   period       – e.g. '2025 – Present'. Leave '' to hide.
 *   location     – optional
 *   summary      – one sentence about the role (optional)
 *   highlights   – bullet list of responsibilities / achievements
 *   tags         – tools or skills used (optional)
 */

const experience = [
  {
    role: 'Data Scientist',
    organization: 'Banking and financial services',
    period: '',
    location: 'Phnom Penh, Cambodia',
    summary:
      'Building predictive models and analytics that guide marketing, product and risk decisions.',
    highlights: [
      'Develop predictive models to support business and marketing strategies.',
      'Perform customer propensity modeling and customer segmentation.',
      'Conduct exploratory data analysis and statistical analysis.',
      'Perform data preprocessing, feature engineering and variable selection.',
      'Build, evaluate and optimize machine learning models.',
      'Monitor model performance using statistical metrics.',
      'Support business teams with data-driven insights.',
      'Automate analytical workflows using Python and SQL.',
    ],
    tags: ['Python', 'SQL', 'Hive', 'XGBoost', 'LightGBM', 'Power BI'],
  },
]

export default experience
