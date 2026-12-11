import { useEffect, useState } from "react"
import { useLocation, useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { bookingAPI } from "@/lib/api"

const statusColors = {
  PENDING: "bg-yellow-100 text-yellow-700 border-yellow-300",
  CONFIRMED: "bg-green-100 text-green-700 border-green-300",
  ONGOING: "bg-purple-100 text-purple-700 border-purple-300",
  CANCELLED: "bg-red-100 text-red-700 border-red-300",
  COMPLETED: "bg-blue-100 text-blue-700 border-blue-300",
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="break-words">{value || "—"}</p>
    </div>
  )
}

export default function AdminBookingDetails() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const cachedBooking = location.state?.booking?.id === id ? location.state.booking : null
  const [bookingState, setBookingState] = useState(() => ({
    id: cachedBooking ? id : null,
    booking: cachedBooking,
    error: "",
  }))

  useEffect(() => {
    if (cachedBooking) return

    let active = true
    bookingAPI.getAllBookings()
      .then((response) => {
        const booking = (response.data || []).find((item) => item.id === id)
        if (!booking) throw new Error("Booking not found")
        if (active) setBookingState({ id, booking, error: "" })
      })
      .catch((error) => {
        if (active) {
          setBookingState({
            id,
            booking: null,
            error: error.message || "Failed to load booking details",
          })
          toast.error("Failed to load booking details")
        }
      })

    return () => {
      active = false
    }
  }, [cachedBooking, id])

  const loading = bookingState.id !== id
  const booking = loading ? null : bookingState.booking
  const error = loading ? "" : bookingState.error

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-orange-500" size={32} />
      </div>
    )
  }

  if (error || !booking) {
    return (
      <main className="space-y-6">
        <Button
          type="button"
          variant="outline"
          className="cursor-pointer"
          onClick={() => navigate("/admin/bookings-orders")}
        >
          <ArrowLeft size={16} />
          Back to bookings
        </Button>
        <Card className="border border-gray-200">
          <CardContent className="py-12 text-center text-red-600">
            {error || "Booking not found"}
          </CardContent>
        </Card>
      </main>
    )
  }

  const address = booking.address
  const payment = booking.payment

  return (
    <main className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Order Details</h1>
          <p className="text-sm text-gray-500">Booking ID: {booking.id}</p>
        </div>
        <Button
          type="button"
          variant="outline"
          className="cursor-pointer"
          onClick={() => navigate("/admin/bookings-orders")}
        >
          <ArrowLeft size={16} />
          Back to bookings
        </Button>
      </div>

      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle>{booking.event?.title || "Event"}</CardTitle>
          <CardDescription>
            Booked on {new Date(booking.createdAt).toLocaleDateString("en-IN")}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {booking.event?.images?.[0] && (
            <img
              src={booking.event.images[0]}
              alt={booking.event.title}
              className="h-56 w-full rounded-lg border object-cover sm:max-w-xl"
            />
          )}

          {booking.event?.description && (
            <p className="whitespace-pre-wrap text-gray-600">{booking.event.description}</p>
          )}

          <div className="grid gap-4 rounded-lg bg-gray-50 p-4 sm:grid-cols-2 lg:grid-cols-3">
            <Detail
              label="Event date"
              value={new Date(booking.eventDate).toLocaleDateString("en-IN")}
            />
            <Detail label="Event time" value={`${booking.startTime || "—"} - ${booking.endTime || "—"}`} />
            <div>
              <p className="text-sm font-medium text-gray-500">Booking status</p>
              <Badge variant="outline" className={statusColors[booking.status] || ""}>
                {booking.status}
              </Badge>
            </div>
            <Detail
              label="Event price"
              value={`₹${Number(booking.event?.bookingPrice || 0).toLocaleString("en-IN")}`}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border border-gray-200">
          <CardHeader>
            <CardTitle>Customer</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Detail label="Name" value={booking.user?.name} />
            <Detail label="Email" value={booking.user?.email} />
            <Detail label="Phone" value={booking.user?.phone || address?.phone} />
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardHeader>
            <CardTitle>Venue</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Detail label="Venue name" value={address?.venueName} />
            <Detail label="Address" value={address?.venueAddress} />
            <Detail label="City" value={address?.city} />
            <Detail label="State" value={address?.state} />
            <Detail label="Pincode" value={address?.pincode} />
          </CardContent>
        </Card>
      </div>

      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle>Payment</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Detail
            label="Amount"
            value={`₹${Number(payment?.amount ?? booking.event?.bookingPrice ?? 0).toLocaleString("en-IN")}`}
          />
          <Detail label="Method" value={payment?.paymentMethod} />
          <Detail label="Payment status" value={payment?.paymentStatus} />
          <Detail label="Transaction ID" value={payment?.transactionId} />
        </CardContent>
      </Card>
    </main>
  )
}
