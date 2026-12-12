import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import DestinationListPage from './pages/DestinationListPage.tsx'
import AddDestinationPage from './pages/AddDestinationPage.tsx'
import ModifyDestinationPage from './pages/ModifyDestinationPage.tsx'
import MainLayout from './layouts/MainLayout.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import { DestinationProvider } from './context/DestinationContext.tsx'
import { ThemeProvider } from './context/ThemeContext.tsx'


const router = createBrowserRouter([ 
  {
    element: <MainLayout/>,
    children:[
      {
        path: "/", 
        element: <DestinationListPage/>
      },
      { 
        path: "/destination/new", 
        element: <AddDestinationPage/>
      },
      {
        path: "/destination/:id", 
        element: <ModifyDestinationPage/>
      }
    ]
  },
  {
    path: "*",
    element: <NotFoundPage />
  },
    {
    path: "/destinationNotFound/:id",
    element: <NotFoundPage />
  }
])


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DestinationProvider>
      <ThemeProvider>
        <RouterProvider router={router}/>
      </ThemeProvider>  
    </DestinationProvider>
  </StrictMode>,
)
