import BookingOrderTable from "./BookingOrderTable"

const statusTitles = {
  PENDING: "Pending Bookings",
  CONFIRMED: "Confirmed Bookings",
  ONGOING: "Ongoing Bookings",
  COMPLETED: "Completed Bookings",
  CANCELLED: "Cancelled Bookings",
}

export default function BookingStatusPage({ status }) {
  const title = statusTitles[status] || "Bookings"

  return (
    <main>
      <h2 className="text-2xl font-semibold mb-6">{title}</h2>
      <BookingOrderTable statusFilter={status} title={title} />
    </main>
  )
}
