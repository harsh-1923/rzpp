import { createBrowserRouter } from 'react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { CartPage } from './CartPage'
import { CataloguePage } from './CataloguePage'
import { ErrorPage } from './ErrorPage'
import { ProductDetailPage } from './ProductDetailPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <CataloguePage /> },
      { path: 'product/:id', element: <ProductDetailPage /> },
      { path: 'cart', element: <CartPage /> },
    ],
  },
])
