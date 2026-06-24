import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

/**
 * Route-level error fallback. Displayed by React Router when a loader, action,
 * or component within the route tree throws. Handles both `Response`-based
 * errors (e.g. 404) and unexpected exceptions.
 */
export function ErrorPage() {
  const error = useRouteError()

  let heading = 'Something went wrong'
  let message = 'An unexpected error occurred. Please try again later.'

  if (isRouteErrorResponse(error)) {
    heading = error.status === 404 ? 'Page not found' : `Error ${error.status}`
    message =
      error.status === 404
        ? "We couldn't find the page you were looking for."
        : (error.statusText || message)
  } else if (error instanceof Error) {
    message = error.message
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-slate-50 p-4 text-center dark:bg-slate-950">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        {heading}
      </h1>
      <p className="max-w-md text-slate-600 dark:text-slate-300">{message}</p>
      <Link
        to="/"
        className="inline-flex h-10 items-center justify-center rounded-md bg-sky-600 px-4 text-sm font-medium text-white transition hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
      >
        Go to homepage
      </Link>
    </div>
  )
}
