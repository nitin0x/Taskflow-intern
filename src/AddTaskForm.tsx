import { useState } from 'react'

interface AddTaskFormProps {
  onAddTask: (title: string) => void
}

function AddTaskForm({ onAddTask }: AddTaskFormProps) {
  const [title, setTitle] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (title.trim() === '') return

    onAddTask(title.trim())
    setTitle('')
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button type="submit">+ Add Task</button>
    </form>
  )
}

export default AddTaskForm