import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import { router } from './Routs/Routs.jsx'
import CardProvider from './providers/CardProvider.jsx'
import { Toaster } from 'react-hot-toast'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CardProvider>
      <RouterProvider router={router} />
    </CardProvider>
    <Toaster position='botom-right'/>
  </StrictMode>,
)
