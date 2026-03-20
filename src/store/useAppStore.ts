import { create } from 'zustand'
import type { CalendarEvent, Task } from '../types'

interface UiState {
  selectedEventId: string | null
  currentMonth: Date
  modalOpen: boolean
}

interface AppStore {
  // Data
  events: CalendarEvent[]
  tasks: Task[]

  // UI
  ui: UiState

  // Event actions
  setEvents: (events: CalendarEvent[]) => void
  upsertEvent: (event: CalendarEvent) => void
  removeEvent: (id: string) => void
  toggleEvent: (id: string) => void

  // Task actions
  setTasks: (tasks: Task[]) => void
  upsertTask: (task: Task) => void
  removeTask: (id: string) => void

  // UI actions
  openModal: (eventId: string) => void
  closeModal: () => void
  setMonth: (month: Date) => void
}

export const useAppStore = create<AppStore>((set) => ({
  events: [],
  tasks: [],
  ui: {
    selectedEventId: null,
    currentMonth: new Date(),
    modalOpen: false,
  },

  setEvents: (events) => set({ events }),
  upsertEvent: (event) =>
    set((state) => {
      const idx = state.events.findIndex((e) => e.id === event.id)
      if (idx >= 0) {
        const events = [...state.events]
        events[idx] = event
        return { events }
      }
      return { events: [...state.events, event] }
    }),
  removeEvent: (id) =>
    set((state) => ({
      events: state.events.filter((e) => e.id !== id),
      tasks: state.tasks.filter((t) => t.event_id !== id),
    })),
  toggleEvent: (id) =>
    set((state) => {
      const idx = state.events.findIndex((e) => e.id === id)
      if (idx < 0) return state
      const events = [...state.events]
      events[idx] = { ...events[idx], completed: !events[idx].completed }
      return { events }
    }),

  setTasks: (tasks) => set({ tasks }),
  upsertTask: (task) =>
    set((state) => {
      const idx = state.tasks.findIndex((t) => t.id === task.id)
      if (idx >= 0) {
        const tasks = [...state.tasks]
        tasks[idx] = task
        return { tasks }
      }
      return { tasks: [...state.tasks, task] }
    }),
  removeTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),

  openModal: (eventId) =>
    set((state) => ({ ui: { ...state.ui, selectedEventId: eventId, modalOpen: true } })),
  closeModal: () =>
    set((state) => ({ ui: { ...state.ui, selectedEventId: null, modalOpen: false } })),
  setMonth: (month) =>
    set((state) => ({ ui: { ...state.ui, currentMonth: month } })),
}))

// Selectors

// Multi-day: event appears on a day if start_date <= date <= (end_date ?? start_date)
// String comparison is correct for YYYY-MM-DD format
export const selectEventsForDate = (date: string) => (state: AppStore) =>
  state.events.filter((e) => {
    if (!e.start_date) return false
    const end = e.end_date ?? e.start_date
    return e.start_date <= date && date <= end
  })

// Unscheduled events shown in the to-do sidebar
export const selectTodoEvents = (state: AppStore) =>
  state.events
    .filter((e) => e.start_date === null)
    .sort((a, b) => a.created_at.localeCompare(b.created_at))

export const selectTasksForEvent = (eventId: string) => (state: AppStore) =>
  state.tasks.filter((t) => t.event_id === eventId).sort((a, b) => a.position - b.position)

export const selectSelectedEvent = (state: AppStore) =>
  state.ui.selectedEventId ? state.events.find((e) => e.id === state.ui.selectedEventId) : null
