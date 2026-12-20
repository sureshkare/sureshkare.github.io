import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Section({
  id,
  title,
  lead,
  children,
  className,
}: {
  id: string
  title: string
  lead?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('border-t border-border py-20 md:py-24', className)}>
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <header className="mb-10 max-w-2xl">
          <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          {lead && <p className="mt-3 text-muted-foreground">{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
