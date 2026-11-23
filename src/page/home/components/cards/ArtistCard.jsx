import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ArtistCard({ artist }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Card className="group h-full overflow-hidden rounded-3xl border-gray-200 bg-white p-0 shadow-sm transition-all duration-300 hover:border-orange-400 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900 dark:hover:border-orange-500 dark:hover:shadow-orange-950/30">
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img
            src={artist.image}
            alt={artist.name}
            className="h-full w-full object-cover transition-transform duration-500 ]"
          />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/40 to-transparent dark:from-black/95 dark:via-black/50" />
          <div className="absolute inset-x-4 bottom-16 text-white">
            <h3 className="text-2xl font-bold leading-tight">
              {artist.name}
            </h3>
            <p className=" text-sm font-medium text-orange-400">
              {artist.role}
            </p>
          </div>
          <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2 sm:inset-x-4 sm:bottom-4">
            <DialogTrigger asChild>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="border-white/70 bg-white/95 dark:text-gray-300 text-gray-900 hover:border-orange-500 hover:bg-orange-500 hover:text-white"
              >
                <Eye />
                View Details
              </Button>
            </DialogTrigger>
            <Button
              type="button"
              size="sm"
              className="bg-orange-500 text-white hover:bg-black  "
              onClick={() => navigate("/contact")}
            >
              <CalendarDays />
              Booking
            </Button>
          </div>
        </div>

      </Card>

      <DialogContent className="max-w-md rounded-3xl border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gray-900 dark:text-white">
            {artist.name}
          </DialogTitle>
          <DialogDescription className="font-medium text-orange-500">
            {artist.role}
          </DialogDescription>
        </DialogHeader>
        <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
          {artist.description}
        </p>
        <Button
          type="button"
          className="mt-2 w-full bg-orange-500 text-white hover:bg-orange-600"
          onClick={() => navigate("/contact")}
        >
          <CalendarDays />
          Book This Artist
        </Button>
      </DialogContent>
    </Dialog>
  );
}