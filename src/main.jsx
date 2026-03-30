import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ProductProvider } from './context/ProductContext'
import { LocaleProvider } from './context/LocaleContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LocaleProvider>
        <ProductProvider>
          <App />
        </ProductProvider>
      </LocaleProvider>
    </BrowserRouter>
  </StrictMode>,
)
