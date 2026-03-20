import { useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAppStore } from '../store/useAppStore'
import type { Task } from '../types'

export function useTasks() {
  const { setTasks, upsertTask, removeTask } = useAppStore()

  const fetchTasks = useCallback(async () => {
    const { data, error } = await supabase.from('tasks').select('*').order('position')
    if (error) {
      console.error('Failed to fetch tasks:', error.message)
      return
    }
    setTasks(data as Task[])
  }, [setTasks])

  const addTask = useCallback(
    async (title: string, eventId: string): Promise<Task | null> => {
      const store = useAppStore.getState()
      const siblingCount = store.tasks.filter((t) => t.event_id === eventId).length
      const position = siblingCount

      const optimistic: Task = {
        id: crypto.randomUUID(),
        event_id: eventId,
        title,
        completed: false,
        position,
        created_at: new Date().toISOString(),
      }
      upsertTask(optimistic)

      const { data, error } = await supabase
        .from('tasks')
        .insert({ title, event_id: eventId, position })
        .select()
        .single()
      if (error) {
        console.error('Failed to add task:', error.message)
        removeTask(optimistic.id)
        return null
      }
      removeTask(optimistic.id)
      upsertTask(data as Task)
      return data as Task
    },
    [upsertTask, removeTask],
  )

  const toggleTask = useCallback(
    async (id: string) => {
      const store = useAppStore.getState()
      const task = store.tasks.find((t) => t.id === id)
      if (!task) return
      const updated = { ...task, completed: !task.completed }
      upsertTask(updated)
      const { error } = await supabase
        .from('tasks')
        .update({ completed: updated.completed })
        .eq('id', id)
      if (error) {
        console.error('Failed to toggle task:', error.message)
        upsertTask(task)
      }
    },
    [upsertTask],
  )

  const deleteTask = useCallback(
    async (id: string) => {
      const store = useAppStore.getState()
      const prev = store.tasks.find((t) => t.id === id)
      removeTask(id)
      const { error } = await supabase.from('tasks').delete().eq('id', id)
      if (error && prev) {
        console.error('Failed to delete task:', error.message)
        upsertTask(prev)
      }
    },
    [removeTask, upsertTask],
  )

  return { fetchTasks, addTask, toggleTask, deleteTask }
}
