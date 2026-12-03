import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "How do I book an event?",
    answer:
      "Browse the events, choose the one you want, add it to your cart, and complete checkout. Your booking details will be available in your account.",
  },
  {
    question: "Where can I find my bookings?",
    answer:
      "Sign in and open My Account to see your booking history and view the details for each booking.",
  },
  {
    question: "Can I change or cancel a booking?",
    answer:
      "Options can depend on the event. Contact our team with your booking details and we’ll help you understand what’s available.",
  },
  {
    question: "How will I get help with a booking?",
    answer:
      "Reach out through our Contact Us page and include your booking details so our team can help you faster.",
  },
];

export default function FaqsSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="bg-gray-50 px-4 py-14 transition-colors duration-300 dark:bg-gray-950 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1330px]">
        <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
              Need a hand?
            </p>
            <h2 className="testimonial-display text-[clamp(2.5rem,6vw,5.75rem)] leading-[0.92] text-gray-900 dark:text-white">
              Questions?
              <span className="mt-2 block w-fit -rotate-2 bg-orange-500 px-4 py-2 text-[clamp(1.7rem,4vw,3rem)] leading-none text-white shadow-[7px_7px_0_rgba(249,115,22,0.2)] dark:shadow-[7px_7px_0_rgba(249,115,22,0.35)]">
                Answers.
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-gray-600 dark:text-gray-400 md:justify-self-end md:text-lg">
            Everything you need to know about finding events, managing your
            bookings, and getting support from our team.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div
                key={faq.question}
                className={`rounded-xl border bg-white px-5 shadow-sm transition-colors dark:bg-gray-900 ${
                  isOpen
                    ? "border-orange-300 dark:border-orange-500/60"
                    : "border-gray-200 dark:border-gray-800"
                }`}
              >
                <button
                  type="button"
                  id={`faq-question-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:text-white"
                >
                  <span className="flex items-center gap-4">
                    <span className="text-sm font-bold text-orange-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {faq.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    size={20}
                    className={`shrink-0 text-orange-500 transition-transform duration-300 motion-reduce:transition-none ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="pb-5 pl-9 pr-8 leading-7 text-gray-600 dark:text-gray-400">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-gray-900 p-6 text-white dark:bg-gray-800 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <div>
            <h3 className="text-xl font-bold">Still have a question?</h3>
            <p className="mt-1 text-sm text-gray-300">
              Our team is happy to help you with your booking.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-md bg-orange-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
          >
            Contact Us
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
