import { Task } from '../types/task'
import './TaskList.css'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (task: Task) => void
}

function TaskList({ tasks, onToggle, onDelete, onEdit }: TaskListProps) {
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task.id} className="task-item">
          <button
            className={`task-checkbox ${task.completed ? 'completed' : ''}`}
            onClick={() => onToggle(task.id)}
          >
            {task.completed && '✓'}
          </button>
          <span className={`task-title ${task.completed ? 'completed' : ''}`}>
            {task.title}
          </span>
          <div className="task-actions">
            <button
              className="task-action-btn"
              onClick={() => onDelete(task.id)}
              aria-label="Delete task"
            >
              🗑️
            </button>
            <button
              className="task-action-btn"
              onClick={() => onEdit(task)}
              aria-label="Edit task"
            >
              ✏️
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TaskList

