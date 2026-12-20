import { Section } from '@/components/Section'
import { education } from '@/data/portfolio'

export function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="divide-y divide-border border-y border-border">
        {education.map((item) => (
          <li key={item.degree} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
            <div>
              <h3 className="font-semibold">{item.degree}</h3>
              {item.school && <p className="mt-0.5 text-muted-foreground">{item.school}</p>}
            </div>
            <p className="font-mono text-sm text-muted-foreground">
              {item.period} · Grade {item.grade}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
