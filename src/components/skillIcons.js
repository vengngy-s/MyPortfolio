import {
  Bot,
  BrainCircuit,
  Braces,
  Calculator,
  ChartArea,
  ChartColumn,
  ChartLine,
  ChartPie,
  ChartSpline,
  CodeXml,
  Database,
  DatabaseZap,
  FileSpreadsheet,
  Focus,
  GitBranch,
  Grid3x3,
  Hexagon,
  History,
  Network,
  NotebookPen,
  RefreshCw,
  Repeat,
  Rocket,
  ScanEye,
  Sigma,
  Sparkles,
  Split,
  Table2,
  Target,
  Trees,
  Boxes,
  Zap,
  Code,
} from 'lucide-react'

/**
 * Icon shown next to each skill (scrolling strip and skills explorer).
 * Keys must match the skill names in src/data/skills.js exactly.
 * A skill without an entry here gets the default icon.
 * Browse icons at https://lucide.dev/icons, import them above and add a line.
 */
export const SKILL_ICONS = {
  Python: Code,
  SQL: Database,
  R: Sigma,
  Excel: FileSpreadsheet,

  'Logistic Regression': ChartSpline,
  'Decision Tree': Network,
  'Random Forest': Trees,
  XGBoost: Rocket,
  LightGBM: Zap,
  SVM: Split,
  Clustering: Boxes,
  'Predictive Modeling': Target,

  'Neural Networks': BrainCircuit,
  CNN: ScanEye,
  RNN: Repeat,
  LSTM: History,
  GRU: RefreshCw,
  'Attention Mechanisms': Focus,
  'Generative AI': Sparkles,
  'AI Agents': Bot,

  Pandas: Table2,
  NumPy: Grid3x3,
  Matplotlib: ChartLine,
  Seaborn: ChartArea,
  'Statistical Analysis': Calculator,
  'Data Visualization': ChartPie,

  'Git & GitHub': GitBranch,
  'Jupyter Notebook': NotebookPen,
  DBeaver: DatabaseZap,
  Hive: Hexagon,
  'Power BI': ChartColumn,
  'VS Code': CodeXml,
}

export const DEFAULT_SKILL_ICON = Braces
export const skillIcon = (name) => SKILL_ICONS[name] ?? DEFAULT_SKILL_ICON
