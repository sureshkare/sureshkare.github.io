import { ArrowUp } from 'lucide-react'
import { profile } from '@/data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:px-6">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-foreground">
          Back to top <ArrowUp className="size-4" />
        </a>
      </div>
    </footer>
  )
}
