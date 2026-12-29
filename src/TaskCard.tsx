
import { useState } from 'react'
import type { Task } from './TaskBoard'

interface TaskCardProps {
  task: Task
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (id: number, newTitle: string) => void
}

function TaskCard({ task, onToggle, onDelete, onEdit }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(task.title)

  const handleSave = () => {
    if (editedTitle.trim() === '') return

    onEdit(task.id, editedTitle.trim())
    setIsEditing(false)
  }

  return (
    <article className="task-card">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      <div className="task-details">
        {isEditing ? (
          <input
            className="edit-input"
            value={editedTitle}
            onChange={e => setEditedTitle(e.target.value)}
          />
        ) : (
          <h3 className={task.completed ? 'completed-title' : ''}>
            {task.title}
          </h3>
        )}

        <span className={task.completed ? 'status done' : 'status pending'}>
          {task.completed ? 'Completed' : 'In progress'}
        </span>
      </div>

      <div className="task-actions">
        {isEditing ? (
          <button onClick={handleSave}>Save</button>
        ) : (
          <button onClick={() => {
            setEditedTitle(task.title)
            setIsEditing(true)
          }}>
            Edit
          </button>
        )}

        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </article>
  )
}

export default TaskCard
