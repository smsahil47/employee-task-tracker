"use client"

import { useState, useEffect } from "react"
import "./TaskForm.css"

export const TaskForm = ({ onSubmit, initialTask = null, loading = false }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: "",
    status: "Pending",
    dueDate: "",
  })
  const [error, setError] = useState("")

  const formatDateForDisplay = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return ""
    const day = String(date.getDate()).padStart(2, "0")
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  const parseDateInput = (dateInput) => {
    const parts = dateInput.split("/")
    if (parts.length !== 3) return null
    const day = parseInt(parts[0], 10)
    const month = parseInt(parts[1], 10) - 1
    const year = parseInt(parts[2], 10)
    if (isNaN(day) || isNaN(month) || isNaN(year)) return null
    if (day < 1 || day > 31 || month < 0 || month > 11 || year < 1900 || year > 2100) return null
    return new Date(year, month, day)
  }

  const formatDateForAPI = (dateInput) => {
    const date = parseDateInput(dateInput)
    if (!date || isNaN(date.getTime())) return null
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
  }

  useEffect(() => {
    if (initialTask) {
      const displayDate = initialTask.dueDate ? formatDateForDisplay(initialTask.dueDate) : ""
      setFormData({
        title: initialTask.title || "",
        description: initialTask.description || "",
        assignedTo: initialTask.assignedTo || "",
        status: initialTask.status || "Pending",
        dueDate: displayDate,
      })
    } else {
      setFormData({
        title: "",
        description: "",
        assignedTo: "",
        status: "Pending",
        dueDate: "",
      })
    }
  }, [initialTask])

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === "dueDate") {
      const cleanedValue = value.replace(/[^0-9/]/g, "")
      let formattedValue = cleanedValue
      if (cleanedValue.length === 2 && !cleanedValue.includes("/")) {
        formattedValue = cleanedValue + "/"
      } else if (cleanedValue.length === 5 && cleanedValue.split("/").length === 2) {
        formattedValue = cleanedValue + "/"
      }
      if (formattedValue.length <= 10) {
        setFormData((prev) => ({ ...prev, [name]: formattedValue }))
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")

    if (!formData.title.trim()) {
      setError("Title is required")
      return
    }

    if (!formData.assignedTo.trim()) {
      setError("Assigned to is required")
      return
    }

    if (!formData.dueDate) {
      setError("Due date is required")
      return
    }

    const datePattern = /^\d{2}\/\d{2}\/\d{4}$/
    if (!datePattern.test(formData.dueDate)) {
      setError("Please enter date in DD/MM/YYYY format")
      return
    }

    const apiDate = formatDateForAPI(formData.dueDate)
    if (!apiDate) {
      setError("Please enter a valid date in DD/MM/YYYY format")
      return
    }

    const submitData = {
      ...formData,
      dueDate: apiDate,
    }

    onSubmit(submitData)
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h3>{initialTask ? "Edit Task" : "Create New Task"}</h3>

      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Task title"
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Task description"
          rows="3"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="assignedTo">Assigned To *</label>
          <input
            id="assignedTo"
            type="text"
            name="assignedTo"
            value={formData.assignedTo}
            onChange={handleChange}
            placeholder="Employee name or email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="dueDate">Due Date * (DD/MM/YYYY)</label>
        <div className="date-input-wrapper">
          <input 
            id="dueDate" 
            type="text" 
            name="dueDate" 
            value={formData.dueDate} 
            onChange={handleChange}
            placeholder="DD/MM/YYYY"
            maxLength="10"
          />
          <svg 
            className="calendar-icon" 
            onClick={() => document.getElementById("dueDate")?.focus()}
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
        </div>
      </div>

      <button type="submit" disabled={loading} className="btn-submit">
        {loading ? "Saving..." : initialTask ? "Update Task" : "Create Task"}
      </button>
    </form>
  )
}
