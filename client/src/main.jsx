import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import TrainerProfile from './pages/TrainerProfile.jsx'
import Dashboard from './pages/Dashboard.jsx'

const qc = new QueryClient()

function Layout({ children }){
  return (
    <div className="max-w-6xl mx-auto p-4">
      <header className="flex items-center justify-between py-4">
        <Link to="/" className="text-xl font-bold">Fitness Booking</Link>
        <nav className="flex gap-4">
          <Link to="/explore" className="text-sm">Explore</Link>
          <Link to="/dashboard" className="text-sm">Dashboard</Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}

function App(){
  return (
    <QueryClientProvider client={qc}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/trainer/:id" element={<TrainerProfile />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

createRoot(document.getElementById('root')).render(<App/>)
