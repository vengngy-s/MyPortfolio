import { BrainCircuit, ChartScatter, CodeXml, GitBranch, Sparkles, Wrench, Database } from 'lucide-react'
import skills from '../data/skills'
import Section, { Tag } from './Section'

// Icons available to skill groups in src/data/skills.js.
// To use another Lucide icon, import it above and add it here.
const ICONS = { Code2: CodeXml, CodeXml, GitBranch, BrainCircuit, ChartScatter, Wrench, Sparkles, Database }

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" lede="The methods and tools I use, grouped by area.">
      <div className="grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2">
        {skills.map((g, i) => {
          const Icon = ICONS[g.icon] ?? Sparkles
          const spanLast = skills.length % 2 === 1 && i === skills.length - 1
          return (
            <div key={g.group} className={`bg-paper p-6 md:p-7 ${spanLast ? 'sm:col-span-2' : ''}`}>
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Icon className="size-[1.1rem]" aria-hidden="true" />
                </span>
                <h3 className="font-semibold">{g.group}</h3>
                <span className="ml-auto text-[0.85rem] text-ink-2 tabular-nums">{g.items.length}</span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
