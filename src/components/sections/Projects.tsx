import { Section } from '@/components/Section'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { projects } from '@/data/portfolio'

export function Projects() {
  return (
    <Section id="projects" title="Projects & outcomes" lead="Enterprise platforms I have designed, built and kept running in production.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Card key={project.name} className={i === 0 ? 'md:col-span-2' : undefined}>
            <CardHeader>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <CardTitle>{project.name}</CardTitle>
                <span className="font-mono text-xs text-muted-foreground">{project.period}</span>
              </div>
              <p className="text-sm text-muted-foreground">{project.role}</p>
            </CardHeader>
            <CardContent className={i === 0 ? 'grid gap-6 md:grid-cols-[1fr_15rem]' : undefined}>
              <div>
                <p className="leading-relaxed">{project.summary}</p>
                <ul className="mt-4 space-y-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-muted-foreground/60" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={i === 0 ? 'flex flex-col gap-4 md:border-l md:border-border md:pl-6' : 'mt-6 flex flex-col gap-4 border-t border-border pt-5'}>
                <p>
                  <span className="block font-mono text-xl font-medium text-primary">{project.outcome.value}</span>
                  <span className="text-sm text-muted-foreground">{project.outcome.label}</span>
                </p>
                <div className="flex flex-wrap gap-1.5" aria-label="Stack">
                  {project.stack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}
