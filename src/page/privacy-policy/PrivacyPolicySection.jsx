import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const policySections = [
  {
    id: "information-we-collect",
    number: "01",
    title: "Information we collect",
    paragraphs: [
      "When you create an account, make a booking, or contact us, you may provide details such as your name, email address, phone number, and the information needed to manage your booking.",
      "We may also receive basic technical and usage information when you browse the site, such as browser or device details, to help operate and maintain the service. Please do not send payment card details through contact forms or support messages.",
    ],
  },
  {
    id: "how-we-use-information",
    number: "02",
    title: "How we use your information",
    paragraphs: [
      "We use information to provide and manage your account and bookings, respond to questions, send important service-related updates, and keep the website reliable and secure.",
      "We may also use information where needed to meet applicable legal requirements or to protect the rights and safety of our users and services.",
    ],
  },
  {
    id: "sharing-information",
    number: "03",
    title: "When information is shared",
    paragraphs: [
      "We share information only as needed to provide the service. This may include sharing relevant booking details with event organizers, or working with service providers that support site operations, communications, or checkout.",
      "Information may also be disclosed when required by law or when necessary to protect users, the public, or our legal rights. Service providers handle information under their own privacy terms and applicable obligations.",
    ],
  },
  {
    id: "cookies-and-services",
    number: "04",
    title: "Cookies and third-party services",
    paragraphs: [
      "The site or its service providers may use cookies or similar technologies to support essential features and understand site performance. You can manage cookies through your browser settings; disabling them may affect some features.",
      "Links to third-party websites are provided for convenience. Their privacy practices are governed by their own policies, so review those policies before sharing information with them.",
    ],
  },
  {
    id: "security-and-retention",
    number: "05",
    title: "Security and retention",
    paragraphs: [
      "We use reasonable measures to protect personal information, but no online service or method of transmission can be guaranteed completely secure.",
      "We keep information for as long as needed to provide the service, manage bookings, resolve issues, and meet applicable legal or operational requirements. Retention periods may vary depending on the type of information.",
    ],
  },
  {
    id: "your-choices",
    number: "06",
    title: "Your choices and questions",
    paragraphs: [
      "You can review and update some account details through your account. Depending on where you live, you may also have rights to request access to, correction of, or deletion of your personal information, subject to applicable law.",
      "For a privacy question or request, contact our team and include enough detail for us to understand how we can help.",
    ],
  },
];

export default function PrivacyPolicySection() {
  return (
    <section className="bg-gray-50 px-4 py-14 transition-colors duration-300 dark:bg-gray-950 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1330px]">
        <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[1fr_0.8fr] md:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
              Privacy &amp; data
            </p>
            <h2 className="testimonial-display text-[clamp(2.5rem,6vw,5.75rem)] leading-[0.92] text-gray-900 dark:text-white">
              Your privacy
              <span className="mt-2 block w-fit -rotate-2 bg-orange-500 px-4 py-2 text-[clamp(1.7rem,4vw,3rem)] leading-none text-white shadow-[7px_7px_0_rgba(249,115,22,0.2)] dark:shadow-[7px_7px_0_rgba(249,115,22,0.35)]">
                matters.
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-gray-600 dark:text-gray-400 md:justify-self-end md:text-lg">
            This page explains what information may be used when you browse,
            book an event, or get in touch with our team.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start lg:gap-12">
          <aside className="lg:sticky lg:top-8">
            <nav
              aria-label="Privacy policy sections"
              className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
            >
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400">
                On this page
              </p>
              <ol className="space-y-1">
                {policySections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-start gap-3 rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-orange-50 hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-orange-500 dark:text-gray-300 dark:hover:bg-orange-500/10 dark:hover:text-orange-400"
                    >
                      <span className="font-bold text-orange-500">
                        {section.number}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-4 rounded-2xl bg-gray-900 p-5 text-white dark:bg-gray-800">
              <ShieldCheck
                aria-hidden="true"
                className="mb-3 text-orange-400"
                size={26}
              />
              <h3 className="font-bold">Need more information?</h3>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                Contact us if you have a question about your personal
                information.
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex text-sm font-semibold text-orange-400 underline decoration-orange-400/50 underline-offset-4 transition-colors hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
              >
                Get in touch
              </Link>
            </div>
          </aside>

          <div className="space-y-4">
            {policySections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 md:p-8"
              >
                <div className="mb-4 flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600 dark:bg-orange-500/15 dark:text-orange-400">
                    {section.number}
                  </span>
                  <h3 className="pt-1 text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
                    {section.title}
                  </h3>
                </div>
                <div className="space-y-4 pl-0 text-sm leading-7 text-gray-600 dark:text-gray-400 md:pl-14 md:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
