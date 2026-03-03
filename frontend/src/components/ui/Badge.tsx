interface BadgeProps {
  children: React.ReactNode
  className?: string
}

export default function Badge({ children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs font-bold rounded-full border border-line text-ink-muted bg-soft ${className}`}
    >
      {children}
    </span>
  )
}
