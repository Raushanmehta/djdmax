import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { adminAPI } from "@/lib/api"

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
      <p className="break-words">{value ?? "—"}</p>
    </div>
  )
}

export default function CustomerDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [customerState, setCustomerState] = useState({
    id: null,
    customer: null,
    error: "",
  })

  useEffect(() => {
    let active = true
    adminAPI.getCustomer(id)
      .then((response) => {
        if (active) {
          setCustomerState({ id, customer: response.data, error: "" })
        }
      })
      .catch((error) => {
        if (active) {
          setCustomerState({
            id,
            customer: null,
            error: error.message || "Failed to load customer details",
          })
          toast.error("Failed to load customer details")
        }
      })

    return () => {
      active = false
    }
  }, [id])

  const loading = customerState.id !== id
  const customer = loading ? null : customerState.customer
  const error = loading ? "" : customerState.error

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-orange-500" size={32} />
      </div>
    )
  }

  if (error || !customer) {
    return (
      <main className="space-y-6">
        <Button
          type="button"
          variant="outline"
          className="cursor-pointer"
          onClick={() => navigate("/admin/customers")}
        >
          <ArrowLeft size={16} />
          Back to customers
        </Button>
        <Card className="border border-gray-200">
          <CardContent className="py-12 text-center text-red-600">
            {error || "Customer not found"}
          </CardContent>
        </Card>
      </main>
    )
  }

  return (
    <main className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Customer Details</h1>
          <p className="text-sm text-gray-500">Customer ID: {customer.id}</p>
        </div>
        <Button
          type="button"
          variant="outline"
          className="cursor-pointer"
          onClick={() => navigate("/admin/customers")}
        >
          <ArrowLeft size={16} />
          Back to customers
        </Button>
      </div>

      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle>{customer.name}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Detail label="Email" value={customer.email} />
          <Detail label="Phone" value={customer.phone} />
          <Detail
            label="Joined"
            value={new Date(customer.createdAt).toLocaleDateString("en-IN")}
          />
          <Detail
            label="Last updated"
            value={new Date(customer.updatedAt).toLocaleDateString("en-IN")}
          />
          <Detail label="Total bookings" value={customer.bookings?.length ?? 0} />
        </CardContent>
      </Card>

      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle>Booking History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {customer.bookings?.length ? (
            <div className="max-h-[500px] overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead>Event</TableHead>
                    <TableHead>Event date</TableHead>
                    <TableHead>Venue</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Payment</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customer.bookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell className="font-medium">
                        {booking.event?.title || "—"}
                      </TableCell>
                      <TableCell>
                        {new Date(booking.eventDate).toLocaleDateString("en-IN")}
                        <div className="text-xs text-gray-500">
                          {booking.startTime} - {booking.endTime}
                        </div>
                      </TableCell>
                      <TableCell>
                        {[booking.address?.venueName, booking.address?.city]
                          .filter(Boolean)
                          .join(", ") || "—"}
                      </TableCell>
                      <TableCell>
                        ₹{Number(booking.payment?.amount ?? booking.event?.bookingPrice ?? 0)
                          .toLocaleString("en-IN")}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={statusColors[booking.status] || ""}>
                          {booking.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {booking.payment?.paymentStatus || "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <p className="px-6 pb-6 text-sm text-gray-500">
              This customer has no bookings yet.
            </p>
          )}
        </CardContent>
      </Card>
    </main>
  )
}
