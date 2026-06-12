import { RouterProvider } from 'react-router'
import { CartProvider } from '@/components/cart/CartProvider'
import { router } from '@/routes/router'

function App() {
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  )
}

export default App
