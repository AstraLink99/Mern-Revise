import { createContext, useContext, useState, ReactNode } from 'react'
import { Task } from '../types/task'

interface TaskContextType {
  tasks: Task[]
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleTask: (id: string) => void
  getTasksByDate: (date: string) => Task[]
  getTasksThisWeek: () => Task[]
  getCompletedCount: () => number
  getPendingCount: () => number
}

const TaskContext = createContext<TaskContextType | undefined>(undefined)

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Finishing Wireframe',
      completed: false,
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Meeting with team',
      completed: false,
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      title: 'Buy a cat food',
      completed: true,
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    },
    {
      id: '4',
      title: 'Finishing daily commission',
      completed: true,
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    },
  ])

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setTasks([...tasks, newTask])
  }

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(tasks.map(task => (task.id === id ? { ...task, ...updates } : task)))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const getTasksByDate = (date: string) => {
    return tasks.filter(task => task.date === date)
  }

  const getTasksThisWeek = () => {
    const today = new Date()
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() - today.getDay())
    startOfWeek.setHours(0, 0, 0, 0)
    
    const endOfWeek = new Date(startOfWeek)
    endOfWeek.setDate(startOfWeek.getDate() + 6)
    endOfWeek.setHours(23, 59, 59, 999)

    return tasks.filter(task => {
      const taskDate = new Date(task.date)
      return taskDate >= startOfWeek && taskDate <= endOfWeek
    })
  }

  const getCompletedCount = () => {
    return getTasksThisWeek().filter(task => task.completed).length
  }

  const getPendingCount = () => {
    return getTasksThisWeek().filter(task => !task.completed).length
  }

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
        getTasksByDate,
        getTasksThisWeek,
        getCompletedCount,
        getPendingCount,
      }}
    >
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  const context = useContext(TaskContext)
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider')
  }
  return context
}

