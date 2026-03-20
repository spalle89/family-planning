import { useMemo } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { useAppStore } from '../../store/useAppStore'
import { formatDayNumber, isSameMonth, isToday, toDateString } from '../../utils/dateHelpers'
import { EventChip } from './EventChip'

interface Props {
  date: Date
  currentMonth: Date
  onAddEvent: (date: string) => void
}

export function CalendarDay({ date, currentMonth, onAddEvent }: Props) {
  const dateStr = toDateString(date)
  const allEvents = useAppStore((s) => s.events)
  const events = useMemo(
    () =>
      allEvents.filter((e) => {
        if (!e.start_date) return false
        const end = e.end_date ?? e.start_date
        return e.start_date <= dateStr && dateStr <= end
      }),
    [allEvents, dateStr],
  )
  const openModal = useAppStore((s) => s.openModal)

  const { setNodeRef, isOver } = useDroppable({ id: dateStr })

  const isCurrentMonth = isSameMonth(date, currentMonth)
  const isTodayDate = isToday(date)

  return (
    <div
      ref={setNodeRef}
      onClick={() => isCurrentMonth && onAddEvent(dateStr)}
      className={[
        'min-h-24 p-1 border-b border-r border-gray-100 flex flex-col gap-0.5 transition-colors',
        isCurrentMonth ? 'bg-white cursor-pointer hover:bg-gray-50' : 'bg-gray-50 cursor-default',
        isOver ? 'bg-indigo-50 ring-2 ring-inset ring-indigo-300' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        className={[
          'text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full',
          isTodayDate
            ? 'bg-indigo-600 text-white'
            : isCurrentMonth
              ? 'text-gray-700'
              : 'text-gray-300',
        ].join(' ')}
      >
        {formatDayNumber(date)}
      </span>
      <div className="flex flex-col gap-0.5 overflow-hidden">
        {events.map((event) => (
          <EventChip key={event.id} event={event} onClick={() => openModal(event.id)} />
        ))}
      </div>
    </div>
  )
}
