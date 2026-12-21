/**
 * SKILLS
 * Add a skill: put a new string in the `items` list of the right group.
 * Add a group: copy one object. `icon` is any Lucide icon name
 * from https://lucide.dev/icons (written in PascalCase, e.g. 'BrainCircuit')
 * — the name must also be listed in src/components/Skills.jsx ICONS.
 */

const skills = [
  {
    group: 'Programming & data',
    icon: 'Code2',
    items: ['Python', 'SQL', 'R', 'Excel'],
  },
  {
    group: 'Machine learning',
    icon: 'GitBranch',
    items: [
      'Logistic Regression',
      'Decision Tree',
      'Random Forest',
      'XGBoost',
      'LightGBM',
      'SVM',
      'Clustering',
      'Predictive Modeling',
    ],
  },
  {
    group: 'Deep learning & AI',
    icon: 'BrainCircuit',
    items: [
      'Neural Networks',
      'CNN',
      'RNN',
      'LSTM',
      'GRU',
      'Attention Mechanisms',
      'Generative AI',
      'AI Agents',
    ],
  },
  {
    group: 'Analytics & visualization',
    icon: 'ChartScatter',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Statistical Analysis', 'Data Visualization'],
  },
  {
    group: 'Tools & technologies',
    icon: 'Wrench',
    items: ['Git & GitHub', 'Jupyter Notebook', 'DBeaver', 'Hive', 'Power BI', 'VS Code'],
  },
]

export default skills
