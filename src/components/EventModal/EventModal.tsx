import { useEffect, useRef } from 'react'
import { useAppStore, selectSelectedEvent } from '../../store/useAppStore'
import { EventForm } from './EventForm'
import { TaskChecklist } from './TaskChecklist'

export function EventModal() {
  const event = useAppStore(selectSelectedEvent)
  const modalOpen = useAppStore((s) => s.ui.modalOpen)
  const closeModal = useAppStore((s) => s.closeModal)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (modalOpen && event) {
      dialog.showModal()
    } else {
      dialog.close()
    }
  }, [modalOpen, event])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handleClose = () => closeModal()
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [closeModal])

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) closeModal()
  }

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      onKeyDown={(e) => e.key === 'Escape' && closeModal()}
      className="p-0 rounded-2xl shadow-2xl max-w-lg w-full backdrop:bg-black/40 open:animate-none"
    >
      {event && (
        <div className="p-6 flex flex-col gap-6 min-w-80">
          <div className="flex items-center justify-between">
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-full text-white"
              style={{ backgroundColor: event.color }}
            >
              {event.start_date === null ? 'To-Do' : 'Event'}
            </span>
            <button
              onClick={closeModal}
              className="text-gray-400 hover:text-gray-600 transition-colors text-lg leading-none"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>
          <EventForm event={event} />
          <hr className="border-gray-100" />
          <TaskChecklist eventId={event.id} />
        </div>
      )}
    </dialog>
  )
}
