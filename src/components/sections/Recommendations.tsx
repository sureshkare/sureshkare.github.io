import { Section } from '@/components/Section'
import { LinkedInIcon } from '@/components/brand-icons'
import { profile, recommendations } from '@/data/portfolio'

export function Recommendations() {
  if (!recommendations.length) return null
  return (
    <Section id="recommendations" title="Recommendations">
      <div className="grid gap-6 md:grid-cols-2">
        {recommendations.map((rec) => (
          <figure key={rec.name} className="rounded-xl border border-border bg-card p-6">
            <blockquote className="leading-relaxed">“{rec.quote}”</blockquote>
            <figcaption className="mt-4 text-sm">
              <span className="font-semibold">{rec.name}</span>
              <span className="text-muted-foreground"> · {rec.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <a href={`${profile.linkedin}details/recommendations/`} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:underline">
        <LinkedInIcon className="size-4" /> See all on LinkedIn
      </a>
    </Section>
  )
}
