import { useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAppStore } from '../store/useAppStore'
import type { CalendarEvent, Task } from '../types'

export function useRealtimeSync() {
  const { upsertEvent, removeEvent, upsertTask, removeTask } = useAppStore()

  useEffect(() => {
    const channel = supabase
      .channel('family-calendar')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'events' },
        (payload) => {
          if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
            upsertEvent(payload.new as CalendarEvent)
          } else if (payload.eventType === 'DELETE') {
            removeEvent((payload.old as { id: string }).id)
          }
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks' },
        (payload) => {
          if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
            upsertTask(payload.new as Task)
          } else if (payload.eventType === 'DELETE') {
            removeTask((payload.old as { id: string }).id)
          }
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [upsertEvent, removeEvent, upsertTask, removeTask])
}
