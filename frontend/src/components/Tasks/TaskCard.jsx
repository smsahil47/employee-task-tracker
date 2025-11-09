"use client"
import "./TaskCard.css"

export const TaskCard = ({ task, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, "0")
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  const getStatusClass = (status) => {
    return `status-${status.toLowerCase().replace(" ", "-")}`
  }

  return (
    <div className="task-card">
      <div className="task-header">
        <h4>{task.title}</h4>
        <span className={`status-badge ${getStatusClass(task.status)}`}>{task.status}</span>
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-details">
        <div className="detail-item">
          <span className="label">Assigned to:</span>
          <span className="value">{task.assignedTo}</span>
        </div>
        <div className="detail-item">
          <span className="label">Due date:</span>
          <span className="value">{formatDate(task.dueDate)}</span>
        </div>
      </div>

      <div className="task-actions">
        <button onClick={onEdit} className="btn-edit">
          Edit
        </button>
        <button onClick={onDelete} className="btn-delete">
          Delete
        </button>
      </div>
    </div>
  )
}
