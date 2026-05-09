import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import CartProvider from './pages/day5/Context/CartContext.jsx'
import CartProvider from './pages/day6/Context/CartContext.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthProvider from './pages/day6/Context/AuthContext.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
    <CartProvider>
    <App />
    </CartProvider>
    </AuthProvider>
    </BrowserRouter>
  </StrictMode>,

)
