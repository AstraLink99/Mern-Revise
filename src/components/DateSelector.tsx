import { useState } from 'react'
import { format, startOfWeek, addDays, isSameDay } from 'date-fns'
import './DateSelector.css'

interface DateSelectorProps {
  selectedDate: Date
  onDateSelect: (date: Date) => void
}

function DateSelector({ selectedDate, onDateSelect }: DateSelectorProps) {
  const [currentWeek] = useState(() => {
    const weekStart = startOfWeek(new Date(), { weekStartsOn: 0 })
    return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  })

  return (
    <div className="date-selector">
      {currentWeek.map((date) => {
        const isSelected = isSameDay(date, selectedDate)
        return (
          <button
            key={date.toISOString()}
            className={`date-item ${isSelected ? 'selected' : ''}`}
            onClick={() => onDateSelect(date)}
          >
            <div className="date-day">{format(date, 'EEE')}</div>
            <div className="date-number">{format(date, 'dd')}</div>
          </button>
        )
      })}
    </div>
  )
}

export default DateSelector

