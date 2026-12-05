import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CalendarDays,
  IndianRupee,
  Music2,
  Star,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { artists } from "./artistData";

export default function ArtistDetailPage() {
  const { slug } = useParams();
  const artist = artists.find((item) => item.slug === slug);

  if (!artist) {
    return (
      <main className="bg-gray-50 px-4 py-24 text-center dark:bg-gray-950">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Artist not found
        </h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          This artist profile may have moved or is no longer available.
        </p>
        <Link
          to="/artist"
          className="mt-6 inline-flex items-center gap-2 font-semibold text-orange-500 hover:text-orange-600"
        >
          <ArrowLeft size={18} />
          Browse artists
        </Link>
      </main>
    );
  }

  const socialLinks = [
    { name: "Facebook", icon: FaFacebookF, href: "#" },
    { name: "Instagram", icon: FaInstagram, href: "#" },
    { name: "LinkedIn", icon: FaLinkedinIn, href: "#" },
    { name: "YouTube", icon: FaYoutube, href: "#" },
  ];

  return (
    <main className="bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <section className="relative overflow-hidden bg-gray-950 text-white">
        <img
          src={artist.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/90 to-gray-950/50" />

        <div className="relative mx-auto max-w-[1330px] px-4 py-12 sm:py-16 lg:py-20">
          <Link
            to="/artist"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-orange-400"
          >
            <ArrowLeft size={17} />
            All artists
          </Link>

          <div className="grid items-center gap-8 md:grid-cols-[minmax(220px,0.7fr)_1.3fr] lg:gap-14">
            <div className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-black/40">
              <img
                src={artist.image}
                alt={artist.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="max-w-3xl">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-sm font-semibold text-orange-300">
                <Music2 size={16} />
                Artist profile
              </p>
              <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                {artist.name}
              </h1>
              <p className="mt-3 text-lg font-semibold text-orange-400 sm:text-xl">
                {artist.role}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
                {artist.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/75">
                <span className="inline-flex items-center gap-2">
                  <Star size={17} className="text-orange-400" />
                  No ratings yet
                </span>
                <span>{artist.category}</span>
                <span className="inline-flex items-center gap-2">
                  <BriefcaseBusiness size={17} className="text-orange-400" />
                  {artist.experience}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="rounded-xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-sm">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/60">
                    Starting price
                  </p>
                  <p className="mt-1 flex items-center text-xl font-black text-white">
                    <IndianRupee size={19} />
                    {artist.price.replace("₹", "")}
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
                >
                  <CalendarDays size={18} />
                  Book Artist
                </Link>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="text-sm font-medium text-white/60">Follow</span>
                {socialLinks.map(({ name, icon: Icon, href }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={name}
                    title={name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-orange-400 hover:bg-orange-500"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1330px] gap-8 px-4 py-14 md:grid-cols-[1.2fr_0.8fr] md:gap-12 md:py-20">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            The artist
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">About Artist</h2>
          <p className="mt-5 leading-8 text-gray-600 dark:text-gray-300">
            {artist.about}
          </p>
        </div>

        <div className="rounded-3xl bg-gray-50 p-6 dark:bg-gray-900 sm:p-8">
          <h2 className="text-2xl font-bold">Artist Details</h2>
          <dl className="mt-5 divide-y divide-gray-200 dark:divide-gray-800">
            <div className="flex items-start justify-between gap-4 py-4">
              <dt className="font-medium text-gray-500 dark:text-gray-400">
                Category
              </dt>
              <dd className="text-right font-semibold">{artist.category}</dd>
            </div>
            <div className="flex items-start justify-between gap-4 py-4">
              <dt className="font-medium text-gray-500 dark:text-gray-400">
                Performance style
              </dt>
              <dd className="text-right font-semibold">{artist.role}</dd>
            </div>
            <div className="py-4">
              <dt className="mb-3 font-medium text-gray-500 dark:text-gray-400">
                Specializations
              </dt>
              <dd className="flex flex-wrap gap-2">
                {artist.specializations.map((specialization) => (
                  <span
                    key={specialization}
                    className="rounded-full bg-orange-100 px-3 py-1.5 text-sm font-medium text-orange-800 dark:bg-orange-950 dark:text-orange-300"
                  >
                    {specialization}
                  </span>
                ))}
              </dd>
            </div>
            <div className="py-4">
              <dt className="mb-3 font-medium text-gray-500 dark:text-gray-400">
                Great for
              </dt>
              <dd className="flex flex-wrap gap-2">
                {artist.eventTypes.map((eventType) => (
                  <span
                    key={eventType}
                    className="rounded-full bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-200"
                  >
                    {eventType}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </section>

       <section className="mx-auto max-w-[1330px] px-4 py-14 md:py-20">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Career Journey
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Working Experience
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {artist.workingExperience.map((experience) => (
            <article
              key={`${experience.year}-${experience.title}`}
              className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 sm:p-8"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-orange-500" />
              <p className="text-sm font-bold text-orange-500">
                {experience.year}
              </p>
              <h3 className="mt-3 text-xl font-bold">{experience.title}</h3>
              <p className="mt-3 leading-7 text-gray-600 dark:text-gray-300">
                {experience.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-14 dark:bg-gray-900/50 md:py-20">
        <div className="mx-auto max-w-[1330px] px-4">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                On stage
              </p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Working Portfolio
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-gray-600 dark:text-gray-300">
              A glimpse of the live music and event experiences this artist is
              made for.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
            {artist.portfolio.map((item) => (
              <figure
                key={item.src}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-200 dark:bg-gray-800"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-4 pt-10 text-sm font-medium text-white">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1330px] px-4 py-14 md:py-20">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Client feedback
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Reviews &amp; Ratings
          </h2>
        </div>

        <div className="grid gap-6 rounded-3xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 sm:grid-cols-[220px_1fr] sm:p-8">
          <div className="flex flex-col justify-center border-b border-gray-200 pb-6 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-8 dark:border-gray-800">
            <span className="text-4xl font-black">—</span>
            <div className="mt-2 flex gap-1 text-gray-300" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} size={17} />
              ))}
            </div>
            <span className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              No ratings yet
            </span>
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-lg font-semibold">Be the first to share feedback</h3>
            <p className="mt-2 max-w-2xl leading-7 text-gray-600 dark:text-gray-300">
              Reviews will appear here after clients have booked and rated this
              artist.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
