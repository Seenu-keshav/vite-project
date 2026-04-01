import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import Layout from './pages/Layout'
import router from './Router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router}>
  <Layout />
  </RouterProvider>
  </StrictMode>,
)

//react-router -> single pager application
//railwind css -> for styling





