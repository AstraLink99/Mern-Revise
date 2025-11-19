export interface Task {
  id: string
  title: string
  description?: string
  completed: boolean
  date: string // ISO date string
  startTime?: string
  endTime?: string
  createdAt: string
}

