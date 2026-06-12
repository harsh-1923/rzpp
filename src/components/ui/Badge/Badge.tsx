import type { HTMLAttributes } from 'react'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  count: number
  /** Counts above this render as `{max}+`. */
  max?: number
}

/**
 * Small count pill. Renders nothing when the count is zero. Presentational — the
 * consumer should convey the count in an accessible name and mark this aria-hidden.
 */
export function Badge({ count, max = 9, className = '', ...rest }: BadgeProps) {
  if (count <= 0) return null

  return (
    <span
      className={`inline-flex min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[0.625rem] font-semibold leading-4 text-white ${className}`}
      {...rest}
    >
      {count > max ? `${max}+` : count}
    </span>
  )
}
