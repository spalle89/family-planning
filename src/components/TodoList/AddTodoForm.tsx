import { useState } from 'react'
import { useEvents } from '../../hooks/useEvents'

export function AddTodoForm() {
  const { addEvent } = useEvents()
  const [input, setInput] = useState('')

  const handleAdd = async () => {
    const title = input.trim()
    if (!title) return
    setInput('')
    await addEvent(title, null, null)
  }

  return (
    <div className="flex gap-2 p-3 border-b border-gray-100">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        placeholder="Add to-do…"
        className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />
      <button
        onClick={handleAdd}
        className="text-sm px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
      >
        +
      </button>
    </div>
  )
}
