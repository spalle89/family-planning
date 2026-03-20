export interface CalendarEvent {
  id: string
  title: string
  start_date: string | null  // null = unscheduled to-do
  end_date: string | null    // null = unscheduled; treated as start_date for range logic
  color: string
  completed: boolean         // top-level done state (used for to-do events)
  created_at: string
}

export interface Task {
  id: string
  event_id: string           // always set — every task belongs to an event
  title: string
  completed: boolean
  position: number
  created_at: string
}

export interface DragItem {
  type: 'TODO_EVENT'
  eventId: string
}
