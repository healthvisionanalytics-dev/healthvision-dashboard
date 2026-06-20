import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/* ChartCard — titled white card wrapper for a chart or panel         */
/* ------------------------------------------------------------------ */

export function ChartCard({
  title,
  subtitle,
  action,
  children,
  className,
  bodyClassName,
}: {
  title: string
  subtitle?: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <section
      className={cn(
        'flex flex-col rounded-lg border border-gray-200 bg-white shadow-sm',
        className
      )}
    >
      <header className="flex items-start justify-between gap-3 border-b border-gray-100 px-4 py-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-navy">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-text-primary/50">{subtitle}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </header>
      <div className={cn('p-4', bodyClassName)}>{children}</div>
    </section>
  )
}
