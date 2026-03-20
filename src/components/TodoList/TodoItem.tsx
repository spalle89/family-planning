import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { useEvents } from '../../hooks/useEvents'
import { useAppStore } from '../../store/useAppStore'
import type { CalendarEvent, DragItem } from '../../types'

interface Props {
  event: CalendarEvent
}

export function TodoItem({ event }: Props) {
  const { toggleEvent, deleteEvent } = useEvents()
  const openModal = useAppStore((s) => s.openModal)

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: event.id,
    data: { type: 'TODO_EVENT', eventId: event.id } satisfies DragItem,
  })

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-2 px-3 py-2 group hover:bg-gray-50 rounded-lg transition-colors"
    >
      {/* Drag handle */}
      <span
        {...listeners}
        {...attributes}
        className="text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing text-sm shrink-0"
        title="Drag to calendar"
      >
        ⠿
      </span>
      <input
        type="checkbox"
        checked={event.completed}
        onChange={() => toggleEvent(event.id)}
        className="w-4 h-4 rounded border-gray-300 text-indigo-600 cursor-pointer shrink-0"
      />
      {/* Clickable title opens modal with checklist */}
      <button
        onClick={() => openModal(event.id)}
        className={`flex-1 text-sm text-left hover:text-indigo-600 transition-colors ${
          event.completed ? 'line-through text-gray-400' : 'text-gray-700'
        }`}
      >
        {event.title}
      </button>
      <button
        onClick={() => deleteEvent(event.id)}
        className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all text-xs shrink-0"
        aria-label="Delete to-do"
      >
        ✕
      </button>
    </div>
  )
}
