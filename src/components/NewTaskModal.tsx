import { useState, useEffect, useRef } from 'react'
import { format, parseISO } from 'date-fns'
import { Task } from '../types/task'
import './NewTaskModal.css'

interface NewTaskModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (task: Omit<Task, 'id' | 'createdAt'>) => void
  editingTask?: Task | null
}

function NewTaskModal({ isOpen, onClose, onSave, editingTask }: NewTaskModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  
  const dateInputRef = useRef<HTMLInputElement>(null)
  const startTimeInputRef = useRef<HTMLInputElement>(null)
  const endTimeInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setDescription(editingTask.description || '')
      setDate(editingTask.date)
      setStartTime(editingTask.startTime || '')
      setEndTime(editingTask.endTime || '')
    } else {
      resetForm()
    }
  }, [editingTask, isOpen])

  const resetForm = () => {
    setTitle('')
    setDescription('')
    setDate(format(new Date(), 'yyyy-MM-dd'))
    setStartTime('')
    setEndTime('')
  }

  const getFormattedDate = () => {
    try {
      const dateObj = date.includes('T') ? parseISO(date) : new Date(date + 'T00:00:00')
      if (isNaN(dateObj.getTime())) {
        return format(new Date(), 'EEEE dd, MMMM')
      }
      return format(dateObj, 'EEEE dd, MMMM')
    } catch {
      return format(new Date(), 'EEEE dd, MMMM')
    }
  }

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      setDate(e.target.value)
    }
  }

  const handleStartTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      setStartTime(e.target.value)
    }
  }

  const handleEndTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      setEndTime(e.target.value)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    onSave({
      title: title.trim(),
      description: description.trim() || undefined,
      date,
      startTime: startTime || undefined,
      endTime: endTime || undefined,
      completed: editingTask?.completed || false,
    })

    resetForm()
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New Task</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Task title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Doing Homework"
              required
            />
          </div>
          <div className="form-group">
            <label>Set Time</label>
            <div className="time-inputs">
              <div className="time-input-wrapper">
                <span className="time-icon">🕐</span>
                <input
                  ref={startTimeInputRef}
                  type="time"
                  value={startTime}
                  onChange={handleStartTimeChange}
                  className="time-input"
                  placeholder="Start"
                />
                <span className="time-label">Start</span>
              </div>
              <div className="time-input-wrapper">
                <span className="time-icon">🕐</span>
                <input
                  ref={endTimeInputRef}
                  type="time"
                  value={endTime}
                  onChange={handleEndTimeChange}
                  className="time-input"
                  placeholder="Ends"
                />
                <span className="time-label">Ends</span>
              </div>
            </div>
          </div>
          <div className="form-group">
            <label>Set Date</label>
            <div className="date-input-wrapper">
              <input
                ref={dateInputRef}
                type="date"
                value={date}
                onChange={handleDateChange}
                className="date-input"
              />
              <span className="date-display">{getFormattedDate()}</span>
              <span className="date-icon">📅</span>
            </div>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add Description"
              rows={4}
            />
          </div>
          <button type="submit" className="submit-button">
            {editingTask ? 'Update task' : 'Create task'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default NewTaskModal

