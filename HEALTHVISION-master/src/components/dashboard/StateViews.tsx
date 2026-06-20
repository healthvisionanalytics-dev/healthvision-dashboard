import { Inbox, Loader, TriangleAlert, Sparkles } from 'lucide-react'

export function LoadingState({
  message = 'Loading…',
}: {
  message?: string
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white py-16 text-center">
      <Loader size={24} className="animate-spin text-gold" />
      <p className="text-sm text-text-primary/55">{message}</p>
    </div>
  )
}

export function EmptyState({
  title = 'Nothing to show yet',
  message,
}: {
  title?: string
  message?: string
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-gray-300 bg-white py-16 text-center">
      <Inbox size={26} className="text-text-primary/30" />
      <p className="text-sm font-medium text-text-primary/70">{title}</p>
      {message && (
        <p className="max-w-sm text-xs text-text-primary/45">{message}</p>
      )}
    </div>
  )
}

export function ErrorState({
  title = 'Something went wrong',
  message,
}: {
  title?: string
  message?: string
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50/50 py-16 text-center">
      <TriangleAlert size={26} className="text-red-500" />
      <p className="text-sm font-medium text-red-700">{title}</p>
      {message && (
        <p className="max-w-sm text-xs text-red-600/70">{message}</p>
      )}
    </div>
  )
}

/**
 * Banner shown at the top of non-pilot module dashboards to make their
 * demo / roadmap status explicit and set expectations honestly.
 */
export function RoadmapNotice({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-start gap-3 rounded-lg border border-gold/30 bg-gold/5 px-4 py-3">
      <Sparkles size={16} className="mt-0.5 shrink-0 text-gold-muted" />
      <p className="text-xs leading-relaxed text-text-primary/70">{children}</p>
    </div>
  )
}
