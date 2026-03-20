import { useMemo } from 'react'
import { useAppStore } from '../../store/useAppStore'
import { AddTodoForm } from './AddTodoForm'
import { TodoItem } from './TodoItem'

export function TodoPanel() {
  const allEvents = useAppStore((s) => s.events)
  const todos = useMemo(
    () =>
      allEvents
        .filter((e) => e.start_date === null)
        .sort((a, b) => a.created_at.localeCompare(b.created_at)),
    [allEvents],
  )

  return (
    <aside className="w-72 shrink-0 flex flex-col border-r border-gray-200 bg-white overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-gray-900">To-Do</h2>
        <p className="text-xs text-gray-400 mt-0.5">Drag to calendar or click to open</p>
      </div>
      <AddTodoForm />
      <div className="flex-1 overflow-y-auto p-2">
        {todos.length === 0 ? (
          <p className="text-xs text-gray-400 italic text-center mt-6">
            Nothing here yet — add a to-do above!
          </p>
        ) : (
          todos.map((event) => <TodoItem key={event.id} event={event} />)
        )}
      </div>
    </aside>
  )
}
