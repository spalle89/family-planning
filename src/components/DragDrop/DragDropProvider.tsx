import { useCallback } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { useEvents } from '../../hooks/useEvents'
import type { DragItem } from '../../types'

interface Props {
  children: React.ReactNode
}

// Simple date string validator: YYYY-MM-DD
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

export function DragDropProvider({ children }: Props) {
  const { scheduleEvent } = useEvents()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  )

  const handleDragEnd = useCallback(
    async (event: DragEndEvent) => {
      const { active, over } = event
      if (!over) return

      const dragData = active.data.current as DragItem | undefined
      if (!dragData || dragData.type !== 'TODO_EVENT') return

      const targetId = over.id as string
      if (!DATE_RE.test(targetId)) return

      // Single-step: just update the to-do event's start/end date
      await scheduleEvent(dragData.eventId, targetId)
    },
    [scheduleEvent],
  )

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      {children}
      <DragOverlay>
        <div className="bg-white border border-indigo-300 rounded-lg px-3 py-2 shadow-lg text-sm text-gray-700 opacity-90">
          Drop on a day to schedule…
        </div>
      </DragOverlay>
    </DndContext>
  )
}
