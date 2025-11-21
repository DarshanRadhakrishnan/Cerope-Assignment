// src/App.js
import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Setup from './pages/Setup'
import MyProfile from './pages/MyProfile'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="bg-gray-50 min-h-screen">
          <header className="p-4 border-b bg-white">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <Link to="/" className="font-bold">Cerope</Link>
              <nav className="flex gap-4">
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
                <Link to="/profile">My Profile</Link>
              </nav>
            </div>
          </header>

          <main className="max-w-6xl mx-auto py-8">
            <Routes>
              <Route path="/" element={<div className="text-center p-8">Welcome to Cerope — <Link to="/register" className="text-indigo-600">Get started</Link></div>} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/setup" element={<ProtectedRoute><Setup /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><MyProfile /></ProtectedRoute>} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}

