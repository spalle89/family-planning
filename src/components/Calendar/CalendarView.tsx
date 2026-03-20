import { useAppStore } from '../../store/useAppStore'
import { buildMonthGrid } from '../../utils/dateHelpers'
import { CalendarHeader } from './CalendarHeader'
import { CalendarDay } from './CalendarDay'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

interface Props {
  onAddEvent: (date: string) => void
}

export function CalendarView({ onAddEvent }: Props) {
  const currentMonth = useAppStore((s) => s.ui.currentMonth)
  const days = buildMonthGrid(currentMonth)

  return (
    <div className="flex flex-col flex-1 overflow-hidden border-l border-gray-200">
      <CalendarHeader />
      {/* Weekday labels */}
      <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-medium text-gray-500 py-2 border-r border-gray-100 last:border-r-0"
          >
            {day}
          </div>
        ))}
      </div>
      {/* Day grid */}
      <div className="grid grid-cols-7 flex-1 overflow-y-auto border-t border-l border-gray-100">
        {days.map((day) => (
          <CalendarDay
            key={day.toISOString()}
            date={day}
            currentMonth={currentMonth}
            onAddEvent={onAddEvent}
          />
        ))}
      </div>
    </div>
  )
}
