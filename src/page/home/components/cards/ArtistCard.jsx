import { useNavigate } from "react-router-dom";
import { CalendarDays, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ArtistCard({ artist }) {
  const navigate = useNavigate();

  return (
    <Card className="group h-full overflow-hidden rounded-3xl border-gray-200 bg-white p-0 shadow-sm transition-all duration-300 hover:border-orange-400 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900 dark:hover:border-orange-500 dark:hover:shadow-orange-950/30">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={artist.image}
          alt={artist.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/40 to-transparent dark:from-black/95 dark:via-black/50" />
        <div className="absolute inset-x-4 bottom-16 text-white">
          <h3 className="text-2xl font-bold leading-tight">{artist.name}</h3>
          <p className="text-sm font-medium text-orange-400">{artist.role}</p>
        </div>
        <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2 sm:inset-x-4 sm:bottom-4">
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="border-white/70 bg-white/95 text-gray-900 hover:border-orange-500 hover:bg-orange-500 hover:text-white dark:text-gray-300"
            onClick={() => navigate(`/artist/${artist.slug}`)}
          >
            <Eye />
            View Details
          </Button>
          <Button
            type="button"
            size="sm"
            className="bg-orange-500 text-white hover:bg-black"
            onClick={() => navigate("/contact")}
          >
            <CalendarDays />
            Booking
          </Button>
        </div>
      </div>
    </Card>
  );
}
