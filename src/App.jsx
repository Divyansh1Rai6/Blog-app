import { useState } from 'react'
import Home from './pages/Home'
import Write from './pages/Write'
import AuthPage from './pages/AuthPage'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { createBrowserRouter , RouterProvider, Outlet } from 'react-router-dom'

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <>
        <Navbar />
        <Outlet />
        </>
      ),
      children: [
        {path: '/', element: <Home />},
        {path: '/write', element: <Write />},
        {path: '/login', element: <AuthPage />},
      ],
    },
    
      
  ])
  return <RouterProvider router={router} />

}

export default App
