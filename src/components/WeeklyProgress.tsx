import { useTasks } from '../context/TaskContext'
import './WeeklyProgress.css'

function WeeklyProgress() {
  const { getTasksThisWeek, getCompletedCount } = useTasks()
  const weekTasks = getTasksThisWeek()
  const completed = getCompletedCount()
  const total = weekTasks.length
  const progress = total > 0 ? (completed / total) * 100 : 0

  return (
    <div className="weekly-progress">
      <div className="progress-header">
        <h3>Weekly Progress</h3>
      </div>
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  )
}

export default WeeklyProgress

