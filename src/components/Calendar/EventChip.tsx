import type { CalendarEvent } from '../../types'

interface Props {
  event: CalendarEvent
  onClick: () => void
}

export function EventChip({ event, onClick }: Props) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      className="w-full text-left text-xs text-white rounded px-1.5 py-0.5 truncate hover:opacity-90 transition-opacity cursor-pointer"
      style={{ backgroundColor: event.color }}
      title={event.title}
    >
      {event.title}
    </button>
  )
}
