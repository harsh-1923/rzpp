import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ReactNode } from 'react'

export interface DialogContentProps {
  /** Accessible dialog title (required by the dialog pattern). */
  title: string
  description?: string
  children: ReactNode
  className?: string
}

/**
 * Styled content for a right-side drawer. Wraps Radix's Portal + Overlay + Content
 * so focus trapping, focus restore, Escape-to-close and scroll locking come for
 * free (see the accessibility rule — wrap Radix rather than hand-roll the dialog).
 *
 * The `Dialog` namespace (Root/Trigger/Close/Content) is assembled in `index.ts`.
 */
export function DialogContent({ title, description, children, className = '' }: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-40 bg-slate-900/40 motion-reduce:transition-none" />
      <DialogPrimitive.Content
        // Opt out of Radix's "missing description" warning when none is provided.
        {...(description ? {} : { 'aria-describedby': undefined })}
        className={`fixed inset-y-0 right-0 z-50 flex h-svh w-full max-w-sm flex-col gap-4 bg-white p-5 shadow-xl outline-none dark:bg-slate-900 ${className}`}
      >
        <div className="flex items-start justify-between gap-4">
          <DialogPrimitive.Title className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </DialogPrimitive.Title>
          <DialogPrimitive.Close
            aria-label="Close"
            className="rounded p-1 text-slate-500 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 motion-reduce:transition-none dark:hover:bg-slate-800"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="h-5 w-5"
            >
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            </svg>
          </DialogPrimitive.Close>
        </div>
        {description ? (
          <DialogPrimitive.Description className="text-sm text-slate-500 dark:text-slate-400">
            {description}
          </DialogPrimitive.Description>
        ) : null}
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}
