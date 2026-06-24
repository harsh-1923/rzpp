import { RouterProvider } from 'react-router'
import { CartProvider } from '@/components/cart/CartProvider'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { router } from '@/routes/router'

function App() {
  return (
    <ErrorBoundary>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </ErrorBoundary>
  )
}

export default App
