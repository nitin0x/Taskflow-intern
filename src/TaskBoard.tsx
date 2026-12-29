
import { useState } from 'react'
import TaskList from './TaskList'
import AddTaskForm from './AddTaskForm'
import useLocalStorage from './useLocalStorage.ts'

export interface Task {
  id: number
  title: string
  completed: boolean
}

function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasknest-tasks', [])
  const [filter, setFilter] = useState('All')

  const handleAddTask = (title: string) => {
    setTasks(previousTasks => [
      ...previousTasks,
      { id: Date.now(), title, completed: false }
    ])
  }

  const handleToggleTask = (id: number) => {
    setTasks(previousTasks =>
      previousTasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  const handleDeleteTask = (id: number) => {
    setTasks(previousTasks =>
      previousTasks.filter(task => task.id !== id)
    )
  }

  const handleEditTask = (id: number, newTitle: string) => {
    setTasks(previousTasks =>
      previousTasks.map(task =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    )
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.completed
    if (filter === 'Done') return task.completed
    return true
  })

  const activeCount = tasks.filter(task => !task.completed).length

  return (
    <section className="task-board">
      <div className="board-heading">
        <div>
          <h2>My Tasks</h2>
          <p>You have {activeCount} tasks left to complete.</p>
        </div>
        <span className="task-total">{tasks.length} Total</span>
      </div>

      <AddTaskForm onAddTask={handleAddTask} />

      <div className="filter-bar">
        {['All', 'Active', 'Done'].map(item => (
          <button
            key={item}
            className={filter === item ? 'filter active-filter' : 'filter'}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <TaskList
        tasks={filteredTasks}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
        onEdit={handleEditTask}
      />
    </section>
  )
}

export default TaskBoard
