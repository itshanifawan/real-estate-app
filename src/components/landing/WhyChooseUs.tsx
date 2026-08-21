import {
  ShieldCheck,
  Handshake,
  Clock,
  BadgePercent,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    number: "01",
    title: "Verified Listings",
    desc: "Every property is carefully reviewed and documents are cross-checked before it reaches our platform.",
    highlights: ["Document verification", "Property inspection"],
  },
  {
    icon: Handshake,
    number: "02",
    title: "Dedicated Agents",
    desc: "A dedicated property expert stays with you from the first shortlist all the way through closing.",
    highlights: ["Personal guidance", "End-to-end support"],
  },
  {
    icon: Clock,
    number: "03",
    title: "Fast Turnaround",
    desc: "Our streamlined process helps buyers and investors move from property discovery to agreement faster.",
    highlights: ["Faster shortlisting", "Smooth coordination"],
  },
  {
    icon: BadgePercent,
    number: "04",
    title: "Transparent Pricing",
    desc: "Clear pricing and agreed fees from the beginning. No unexpected costs hiding behind the fine print.",
    highlights: ["Upfront pricing", "No hidden surprises"],
  },
];

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="
        relative
        overflow-hidden
        bg-[#070914]
        py-14
        sm:py-16
        md:py-20
        lg:py-28
      "
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(217,180,58,1) 1px, transparent 1px), linear-gradient(90deg, rgba(217,180,58,1) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        {/* Gold glow */}
        <div
          className="
            absolute
            left-1/2
            top-0
            h-[280px]
            w-[280px]
            -translate-x-1/2
            rounded-full
            bg-[#C9A227]/[0.045]
            blur-[100px]
            sm:h-[340px]
            sm:w-[340px]
            sm:blur-[120px]
            lg:h-[420px]
            lg:w-[420px]
            lg:blur-[150px]
          "
        />

        {/* Side glow */}
        <div
          className="
            absolute
            -right-24
            bottom-0
            h-[280px]
            w-[280px]
            rounded-full
            bg-blue-600/[0.035]
            blur-[100px]
            sm:-right-28
            sm:h-[340px]
            sm:w-[340px]
            sm:blur-[120px]
            lg:-right-32
            lg:h-[400px]
            lg:w-[400px]
            lg:blur-[150px]
          "
        />
      </div>

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div
        className="
          relative
          mx-auto
          w-full
          max-w-7xl
          px-4
          sm:px-6
          lg:px-10
        "
      >
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div
          className="
            mx-auto
            mb-10
            max-w-2xl
            text-center
            sm:mb-12
            md:mb-14
          "
        >
          <div
            className="
              mb-4
              flex
              items-center
              justify-center
              gap-2
              sm:mb-5
              sm:gap-3
            "
          >
            <span className="h-px w-5 bg-gradient-to-r from-transparent to-[#C9A227] sm:w-8" />

            <p
              className="
                text-[8px]
                font-semibold
                uppercase
                tracking-[0.22em]
                text-[#D9B43A]
                sm:text-[10px]
                sm:tracking-[0.3em]
              "
            >
              The Hanif Estates Difference
            </p>

            <span className="h-px w-5 bg-gradient-to-l from-transparent to-[#C9A227] sm:w-8" />
          </div>

          <h2
            className="
              font-display
              text-[27px]
              font-semibold
              leading-[1.15]
              tracking-[-0.025em]
              text-white
              sm:text-[34px]
              md:text-[40px]
            "
          >
            Real estate,
            <span className="ml-1.5 block text-[#D9B43A] sm:ml-2 sm:inline">
              done differently.
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-3
              max-w-xl
              px-2
              text-[12px]
              leading-5
              text-white/40
              sm:mt-4
              sm:px-0
              sm:text-[13.5px]
              sm:leading-6
            "
          >
            Buying or selling property should feel simple, transparent
            and confident. That&apos;s exactly what we&apos;ve built our
            experience around.
          </p>
        </div>

        {/* =====================================================
            TRUST BANNER
        ====================================================== */}

        <div
          className="
            mb-6
            flex
            flex-col
            items-stretch
            justify-between
            gap-4
            rounded-[18px]
            border
            border-[#C9A227]/10
            bg-[#C9A227]/[0.035]
            px-4
            py-4
            backdrop-blur-xl
            sm:mb-8
            sm:flex-row
            sm:items-center
            sm:gap-5
            sm:rounded-[22px]
            sm:px-6
            sm:py-5
          "
        >
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-xl
                border
                border-[#C9A227]/20
                bg-[#C9A227]/10
                text-[#E7C65B]
                sm:h-11
                sm:w-11
              "
            >
              <ShieldCheck size={19} strokeWidth={1.7} />
            </div>

            <div className="min-w-0">
              <p
                className="
                  font-display
                  text-[12px]
                  font-semibold
                  leading-5
                  text-white
                  sm:text-[13px]
                "
              >
                Your property journey is in safe hands.
              </p>

              <p
                className="
                  mt-0.5
                  text-[9px]
                  leading-4
                  text-white/35
                  sm:mt-1
                  sm:text-[10px]
                "
              >
                Trusted processes. Experienced people. Clear decisions.
              </p>
            </div>
          </div>

          <div
            className="
              flex
              w-fit
              shrink-0
              items-center
              gap-2
              self-start
              rounded-full
              border
              border-white/[0.07]
              bg-white/[0.025]
              px-3
              py-2
              sm:self-auto
            "
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />

            <span
              className="
                text-[8px]
                font-medium
                uppercase
                tracking-[0.12em]
                text-white/45
                sm:text-[9px]
                sm:tracking-[0.15em]
              "
            >
              Trusted since 2010
            </span>
          </div>
        </div>

        {/* =====================================================
            FEATURES
        ====================================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-3
            sm:grid-cols-2
            sm:gap-4
            lg:grid-cols-4
          "
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[20px]
                  border
                  border-white/[0.07]
                  bg-white/[0.025]
                  p-5
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:border-[#C9A227]/25
                  hover:bg-white/[0.045]
                  hover:shadow-[0_25px_70px_rgba(0,0,0,0.35)]
                  sm:rounded-[24px]
                  sm:p-6
                "
              >
                {/* Hover glow */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-16
                    -top-16
                    h-40
                    w-40
                    rounded-full
                    bg-[#C9A227]/[0.08]
                    blur-3xl
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* Number */}
                <div
                  className="
                    absolute
                    right-4
                    top-4
                    font-display
                    text-[10px]
                    font-medium
                    tracking-[0.2em]
                    text-white/10
                    transition-colors
                    duration-300
                    group-hover:text-[#C9A227]/40
                    sm:right-5
                    sm:top-5
                    sm:text-[11px]
                  "
                >
                  {feature.number}
                </div>

                {/* Icon */}
                <div
                  className="
                    relative
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-[14px]
                    border
                    border-white/[0.07]
                    bg-white/[0.035]
                    text-[#D9B43A]
                    transition-all
                    duration-500
                    group-hover:border-[#C9A227]/30
                    group-hover:bg-[#C9A227]/10
                    group-hover:shadow-[0_0_30px_rgba(201,162,39,0.12)]
                    sm:h-12
                    sm:w-12
                    sm:rounded-[15px]
                  "
                >
                  <Icon
                    size={19}
                    strokeWidth={1.6}
                    className="
                      transition-transform
                      duration-500
                      group-hover:scale-110
                      sm:hidden
                    "
                  />

                  <Icon
                    size={20}
                    strokeWidth={1.6}
                    className="
                      hidden
                      transition-transform
                      duration-500
                      group-hover:scale-110
                      sm:block
                    "
                  />

                  <span
                    className="
                      absolute
                      -right-1
                      -top-1
                      h-2
                      w-2
                      rounded-full
                      border-2
                      border-[#070914]
                      bg-[#D9B43A]
                      opacity-0
                      transition-opacity
                      duration-300
                      group-hover:opacity-100
                    "
                  />
                </div>

                {/* Title */}
                <h3
                  className="
                    relative
                    mt-5
                    font-display
                    text-[15px]
                    font-semibold
                    text-white
                    transition-colors
                    duration-300
                    group-hover:text-[#E7C65B]
                    sm:mt-6
                    sm:text-[16px]
                  "
                >
                  {feature.title}
                </h3>

                {/* Description */}
                <p
                  className="
                    relative
                    mt-2
                    text-[11px]
                    leading-[1.7]
                    text-white/35
                    sm:text-[11.5px]
                  "
                >
                  {feature.desc}
                </p>

                {/* Highlights */}
                <div
                  className="
                    relative
                    mt-4
                    space-y-2
                    border-t
                    border-white/[0.06]
                    pt-4
                    sm:mt-5
                  "
                >
                  {feature.highlights.map((item) => (
                    <div
                      key={item}
                      className="
                        flex
                        items-center
                        gap-2
                        text-[9.5px]
                        text-white/35
                        sm:text-[10px]
                      "
                    >
                      <CheckCircle2
                        size={12}
                        className="shrink-0 text-[#C9A227]/70"
                      />

                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom arrow */}
                <div className="mt-5 flex justify-end sm:mt-6">
                  <div
                    className="
                      flex
                      h-8
                      w-8
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/[0.07]
                      text-white/20
                      transition-all
                      duration-300
                      group-hover:border-[#C9A227]/30
                      group-hover:bg-[#C9A227]
                      group-hover:text-[#070914]
                    "
                  >
                    <ArrowUpRight
                      size={13}
                      className="
                        transition-transform
                        duration-300
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                      "
                    />
                  </div>
                </div>

                {/* Bottom accent */}
                <div
                  className="
                    absolute
                    bottom-0
                    left-6
                    right-6
                    h-px
                    origin-center
                    scale-x-0
                    bg-gradient-to-r
                    from-transparent
                    via-[#C9A227]
                    to-transparent
                    transition-transform
                    duration-500
                    group-hover:scale-x-100
                    sm:left-8
                    sm:right-8
                  "
                />
              </div>
            );
          })}
        </div>

        {/* =====================================================
            BOTTOM MESSAGE
        ====================================================== */}

        <div
          className="
            mt-9
            flex
            flex-col
            items-center
            px-2
            text-center
            sm:mt-12
            sm:px-0
          "
        >
          <div className="flex items-center gap-2 text-white/20 sm:gap-3">
            <span className="h-px w-6 bg-white/[0.08] sm:w-10" />

            <span
              className="
                text-[8px]
                uppercase
                tracking-[0.2em]
                sm:text-[9px]
                sm:tracking-[0.25em]
              "
            >
              More than property
            </span>

            <span className="h-px w-6 bg-white/[0.08] sm:w-10" />
          </div>

          <p
            className="
              mt-3
              max-w-lg
              text-[11px]
              leading-5
              text-white/30
              sm:mt-4
              sm:text-[12px]
              sm:leading-6
            "
          >
            We don&apos;t just help you find a property.
            We help you make a decision you&apos;ll feel confident
            about years from now.
          </p>
        </div>
      </div>
    </section>
  );
}