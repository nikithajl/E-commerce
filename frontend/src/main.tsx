import React from 'react'
import ReactDOM from 'react-dom/client'
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async' 
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.tsx'
import './index.css'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { StoreProvider } from './Store.tsx'
import CartPage from './pages/CartPage.tsx'
import SigninPage from './pages/SigninPage.tsx'
import SignupPage from './pages/SignupPage.tsx'
import ShippingAddressPage from './pages/ShippingAddressPage.tsx'
import PaymentMethodPage from './pages/PaymentMethodPage.tsx'
import ProtectedRoute from './components/ProtectedRoute.tsx'
import PlaceOrderPage from './pages/PlaceOrderPage.tsx'
import OrderPage from './pages/OrderPage.tsx'
import OrderHistoryPage from './pages/OrderHistoryPage.tsx'
import ProductListPage from './pages/Admin/ProductListPage.tsx'
import CreateProductPage from './pages/Admin/CreateProductsPage.tsx'
import AdminRoute from './components/AdminRoute.tsx'
import LoadingPage from './pages/LoadingPage.tsx'
import CheckoutSuccess from './pages/CheckoutSuccess.tsx'
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';



const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path="/$" element={<LoadingPage />} />
      <Route path='/signin' element={<SigninPage />} />
      <Route path='/signup' element={<SignupPage />} />
      <Route path='/' element={<App/>} >
        <Route index={true} element={<HomePage />} />      
        <Route path="product/:slug" element={<ProductPage />} />
        <Route path='cart' element={<CartPage />} />
        <Route path="" element={<ProtectedRoute />}>
          <Route path='shipping' element={<ShippingAddressPage />} />
          <Route path='payment' element={<PaymentMethodPage />} />
          <Route path='placeorder' element={<PlaceOrderPage />} />
          <Route path ='checkout-success' element={<CheckoutSuccess />} />
          <Route path="/order/:id" element={<OrderPage />} />
          <Route path="/orderhistory" element={<OrderHistoryPage />} />
          <Route path ="" element ={<AdminRoute />}>
            <Route path='/admin/productlist' element={<ProductListPage />} />
            <Route path='/admin/createproduct' element={<CreateProductPage />} />
          </Route>
        </Route>
        </Route>
      </Route>
  )
);

const queryClient = new QueryClient()
const STRIPE_KEY = loadStripe('pk_test_51PARuNSHyr4ckR1auyrRwRdH9P0lZKKOIpWBYmVv62oZQa48h5iIshEbaePK7nrU8qNSfFdrH2fpf60nG69dXfx9007rb0rhzT');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StoreProvider>
      <Elements stripe={STRIPE_KEY}>
        <HelmetProvider> 
          <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
            <ReactQueryDevtools initialIsOpen={false}  />
          </QueryClientProvider>
        </HelmetProvider>
      </Elements>
    </StoreProvider>  
  </React.StrictMode>
)
