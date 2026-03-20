import { useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAppStore } from '../store/useAppStore'
import type { CalendarEvent } from '../types'

export function useEvents() {
  const { setEvents, upsertEvent, removeEvent } = useAppStore()

  const fetchEvents = useCallback(async () => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('start_date', { nullsFirst: true })
    if (error) {
      console.error('Failed to fetch events:', error.message)
      return
    }
    setEvents(data as CalendarEvent[])
  }, [setEvents])

  const addEvent = useCallback(
    async (
      title: string,
      startDate: string | null,
      endDate: string | null = startDate,
      color = '#6366f1',
    ): Promise<CalendarEvent | null> => {
      const optimistic: CalendarEvent = {
        id: crypto.randomUUID(),
        title,
        start_date: startDate,
        end_date: endDate,
        color,
        completed: false,
        created_at: new Date().toISOString(),
      }
      upsertEvent(optimistic)
      const { data, error } = await supabase
        .from('events')
        .insert({ title, start_date: startDate, end_date: endDate, color })
        .select()
        .single()
      if (error) {
        console.error('Failed to add event:', error.message)
        removeEvent(optimistic.id)
        return null
      }
      removeEvent(optimistic.id)
      upsertEvent(data as CalendarEvent)
      return data as CalendarEvent
    },
    [upsertEvent, removeEvent],
  )

  const updateEvent = useCallback(
    async (
      id: string,
      patch: Partial<Pick<CalendarEvent, 'title' | 'start_date' | 'end_date' | 'color' | 'completed'>>,
    ) => {
      const store = useAppStore.getState()
      const prev = store.events.find((e) => e.id === id)
      if (!prev) return
      upsertEvent({ ...prev, ...patch })
      const { error } = await supabase.from('events').update(patch).eq('id', id)
      if (error) {
        console.error('Failed to update event:', error.message)
        upsertEvent(prev)
      }
    },
    [upsertEvent],
  )

  const scheduleEvent = useCallback(
    async (id: string, startDate: string, endDate: string = startDate) => {
      await updateEvent(id, { start_date: startDate, end_date: endDate })
    },
    [updateEvent],
  )

  const toggleEvent = useCallback(
    async (id: string) => {
      const store = useAppStore.getState()
      const ev = store.events.find((e) => e.id === id)
      if (!ev) return
      await updateEvent(id, { completed: !ev.completed })
    },
    [updateEvent],
  )

  const deleteEvent = useCallback(
    async (id: string) => {
      const store = useAppStore.getState()
      const prev = store.events.find((e) => e.id === id)
      removeEvent(id)
      const { error } = await supabase.from('events').delete().eq('id', id)
      if (error && prev) {
        console.error('Failed to delete event:', error.message)
        upsertEvent(prev)
      }
    },
    [removeEvent, upsertEvent],
  )

  return { fetchEvents, addEvent, updateEvent, scheduleEvent, toggleEvent, deleteEvent }
}
