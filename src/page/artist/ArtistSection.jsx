import ArtistCard from "@/page/home/components/cards/ArtistCard";
import { artists } from "./artistData";

export default function ArtistSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-orange-50 via-gray-50 to-white px-4 py-12 transition-colors dark:from-gray-950 dark:via-gray-950 dark:to-gray-900 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-72 w-[min(90%,900px)] -translate-x-1/2 rounded-full bg-orange-300/10 blur-3xl dark:bg-orange-500/5"
      />
      <div className="relative mx-auto max-w-[1330px]">
        <div className="mb-7 md:mb-10 text-center">
           <p className=" inline-flex items-center gap-2  px-4 py-2 text-[12px] font-bold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
            Meet Our Talented Artists
          </p>
          <h2 className="testimonial-display mt-1 text-[clamp(2rem,4vw,5.75rem)] leading-[0.92] text-gray-900 dark:text-white">
            <span className="block">All Our Featured</span>
            <span className="mx-auto mt-2.5 block w-fit -rotate-2 bg-orange-500 px-5 py-2 text-[clamp(1.5rem,3.5vw,2.5rem)] leading-none text-white shadow-[7px_7px_0_rgba(249,115,22,0.2)] dark:shadow-[7px_7px_0_rgba(249,115,22,0.35)]">
              Artist
            </span>
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {artists.map((artist) => (
            <ArtistCard key={artist.slug} artist={artist} />
          ))}
        </div>
      </div>
    </section>
  );
}