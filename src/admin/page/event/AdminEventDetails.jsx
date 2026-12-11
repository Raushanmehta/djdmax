import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { adminAPI } from "@/lib/api"

export default function AdminEventDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [eventState, setEventState] = useState({ id: null, event: null, error: "" })

  useEffect(() => {
    let active = true

    adminAPI.getEvent(id)
      .then((response) => {
        if (active) setEventState({ id, event: response.data, error: "" })
      })
      .catch((requestError) => {
        if (active) {
          setEventState({
            id,
            event: null,
            error: requestError.message || "Failed to load event",
          })
          toast.error("Failed to load event details")
        }
      })

    return () => {
      active = false
    }
  }, [id])

  const loading = eventState.id !== id
  const event = loading ? null : eventState.event
  const error = loading ? "" : eventState.error

  return (
    <main className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Event Details</h1>
          <p className="text-sm text-gray-500">Full information for this event</p>
        </div>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            className="cursor-pointer"
            onClick={() => navigate("/admin/events")}
          >
            Back to events
          </Button>
          {event && (
            <Button
              type="button"
              className="bg-orange-500 text-black hover:bg-black hover:text-white cursor-pointer"
              onClick={() => navigate(`/admin/update-event?edit=${encodeURIComponent(event.id)}`)}
            >
              Edit event
            </Button>
          )}
        </div>
      </div>

      {loading ? (
        <Card className="border border-gray-200">
          <CardContent className="py-12 text-center text-gray-500">
            Loading event details...
          </CardContent>
        </Card>
      ) : error || !event ? (
        <Card className="border border-gray-200">
          <CardContent className="py-12 text-center text-red-600">
            {error || "Event not found"}
          </CardContent>
        </Card>
      ) : (
        <Card className="border border-gray-200">
          <CardHeader>
            <CardTitle>{event.title}</CardTitle>
            <CardDescription>
              {event.category?.name || "Uncategorized"}
              {event.subCategory?.name ? ` / ${event.subCategory.name}` : ""}
              {event.innerCategory?.name ? ` / ${event.innerCategory.name}` : ""}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {event.images?.length > 0 && (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {event.images.map((image, index) => (
                  <img
                    key={`${image}-${index}`}
                    src={image}
                    alt={`${event.title} ${index + 1}`}
                    className="h-48 w-full rounded-md border object-cover"
                  />
                ))}
              </div>
            )}

            <div className="grid gap-4 rounded-lg bg-gray-50 p-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-sm font-medium text-gray-500">Booking price</p>
                <p className="font-semibold text-green-700">
                  ₹{Number(event.bookingPrice || 0).toLocaleString("en-IN")}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">MRP price</p>
                <p>₹{Number(event.mrpPrice || 0).toLocaleString("en-IN")}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Location</p>
                <p>{[event.city, event.state].filter(Boolean).join(", ") || "—"}</p>
              </div>
            </div>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold">Description</h2>
              <p className="whitespace-pre-wrap text-gray-700">
                {event.description || "No description provided."}
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold">Event details</h2>
              {event.details ? (
                <div
                  className="prose prose-sm max-w-none text-gray-700"
                  dangerouslySetInnerHTML={{ __html: event.details }}
                />
              ) : (
                <p className="text-gray-500">No additional details provided.</p>
              )}
            </section>
          </CardContent>
        </Card>
      )}
    </main>
  )
}
