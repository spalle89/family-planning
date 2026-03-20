import { useEffect, useState } from 'react'
import { DragDropProvider } from './components/DragDrop/DragDropProvider'
import { CalendarView } from './components/Calendar/CalendarView'
import { TodoPanel } from './components/TodoList/TodoPanel'
import { EventModal } from './components/EventModal/EventModal'
import { useEvents } from './hooks/useEvents'
import { useTasks } from './hooks/useTasks'
import { useRealtimeSync } from './hooks/useRealtimeSync'
import { useAppStore } from './store/useAppStore'

// Quick-add modal state (create new event on a date)
function useQuickAdd() {
  const { addEvent } = useEvents()
  const openModal = useAppStore((s) => s.openModal)
  const [pending, setPending] = useState<string | null>(null)

  const requestAdd = (date: string) => setPending(date)
  const cancel = () => setPending(null)

  const confirm = async (title: string) => {
    if (!pending || !title.trim()) {
      cancel()
      return
    }
    const event = await addEvent(title.trim(), pending)
    setPending(null)
    if (event) openModal(event.id)
  }

  return { pending, requestAdd, cancel, confirm }
}

function QuickAddDialog({
  date,
  onConfirm,
  onCancel,
}: {
  date: string
  onConfirm: (title: string) => void
  onCancel: () => void
}) {
  const [value, setValue] = useState('')

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-80 flex flex-col gap-4">
        <h2 className="font-semibold text-gray-900">New event on {date}</h2>
        <input
          autoFocus
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onConfirm(value)
            if (e.key === 'Escape') onCancel()
          }}
          placeholder="Event title…"
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <div className="flex gap-2 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(value)}
            className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const { fetchEvents } = useEvents()
  const { fetchTasks } = useTasks()
  useRealtimeSync()

  const { pending, requestAdd, cancel, confirm } = useQuickAdd()

  useEffect(() => {
    fetchEvents()
    fetchTasks()
  }, [fetchEvents, fetchTasks])

  return (
    <DragDropProvider>
      <div className="h-screen flex flex-col overflow-hidden">
        {/* Header bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-3 shrink-0">
          <span className="text-xl">📅</span>
          <h1 className="text-base font-semibold text-gray-900">Family Planning</h1>
        </header>

        {/* Main layout */}
        <div className="flex flex-1 overflow-hidden">
          <TodoPanel />
          <CalendarView onAddEvent={requestAdd} />
        </div>
      </div>

      {/* Modals */}
      <EventModal />
      {pending && (
        <QuickAddDialog date={pending} onConfirm={confirm} onCancel={cancel} />
      )}
    </DragDropProvider>
  )
}
