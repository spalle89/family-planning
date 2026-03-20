import { useMemo, useState } from 'react'
import { useAppStore } from '../../store/useAppStore'
import { useTasks } from '../../hooks/useTasks'

interface Props {
  eventId: string
}

export function TaskChecklist({ eventId }: Props) {
  const allTasks = useAppStore((s) => s.tasks)
  const tasks = useMemo(
    () =>
      allTasks
        .filter((t) => t.event_id === eventId)
        .sort((a, b) => a.position - b.position),
    [allTasks, eventId],
  )
  const { addTask, toggleTask, deleteTask } = useTasks()
  const [input, setInput] = useState('')

  const handleAdd = async () => {
    const title = input.trim()
    if (!title) return
    setInput('')
    await addTask(title, eventId)
  }

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold text-gray-700">Checklist</h3>
      {tasks.length === 0 && (
        <p className="text-xs text-gray-400 italic">No tasks yet — add one below.</p>
      )}
      <ul className="flex flex-col gap-1">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center gap-2 group">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="w-4 h-4 rounded border-gray-300 text-indigo-600 cursor-pointer"
            />
            <span
              className={`flex-1 text-sm ${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}
            >
              {task.title}
            </span>
            <button
              onClick={() => deleteTask(task.id)}
              className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all text-xs"
              aria-label="Delete task"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
      <div className="flex gap-2 mt-1">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Add a task…"
          className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <button
          onClick={handleAdd}
          className="text-sm px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Add
        </button>
      </div>
    </div>
  )
}
