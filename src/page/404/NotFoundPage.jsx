import { ArrowRight, Headphones, Home, Music2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-[65vh] py-10 md:py-16 lg:py-20 px-4 items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-white to-gray-100 px-4 py-16 transition-colors dark:from-gray-950 dark:via-gray-950 dark:to-gray-900 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-orange-300/20 blur-3xl dark:bg-orange-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-orange-200/30 blur-3xl dark:bg-orange-600/10"
      />

      <div className="relative mx-auto w-full max-w-3xl text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/25">
          <Headphones size={27} aria-hidden="true" />
        </div>

        <p className="font-roboto text-sm font-bold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
          Looks like this track skipped
        </p>
        <p
          aria-label="Error 404"
          className="testimonial-display mt-5 text-[clamp(7rem,24vw,14rem)] leading-[0.78] text-gray-900 dark:text-white"
        >
          4<span className="text-orange-500">0</span>4
        </p>
        <h1 className="testimonial-display mt-7 text-[clamp(2rem,6vw,4rem)] leading-none text-gray-900 dark:text-white">
          Page not found
        </h1>
        <p className="font-roboto mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600 dark:text-gray-300 sm:text-lg">
          The page you're looking for may have moved or doesn't exist. Let's get
          you back to the music.
        </p>

        <div
          aria-hidden="true"
          className="my-8 flex h-8 items-center justify-center gap-1.5"
        >
          {[12, 22, 30, 17, 26, 13, 30, 20, 12, 24, 16, 29, 13, 21, 11].map(
            (height, index) => (
              <span
                key={`${height}-${index}`}
                style={{ height: `${height}px` }}
                className={`w-1.5 rounded-full ${
                  index % 3 === 0
                    ? "bg-orange-500"
                    : "bg-orange-300 dark:bg-orange-900"
                }`}
              />
            ),
          )}
        </div>

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="font-roboto inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white shadow-lg shadow-orange-500/20 transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950"
          >
            <Home size={18} aria-hidden="true" />
            Back to home
          </Link>
          <Link
            to="/artist"
            className="font-roboto inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white/70 px-6 py-3 font-semibold text-gray-800 transition-colors hover:border-orange-400 hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-900/70 dark:text-gray-100 dark:hover:border-orange-500 dark:hover:text-orange-400 dark:focus-visible:ring-offset-gray-950"
          >
            <Music2 size={18} aria-hidden="true" />
            Explore artists
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}