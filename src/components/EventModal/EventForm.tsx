import { useState } from 'react'
import { useEvents } from '../../hooks/useEvents'
import { useAppStore } from '../../store/useAppStore'
import type { CalendarEvent } from '../../types'

const COLOR_OPTIONS = [
  '#6366f1', // indigo
  '#10b981', // emerald
  '#f59e0b', // amber
  '#ef4444', // red
  '#8b5cf6', // violet
  '#06b6d4', // cyan
  '#f97316', // orange
  '#ec4899', // pink
]

interface Props {
  event: CalendarEvent
}

export function EventForm({ event }: Props) {
  const { updateEvent, deleteEvent } = useEvents()
  const closeModal = useAppStore((s) => s.closeModal)
  const [title, setTitle] = useState(event.title)
  const [startDate, setStartDate] = useState(event.start_date ?? '')
  const [endDate, setEndDate] = useState(event.end_date ?? '')
  const [color, setColor] = useState(event.color)

  const handleBlurTitle = () => {
    if (title.trim() && title !== event.title) updateEvent(event.id, { title: title.trim() })
  }

  const handleBlurStart = () => {
    const val = startDate || null
    if (val !== event.start_date) {
      updateEvent(event.id, {
        start_date: val,
        // If no end date is set yet, default end to start
        end_date: val && !endDate ? val : (endDate || null),
      })
      if (val && !endDate) setEndDate(val)
    }
  }

  const handleBlurEnd = () => {
    const val = endDate || null
    if (val !== event.end_date) updateEvent(event.id, { end_date: val })
  }

  const handleColorClick = (c: string) => {
    setColor(c)
    updateEvent(event.id, { color: c })
  }

  const isTodo = event.start_date === null

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleBlurTitle}
          className="flex-1 text-lg font-semibold border-0 border-b-2 border-gray-200 focus:border-indigo-400 focus:outline-none pb-1 bg-transparent"
          placeholder="Event title"
        />
        <button
          onClick={() => {
            deleteEvent(event.id)
            closeModal()
          }}
          className="text-gray-300 hover:text-red-400 text-xl transition-colors mt-1"
          aria-label="Delete event"
          title="Delete"
        >
          🗑
        </button>
      </div>

      {/* Mark done — only shown for unscheduled to-dos */}
      {isTodo && (
        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-500 w-12 shrink-0">Done</label>
          <input
            type="checkbox"
            checked={event.completed}
            onChange={() => updateEvent(event.id, { completed: !event.completed })}
            className="w-4 h-4 rounded border-gray-300 text-indigo-600 cursor-pointer"
          />
          <span className="text-xs text-gray-400">Mark as completed</span>
        </div>
      )}

      <div className="flex items-center gap-3">
        <label className="text-sm text-gray-500 w-12 shrink-0">From</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          onBlur={handleBlurStart}
          className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>

      <div className="flex items-center gap-3">
        <label className="text-sm text-gray-500 w-12 shrink-0">To</label>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          onBlur={handleBlurEnd}
          min={startDate || undefined}
          className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>

      <div className="flex items-center gap-3">
        <label className="text-sm text-gray-500 w-12 shrink-0">Color</label>
        <div className="flex gap-2 flex-wrap">
          {COLOR_OPTIONS.map((c) => (
            <button
              key={c}
              onClick={() => handleColorClick(c)}
              className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${color === c ? 'ring-2 ring-offset-1 ring-gray-400 scale-110' : ''}`}
              style={{ backgroundColor: c }}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
