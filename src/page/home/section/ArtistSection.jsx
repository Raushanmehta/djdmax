import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ArtistCard from "../components/cards/ArtistCard";
import { artists } from "@/page/artist/artistData";

export default function ArtistSection() {
  return (
    <section className="bg-gray-50 px-4 py-10 transition-colors duration-300 dark:bg-gray-950 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1330px]">
        <div className="mb-7 text-center md:mb-10">
          <h2 className="testimonial-display text-[clamp(2rem,4vw,5.75rem)] leading-[0.92] text-gray-900 dark:text-white">
            <span className="block">Meet Our</span>
            <span className="mx-auto mt-2.5 block w-fit origin-left -rotate-2 bg-orange-500 px-5 py-2 text-[clamp(1.35rem,3.5vw,2rem)] leading-none text-white shadow-[7px_7px_0_rgba(249,115,22,0.2)] dark:shadow-[7px_7px_0_rgba(249,115,22,0.35)]">
              Artists
            </span>
          </h2>
        </div>

        <Carousel
          aria-label="Featured DJs and artists"
          opts={{ align: "start", loop: true }}
        >
          <CarouselContent>
            {artists.map((artist) => (
              <CarouselItem
                key={artist.name}
                className="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <ArtistCard artist={artist} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-7 flex justify-center gap-3">
            <CarouselPrevious className="static translate-y-0 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white" />
            <CarouselNext className="static translate-y-0 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
