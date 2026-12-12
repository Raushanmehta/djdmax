import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { bookingAPI } from "@/lib/api";

const ITEMS_PER_PAGE = 10;

const statusLabels = {
  SUCCESS: "Successful",
  PENDING: "Pending",
  FAILED: "Failed",
  REFUNDED: "Refunded",
};

const statusColors = {
  SUCCESS: "bg-green-100 text-green-700 border-green-300",
  PENDING: "bg-yellow-100 text-yellow-700 border-yellow-300",
  FAILED: "bg-red-100 text-red-700 border-red-300",
  REFUNDED: "bg-gray-100 text-gray-700 border-gray-300",
};

const Payment = ({ statusFilter }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let active = true;

    const fetchPayments = async () => {
      try {
        setLoading(true);
        const response = await bookingAPI.getAllBookings();
        if (active) {
          setBookings((response.data || []).filter((booking) => booking.payment));
        }
      } catch {
        if (active) toast.error("Failed to load payments");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchPayments();
    return () => {
      active = false;
    };
  }, []);

  const filteredPayments = useMemo(() => {
    const query = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const payment = booking.payment;
      const matchesStatus = !statusFilter || payment.paymentStatus === statusFilter;
      const searchableValues = [
        booking.id,
        payment.transactionId,
        booking.user?.name,
        booking.user?.email,
        booking.event?.title,
      ];
      const matchesSearch =
        !query || searchableValues.some((value) => value?.toLowerCase().includes(query));

      return matchesStatus && matchesSearch;
    });
  }, [bookings, search, statusFilter]);

  const totalPages = Math.ceil(filteredPayments.length / ITEMS_PER_PAGE);
  const paginatedPayments = filteredPayments.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );
  const title = statusFilter ? `${statusLabels[statusFilter] || statusFilter} Payments` : "Transactions";

  return (
    <Card className="border border-gray-200 shadow-none">
      <CardHeader className="border-b border-gray-200 px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <div className="relative w-full max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search order, customer, or event..."
              className="border border-orange-400 pl-9"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="max-h-[600px] overflow-auto">
          <Table className="w-full">
            <TableHeader className="sticky top-0 z-20">
              <TableRow className="border-b border-gray-200 bg-slate-50">
                <TableHead className="h-12">Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-16 text-center text-muted-foreground">
                    Loading payments...
                  </TableCell>
                </TableRow>
              ) : paginatedPayments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-16 text-center text-muted-foreground">
                    {search
                      ? "No payments match your search."
                      : statusFilter
                        ? `No ${statusLabels[statusFilter]?.toLowerCase() || statusFilter.toLowerCase()} payments found.`
                        : "No transactions found."}
                  </TableCell>
                </TableRow>
              ) : (
                paginatedPayments.map((booking) => {
                  const payment = booking.payment;
                  return (
                    <TableRow key={payment.id} className="hover:bg-slate-50">
                      <TableCell className="max-w-[180px] truncate font-mono text-xs" title={booking.id}>
                        {booking.id}
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{booking.user?.name || "—"}</p>
                        <p className="text-xs text-muted-foreground">{booking.user?.email || ""}</p>
                      </TableCell>
                      <TableCell className="max-w-[180px] truncate">
                        {booking.event?.title || "—"}
                      </TableCell>
                      <TableCell className="capitalize">{payment.paymentMethod || "—"}</TableCell>
                      <TableCell className="text-sm">
                        {new Date(payment.createdAt).toLocaleDateString("en-IN")}
                      </TableCell>
                      <TableCell className="font-semibold">
                        ₹{Number(payment.amount || 0).toLocaleString("en-IN")}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={statusColors[payment.paymentStatus] || ""}
                        >
                          {statusLabels[payment.paymentStatus] || payment.paymentStatus}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4">
            <p className="text-sm font-medium">
              Page {page} of {totalPages} — {filteredPayments.length} payments
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded border px-3 py-1 text-sm disabled:opacity-50"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page === 1}
              >
                Previous
              </button>
              <button
                type="button"
                className="rounded border px-3 py-1 text-sm disabled:opacity-50"
                onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                disabled={page === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Payment;
