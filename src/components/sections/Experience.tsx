import { Award, BadgeCheck } from 'lucide-react'
import { Section } from '@/components/Section'
import { Badge } from '@/components/ui/badge'
import { achievement, certifications, experience } from '@/data/portfolio'

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      lead="Nearly four years at Dhan AI, promoted twice: from Junior Software Developer to SDE 1 to SDE 2."
    >
      <ol className="relative space-y-12 border-l border-border pl-6 sm:pl-8">
        {experience.map((role) => (
          <li key={role.title} className="relative">
            <span
              aria-hidden="true"
              className={
                'absolute top-1.5 -left-[calc(1.5rem+5px)] size-2.5 rounded-full ring-4 ring-background sm:-left-[calc(2rem+5px)] ' +
                (role.current ? 'bg-primary' : 'bg-muted-foreground/50')
              }
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">
                {role.title} <span className="font-normal text-muted-foreground">· {role.company}</span>
              </h3>
              <p className="font-mono text-sm text-muted-foreground">{role.period}</p>
            </div>
            <ul className="mt-4 space-y-2.5 text-[0.975rem] leading-relaxed">
              {role.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-muted-foreground/60" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Environment">
              {role.environment.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 text-lg font-semibold">Achievements & certifications</h3>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {[{ ...achievement, icon: Award }, ...certifications.map((c) => ({ ...c, icon: BadgeCheck }))].map((item) => (
          <li key={item.title} className="flex gap-4 rounded-xl border border-border bg-accent/50 p-5">
            <item.icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h4 className="font-semibold">{item.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
