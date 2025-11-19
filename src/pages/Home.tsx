import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import { useTasks } from '../context/TaskContext'
import DateSelector from '../components/DateSelector'
import TaskSummaryCards from '../components/TaskSummaryCards'
import WeeklyProgress from '../components/WeeklyProgress'
import TaskList from '../components/TaskList'
import NewTaskModal from '../components/NewTaskModal'
import { Task } from '../types/task'
import './Home.css'

function Home() {
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const { getTasksByDate, toggleTask, deleteTask, addTask, updateTask } = useTasks()
  
  const dateString = format(selectedDate, 'yyyy-MM-dd')
  let tasks = getTasksByDate(dateString)
  
  if (searchQuery) {
    tasks = tasks.filter(task =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  const handleAddTask = () => {
    setEditingTask(null)
    setIsModalOpen(true)
  }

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

  const handleSearch = () => {
    navigate('/search')
  }

  return (
    <div className="home">
      <div className="search-bar" onClick={handleSearch}>
        <input
          type="text"
          placeholder="Search for a task"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClick={(e) => e.stopPropagation()}
        />
        <span className="search-icon">🔍</span>
      </div>

      <DateSelector
        selectedDate={selectedDate}
        onDateSelect={setSelectedDate}
      />

      <TaskSummaryCards />
      
      <WeeklyProgress />

      <div className="tasks-today-section">
        <div className="section-header">
          <h2>Tasks Today</h2>
          <button className="view-all-btn">View All</button>
        </div>
        <TaskList
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={handleEditTask}
        />
      </div>

      <button className="fab" onClick={handleAddTask}>
        +
      </button>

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

export default Home

