"use client"

import React, { createContext, useState, useCallback } from "react"
import { useAuth } from "./AuthContext"

const TaskContext = createContext()

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { token } = useAuth()

  const apiCall = useCallback(
    async (url, method = "GET", data = null) => {
      try {
        const options = {
          method,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }

        if (data) {
          options.body = JSON.stringify(data)
        }

        const response = await fetch(url, options)
        const result = await response.json()

        if (!response.ok) {
          // Handle validation errors (array) or single error messages
          if (result.errors && Array.isArray(result.errors)) {
            const errorMessages = result.errors.map((err) => err.msg || err.message).join(", ")
            throw new Error(errorMessages)
          }
          throw new Error(result.error || result.message || "API call failed")
        }

        return result
      } catch (err) {
        throw err
      }
    },
    [token],
  )

  const fetchTasks = useCallback(
    async (filters = {}) => {
      setLoading(true)
      setError(null)
      try {
        const params = new URLSearchParams()
        if (filters.status && filters.status.trim()) {
          params.append("status", filters.status.trim())
        }
        if (filters.search && filters.search.trim()) {
          params.append("search", filters.search.trim())
        }
        if (filters.sortBy && filters.sortBy.trim()) {
          params.append("sortBy", filters.sortBy.trim())
        }

        const baseUrl = "http://localhost:5000/api/tasks"
        const url = params.toString() ? `${baseUrl}?${params}` : baseUrl
        const result = await apiCall(url)
        setTasks(Array.isArray(result) ? result : [])
        return result
      } catch (err) {
        setError(err.message)
        return []
      } finally {
        setLoading(false)
      }
    },
    [apiCall],
  )

  const createTask = useCallback(
    async (taskData) => {
      setLoading(true)
      setError(null)
      try {
        const result = await apiCall("http://localhost:5000/api/tasks", "POST", taskData)
        setTasks((prevTasks) => [...prevTasks, result.task])
        return { success: true, task: result.task }
      } catch (err) {
        setError(err.message)
        return { success: false, error: err.message }
      } finally {
        setLoading(false)
      }
    },
    [apiCall],
  )

  const updateTask = useCallback(
    async (id, taskData) => {
      setLoading(true)
      setError(null)
      try {
        const result = await apiCall(`http://localhost:5000/api/tasks/${id}`, "PUT", taskData)
        setTasks((prevTasks) => prevTasks.map((t) => (t._id === id ? result.task : t)))
        return { success: true, task: result.task }
      } catch (err) {
        setError(err.message)
        return { success: false, error: err.message }
      } finally {
        setLoading(false)
      }
    },
    [apiCall],
  )

  const deleteTask = useCallback(
    async (id) => {
      setLoading(true)
      setError(null)
      try {
        await apiCall(`http://localhost:5000/api/tasks/${id}`, "DELETE")
        setTasks((prevTasks) => prevTasks.filter((t) => t._id !== id))
        return { success: true }
      } catch (err) {
        setError(err.message)
        return { success: false, error: err.message }
      } finally {
        setLoading(false)
      }
    },
    [apiCall],
  )

  return (
    <TaskContext.Provider value={{ tasks, loading, error, fetchTasks, createTask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  )
}

export const useTask = () => {
  const context = React.useContext(TaskContext)
  if (!context) {
    throw new Error("useTask must be used within TaskProvider")
  }
  return context
}
