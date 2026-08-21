import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Zara Nadeem",
    role: "Home Buyer, Bahria Town",
    quote:
      "The whole process felt effortless. Our agent understood exactly what we needed and never pushed properties outside our budget.",
    rating: 5,
  },
  {
    name: "Imran Sheikh",
    role: "Investor, Islamabad",
    quote:
      "I've bought three properties through Hanif Estates now. Paperwork was handled cleanly every single time — no surprises.",
    rating: 5,
  },
  {
    name: "Faisal Group",
    role: "Commercial Client, Lahore",
    quote:
      "Their commercial listings are well-vetted and the response time on enquiries is faster than anyone else we've worked with.",
    rating: 4,
  },
];

export function Testimonials() {
  return (
    <section
      className="
        mx-auto
        w-full
        max-w-7xl
        px-4
        py-12
        sm:px-6
        sm:py-14
        md:py-16
        lg:px-10
      "
    >
      {/* Header */}
      <div
        className="
          mb-8
          text-center
          sm:mb-10
        "
      >
        <p
          className="
            text-[10px]
            font-semibold
            uppercase
            tracking-[0.12em]
            text-signal-blue
            sm:text-[12.5px]
            sm:tracking-wide
          "
        >
          Client stories
        </p>

        <h2
          className="
            mt-1.5
            font-display
            text-[24px]
            font-semibold
            leading-tight
            text-ink-900
            sm:mt-2
            sm:text-[28px]
          "
        >
          What our clients say
        </h2>
      </div>

      {/* Testimonials */}
      <div
        className="
          grid
          grid-cols-1
          gap-4
          sm:gap-5
          md:grid-cols-3
          md:gap-6
        "
      >
        {TESTIMONIALS.map((t) => (
          <div
            key={t.name}
            className="
              rounded-key
              border
              border-ink-900/[0.06]
              bg-surface
              p-5
              shadow-card
              sm:p-6
            "
          >
            {/* Quote Icon */}
            <Quote
              size={20}
              className="text-ink-900/[0.12] sm:h-[22px] sm:w-[22px]"
            />

            {/* Quote */}
            <p
              className="
                mt-3
                text-[12.5px]
                leading-[1.7]
                text-ink-700
                sm:text-[13.5px]
                sm:leading-relaxed
              "
            >
              &ldquo;{t.quote}&rdquo;
            </p>

            {/* Rating */}
            <div
              className="
                mt-4
                flex
                items-center
                gap-0.5
                text-signal-amber
              "
            >
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  fill="currentColor"
                  className="sm:h-[13px] sm:w-[13px]"
                />
              ))}
            </div>

            {/* Client Info */}
            <div
              className="
                mt-3
                border-t
                border-ink-900/[0.05]
                pt-3
              "
            >
              <p
                className="
                  text-[12px]
                  font-semibold
                  text-ink-900
                  sm:text-[13px]
                "
              >
                {t.name}
              </p>

              <p
                className="
                  mt-0.5
                  text-[11px]
                  text-ink-400
                  sm:text-[12px]
                "
              >
                {t.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}