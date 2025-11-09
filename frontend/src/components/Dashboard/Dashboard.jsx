"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { useTask } from "../../context/TaskContext"
import { TaskForm } from "../Tasks/TaskForm"
import { TaskList } from "../Tasks/TaskList"
import { TaskFilters } from "../Tasks/TaskFilters"
import "./Dashboard.css"

export const Dashboard = () => {
  const { user, logout } = useAuth()
  const { tasks, loading, error, fetchTasks, createTask, updateTask, deleteTask } = useTask()
  const [editingTask, setEditingTask] = useState(null)
  const [filters, setFilters] = useState({})
  const [successMessage, setSuccessMessage] = useState("")
  const [formKey, setFormKey] = useState(0)

  useEffect(() => {
    fetchTasks(filters)
  }, [filters, fetchTasks])

  const handleCreateTask = async (taskData) => {
    const result = await createTask(taskData)
    if (result.success) {
      setSuccessMessage("Task created successfully!")
      setTimeout(() => setSuccessMessage(""), 3000)
      setEditingTask(null)
      setFormKey((prev) => prev + 1)
      await fetchTasks(filters)
    }
  }

  const handleUpdateTask = async (taskData) => {
    if (!editingTask) return
    const result = await updateTask(editingTask._id, taskData)
    if (result.success) {
      setEditingTask(null)
      setSuccessMessage("Task updated successfully!")
      setTimeout(() => setSuccessMessage(""), 3000)
      await fetchTasks(filters)
    }
  }

  const handleDeleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      const result = await deleteTask(id)
      if (result.success) {
        setSuccessMessage("Task deleted successfully!")
        setTimeout(() => setSuccessMessage(""), 3000)
        await fetchTasks(filters)
      }
    }
  }

  const handleEdit = (task) => {
    setEditingTask(task)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Task Tracker</h1>
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <button onClick={logout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="container">
          {successMessage && <div className="success-message">{successMessage}</div>}
          {error && <div className="error-message">{error}</div>}

          <div className="dashboard-grid">
            <div className="form-section">
              <TaskForm
                key={formKey}
                onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                initialTask={editingTask}
                loading={loading}
              />
              {editingTask && (
                <button
                  onClick={() => {
                    setEditingTask(null)
                    setFormKey((prev) => prev + 1)
                  }}
                  className="btn-cancel-edit"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="tasks-section">
              <TaskFilters onFilterChange={handleFilterChange} />
              <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDeleteTask} loading={loading} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
