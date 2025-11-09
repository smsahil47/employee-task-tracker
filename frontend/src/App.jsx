"use client"

import { useEffect, useState } from "react"
import { AuthProvider, useAuth } from "./context/AuthContext"
import { TaskProvider } from "./context/TaskContext"
import { AuthPage } from "./components/Auth/AuthPage"
import { Dashboard } from "./components/Dashboard/Dashboard"
import "./App.css"

function AppContent() {
  const { isAuthenticated, token } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="loading-app">Loading...</div>
  }

  return isAuthenticated || token ? (
    <TaskProvider>
      <Dashboard />
    </TaskProvider>
  ) : (
    <AuthPage onAuthSuccess={() => {}} />
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
