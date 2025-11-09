"use client"

import { useState } from "react"
import "./TaskFilters.css"

export const TaskFilters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    status: "",
    search: "",
    sortBy: "",
  })

  const handleStatusChange = (e) => {
    const newFilters = { ...filters, status: e.target.value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleSearchChange = (e) => {
    const newFilters = { ...filters, search: e.target.value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleSortChange = (e) => {
    const newFilters = { ...filters, sortBy: e.target.value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleReset = () => {
    const resetFilters = { status: "", search: "", sortBy: "" }
    setFilters(resetFilters)
    onFilterChange(resetFilters)
  }

  return (
    <div className="task-filters">
      <div className="filter-group">
        <input
          type="text"
          placeholder="Search by title or assignee..."
          value={filters.search}
          onChange={handleSearchChange}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <select value={filters.status} onChange={handleStatusChange} className="filter-select">
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="filter-group">
        <select value={filters.sortBy} onChange={handleSortChange} className="filter-select">
          <option value="">Sort by Created</option>
          <option value="dueDate">Sort by Due Date</option>
        </select>
      </div>

      <button onClick={handleReset} className="btn-reset">
        Reset
      </button>
    </div>
  )
}
