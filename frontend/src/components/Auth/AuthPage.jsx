"use client"

import { useState } from "react"
import { LoginForm } from "./LoginForm"
import { SignupForm } from "./SignupForm"
import "./AuthPage.css"

export const AuthPage = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Task Tracker</h1>
          <p>Manage your team's tasks efficiently</p>
        </div>

        {isLogin ? (
          <>
            <LoginForm onSuccess={onAuthSuccess} />
            <div className="auth-toggle">
              Don't have an account? <button onClick={() => setIsLogin(false)}>Sign Up</button>
            </div>
          </>
        ) : (
          <>
            <SignupForm onSuccess={onAuthSuccess} />
            <div className="auth-toggle">
              Already have an account? <button onClick={() => setIsLogin(true)}>Login</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
