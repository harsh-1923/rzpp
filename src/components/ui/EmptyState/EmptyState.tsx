import type { ReactNode } from 'react'
import { Link } from 'react-router'

export interface EmptyStateProps {
  heading: string
  message: string
  linkTo?: string
  linkLabel?: string
  children?: ReactNode
}

export function EmptyState({ heading, message, linkTo, linkLabel, children }: EmptyStateProps) {
  return (
    <section className="py-16 text-center">
      <h1 className="text-2xl font-bold tracking-tight">{heading}</h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">{message}</p>
      {linkTo && linkLabel ? (
        <Link to={linkTo} className="mt-4 inline-block text-sky-600 underline">
          {linkLabel}
        </Link>
      ) : null}
      {children}
    </section>
  )
}
