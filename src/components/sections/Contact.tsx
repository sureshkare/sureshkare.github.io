import { Check, Copy, Mail, Phone } from 'lucide-react'
import { useState } from 'react'
import { GitHubIcon, LinkedInIcon } from '@/components/brand-icons'
import { Section } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { profile } from '@/data/portfolio'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

export function Contact() {
  const [copied, setCopied] = useState(false)

  const onCopy = async () => {
    if (await copyText(profile.email)) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  const links = [
    { href: `mailto:${profile.email}`, label: 'Email', value: profile.email, icon: <Mail className="size-4" /> },
    { href: profile.linkedin, label: 'LinkedIn', value: 'linkedin.com/in/sureshkare', icon: <LinkedInIcon className="size-4" />, external: true },
    { href: profile.github, label: 'GitHub', value: 'github.com/sureshkare', icon: <GitHubIcon className="size-4" />, external: true },
    { href: profile.phoneHref, label: 'Phone', value: profile.phone, icon: <Phone className="size-4" /> },
  ]

  return (
    <Section id="contact" title="Get in touch" lead="Open to conversations about backend, distributed systems and full stack roles. Email is the fastest way to reach me.">
      <div className="flex flex-wrap items-center gap-3">
        <Button size="lg" onClick={onCopy}>
          {copied ? <Check /> : <Copy />}
          {copied ? 'Email copied' : 'Copy email'}
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={`mailto:${profile.email}`}>
            <Mail /> Send an email
          </a>
        </Button>
        <span role="status" aria-live="polite" className="sr-only">
          {copied ? 'Email address copied to clipboard' : ''}
        </span>
      </div>

      <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.label} className="bg-background">
            <a
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="flex items-center gap-4 p-5 transition-colors hover:bg-muted"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">{link.icon}</span>
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">{link.label}</span>
                <span className="block truncate font-medium">{link.value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
