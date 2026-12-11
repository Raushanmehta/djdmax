import { useEffect, useState } from "react"
import { Eye, Search } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { adminAPI } from "@/lib/api"

const ITEMS_PER_PAGE = 10

const formatDateTime = (value) => {
  const date = new Date(value)
  return {
    date: date.toLocaleDateString("en-IN"),
    time: date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }
}

export default function EmailTable() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  useEffect(() => {
    let active = true
    adminAPI.getContactMessages()
      .then((response) => {
        if (active) setMessages(response.data || [])
      })
      .catch(() => {
        if (active) toast.error("Failed to load contact messages")
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const query = search.trim().toLowerCase()
  const filtered = messages.filter((message) =>
    [
      message.firstName,
      message.lastName,
      message.email,
      message.subject,
      message.message,
    ].some((value) => value?.toLowerCase().includes(query))
  )
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  return (
    <Card className="w-full border border-gray-200 shadow-none">
      <CardHeader className="flex flex-row items-center justify-between gap-4 border-b border-gray-200 px-6 py-4">
        <h2 className="text-lg font-semibold">Contact Messages</h2>
        <div className="relative w-full max-w-sm">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search messages..."
            className="border border-orange-400 pl-9"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
          />
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="max-h-[600px] overflow-auto">
          <Table>
            <TableHeader className="sticky top-0 z-20">
              <TableRow className="border-b border-gray-200 bg-slate-50">
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Received</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="py-16 text-center text-muted-foreground">
                    Loading contact messages...
                  </TableCell>
                </TableRow>
              ) : paginated.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="py-16 text-center text-muted-foreground">
                    {query ? "No messages match your search." : "No contact messages yet."}
                  </TableCell>
                </TableRow>
              ) : (
                paginated.map((message) => {
                  const received = formatDateTime(message.createdAt)
                  const name = `${message.firstName} ${message.lastName}`.trim()

                  return (
                    <TableRow key={message.id} className="hover:bg-slate-50">
                      <TableCell className="font-medium">{name}</TableCell>
                      <TableCell>{message.email}</TableCell>
                      <TableCell className="max-w-[220px] truncate">
                        {message.subject || "—"}
                      </TableCell>
                      <TableCell>
                        <div>{received.date}</div>
                        <div className="text-xs text-muted-foreground">{received.time}</div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              className="cursor-pointer"
                            >
                              <Eye size={15} />
                              View
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-h-[85vh] overflow-y-auto border border-orange-500 bg-white sm:max-w-xl">
                            <DialogHeader>
                              <DialogTitle>{name}</DialogTitle>
                              <DialogDescription>
                                Message received {received.date} at {received.time}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 sm:grid-cols-2">
                              <div>
                                <p className="text-sm font-medium text-gray-500">Email</p>
                                <a
                                  href={`mailto:${message.email}`}
                                  className="break-all text-orange-600 hover:underline"
                                >
                                  {message.email}
                                </a>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-500">Phone</p>
                                <p>{message.phone || "—"}</p>
                              </div>
                              <div className="sm:col-span-2">
                                <p className="text-sm font-medium text-gray-500">Subject</p>
                                <p>{message.subject || "—"}</p>
                              </div>
                            </div>
                            <section className="space-y-2">
                              <h3 className="font-semibold">Message</h3>
                              <p className="whitespace-pre-wrap break-words rounded-md bg-gray-50 p-4 text-sm">
                                {message.message}
                              </p>
                            </section>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4">
            <p className="text-sm font-medium">
              Page {page} of {totalPages} — {filtered.length} messages
            </p>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => page > 1 && setPage(page - 1)}
                    className="cursor-pointer"
                  />
                </PaginationItem>
                {Array.from({ length: totalPages }, (_, index) => (
                  <PaginationItem key={index}>
                    <PaginationLink
                      isActive={page === index + 1}
                      onClick={() => setPage(index + 1)}
                      className="cursor-pointer"
                    >
                      {index + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext
                    onClick={() => page < totalPages && setPage(page + 1)}
                    className="cursor-pointer"
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
