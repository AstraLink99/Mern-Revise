import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'
import TaskList from '../components/TaskList'
import NewTaskModal from '../components/NewTaskModal'
import { Task } from '../types/task'
import './Search.css'

function Search() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const { tasks, toggleTask, deleteTask, addTask, updateTask } = useTasks()
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleEditTask = (task: Task) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleSaveTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData)
    } else {
      addTask(taskData)
    }
  }

  const handleBack = () => {
    navigate('/home')
  }

  return (
    <div className="search-page">
      <div className="search-header">
        <button className="back-button" onClick={handleBack}>
          ←
        </button>
        <h1>Search Tasks</h1>
      </div>
      
      <div className="search-bar">
        <input
          type="text"
          placeholder="Finish"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          autoFocus
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="search-results">
        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={handleEditTask}
        />
        {filteredTasks.length === 0 && searchQuery && (
          <div className="no-results">
            <p>No tasks found matching "{searchQuery}"</p>
          </div>
        )}
      </div>

      <NewTaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingTask(null)
        }}
        onSave={handleSaveTask}
        editingTask={editingTask}
      />
    </div>
  )
}

export default Search

