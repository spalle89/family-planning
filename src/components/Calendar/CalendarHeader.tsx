import { addMonths, subMonths } from 'date-fns'
import { useAppStore } from '../../store/useAppStore'
import { formatMonthYear } from '../../utils/dateHelpers'

export function CalendarHeader() {
  const currentMonth = useAppStore((s) => s.ui.currentMonth)
  const setMonth = useAppStore((s) => s.setMonth)

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
      <h1 className="text-lg font-semibold text-gray-900">{formatMonthYear(currentMonth)}</h1>
      <div className="flex gap-1">
        <button
          onClick={() => setMonth(subMonths(currentMonth, 1))}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
          aria-label="Previous month"
        >
          ←
        </button>
        <button
          onClick={() => setMonth(new Date())}
          className="px-3 py-1 text-sm rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
        >
          Today
        </button>
        <button
          onClick={() => setMonth(addMonths(currentMonth, 1))}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
          aria-label="Next month"
        >
          →
        </button>
      </div>
    </div>
  )
}
