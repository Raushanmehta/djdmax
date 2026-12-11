import { Navigate, useSearchParams } from "react-router-dom"
import AddEventForm from "./AddEventForm"

export default function UpdateEvent() {
  const [searchParams] = useSearchParams()
  const editId = searchParams.get("edit")

  if (!editId) {
    return <Navigate to="/admin/events" replace />
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Update Event</h2>
      <AddEventForm key={editId} />
    </div>
  )
}
