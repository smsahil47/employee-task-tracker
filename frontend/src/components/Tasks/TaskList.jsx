import { TaskCard } from "./TaskCard"
import "./TaskList.css"

export const TaskList = ({ tasks, onEdit, onDelete, loading }) => {
  if (loading) {
    return <div className="loading">Loading tasks...</div>
  }

  if (tasks.length === 0) {
    return <div className="no-tasks">No tasks found. Create one to get started!</div>
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={() => onEdit(task)} onDelete={() => onDelete(task._id)} />
      ))}
    </div>
  )
}
