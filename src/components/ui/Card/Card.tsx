import type { HTMLAttributes } from 'react'

export const cardSurfaceClass =
  'rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'

export type CardProps = HTMLAttributes<HTMLDivElement>

export function Card({ className = '', ...rest }: CardProps) {
  return <div className={`${cardSurfaceClass} ${className}`} {...rest} />
}
