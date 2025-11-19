import { useTasks } from '../context/TaskContext'
import './TaskSummaryCards.css'

function TaskSummaryCards() {
  const { getCompletedCount, getPendingCount } = useTasks()
  const completed = getCompletedCount()
  const pending = getPendingCount()

  return (
    <div className="task-summary-cards">
      <div className="summary-card completed">
        <div className="card-icon">✓</div>
        <div className="card-content">
          <div className="card-title">Task Complete</div>
          <div className="card-number">{completed}</div>
          <div className="card-label">This Week</div>
        </div>
      </div>
      <div className="summary-card pending">
        <div className="card-icon">✕</div>
        <div className="card-content">
          <div className="card-title">Task Pending</div>
          <div className="card-number">{pending}</div>
          <div className="card-label">This Week</div>
        </div>
      </div>
    </div>
  )
}

export default TaskSummaryCards

