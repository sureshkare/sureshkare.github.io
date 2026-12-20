import { Download } from 'lucide-react'
import { Section } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { about, profile } from '@/data/portfolio'

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-10 md:grid-cols-[1fr_16rem]">
        <div className="space-y-5 text-[1.05rem] leading-relaxed">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <aside className="flex flex-col gap-6">
          <dl className="space-y-4">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="mt-0.5 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <Button asChild variant="outline" className="self-start">
            <a href={profile.resumeUrl} download="Suresh_Kare_Resume.pdf">
              <Download /> Download resume
            </a>
          </Button>
        </aside>
      </div>
    </Section>
  )
}
