import { ArrowRight, Mail } from 'lucide-react'
import { HeroNetworkBackground } from '@/components/HeroNetworkBackground'
import { Button } from '@/components/ui/button'
import { impact, profile } from '@/data/portfolio'

export function Hero() {
  return (
    <section id="top" className="relative -mt-16 overflow-hidden pt-16">
      <HeroNetworkBackground />
      {/* Fades keep the copy readable over the network. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

      <div className="relative mx-auto max-w-5xl px-5 pb-20 pt-20 sm:px-6 md:pb-28 md:pt-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          {profile.role} · {profile.company}
        </p>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">{profile.name}</h1>
        <p className="mt-3 text-xl text-muted-foreground sm:text-2xl">{profile.title}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{profile.summary}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href="#projects">
              View outcomes <ArrowRight />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact">
              <Mail /> Get in touch
            </a>
          </Button>
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {impact.map((item) => (
            <div key={item.value} className="bg-background/90 p-5 backdrop-blur">
              <dt className="sr-only">{item.label}</dt>
              <dd>
                <span className="block font-mono text-2xl font-medium text-primary">{item.value}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{item.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
