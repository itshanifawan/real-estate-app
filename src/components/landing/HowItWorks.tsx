import {
  Search,
  CalendarCheck,
  FileSignature,
  KeyRound,
  ArrowRight,
  Check,
} from "lucide-react";

const STEPS = [
  {
    icon: Search,
    number: "01",
    title: "Search & Shortlist",
    desc: "Filter by city, budget, and property type to discover properties that genuinely match your requirements.",
  },
  {
    icon: CalendarCheck,
    number: "02",
    title: "Book a Tour",
    desc: "Your dedicated agent arranges site visits around your schedule, either in person or through a virtual walkthrough.",
  },
  {
    icon: FileSignature,
    number: "03",
    title: "Make an Offer",
    desc: "We help coordinate negotiation, documentation and verification so the offer process stays clear and straightforward.",
  },
  {
    icon: KeyRound,
    number: "04",
    title: "Close the Deal",
    desc: "Once everything is agreed, our team coordinates the final transfer and handover until the keys are yours.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#070914] py-16 sm:py-20 lg:py-28"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(217,180,58,1) 1px, transparent 1px), linear-gradient(90deg, rgba(217,180,58,1) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        <div className="absolute left-[20%] top-1/2 h-60 w-60 -translate-y-1/2 rounded-full bg-[#C9A227]/[0.04] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />

        <div className="absolute right-[-100px] top-1/4 h-60 w-60 rounded-full bg-blue-500/[0.035] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />
      </div>

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative mx-auto w-full max-w-7xl px-4 xs:px-5 sm:px-6 lg:px-10">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <div className="mb-4 flex items-center justify-center gap-2.5 sm:mb-5 sm:gap-3">
            <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#C9A227] sm:w-8" />

            <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-[#D9B43A] sm:text-[10px] sm:tracking-[0.3em]">
              Simple by design
            </p>

            <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#C9A227] sm:w-8" />
          </div>

          <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-white sm:text-[40px]">
            From search to{" "}
            <span className="whitespace-nowrap text-[#D9B43A]">
              keys in hand.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl px-1 text-[12px] leading-6 text-white/40 sm:px-0 sm:text-[13.5px]">
            A straightforward property journey supported by experienced
            people at every important step.
          </p>
        </div>

        {/* =====================================================
            PROCESS
        ===================================================== */}

        <div className="relative">
          {/* Desktop connecting line */}

          <div className="pointer-events-none absolute left-[12%] right-[12%] top-[35px] hidden h-px lg:block">
            <div className="h-full bg-gradient-to-r from-[#C9A227]/10 via-[#C9A227]/50 to-[#C9A227]/10" />

            <div className="absolute inset-0 bg-[#C9A227]/20 blur-sm" />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-5">
            {STEPS.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="group relative"
                >
                  {/* =================================================
                      STEP NODE
                  ================================================= */}

                  <div className="relative z-10 mx-auto flex w-fit sm:mx-0 lg:mx-0">
                    {/* outer ring */}

                    <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full border border-[#C9A227]/15 bg-[#070914] transition-all duration-500 group-hover:border-[#C9A227]/40 group-hover:shadow-[0_0_40px_rgba(201,162,39,0.12)] sm:h-[70px] sm:w-[70px]">
                      {/* inner */}

                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-[#D9B43A] transition-all duration-500 group-hover:border-[#C9A227]/30 group-hover:bg-[#C9A227]/10 sm:h-12 sm:w-12">
                        <Icon
                          size={18}
                          strokeWidth={1.6}
                          className="transition-transform duration-500 group-hover:scale-110 sm:h-[19px] sm:w-[19px]"
                        />
                      </div>
                    </div>

                    {/* step number */}

                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#070914] bg-[#C9A227] px-1 text-[7px] font-bold text-[#070914]">
                      {index + 1}
                    </span>
                  </div>

                  {/* =================================================
                      CARD
                  ================================================= */}

                  <div className="relative mt-5 min-h-[205px] rounded-[20px] border border-white/[0.06] bg-white/[0.02] p-4.5 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#C9A227]/20 group-hover:bg-white/[0.035] group-hover:shadow-[0_20px_55px_rgba(0,0,0,0.3)] sm:mt-6 sm:min-h-[225px] sm:rounded-[22px] sm:p-5 lg:min-h-[230px]">
                    {/* number watermark */}

                    <span className="pointer-events-none absolute right-4 top-3 font-display text-[38px] font-semibold leading-none text-white/[0.025] transition-colors duration-500 group-hover:text-[#C9A227]/[0.06] sm:text-[42px]">
                      {step.number}
                    </span>

                    <p className="relative text-[8px] font-semibold uppercase tracking-[0.2em] text-[#C9A227] sm:text-[9px] sm:tracking-[0.22em]">
                      Step {index + 1}
                    </p>

                    <h3 className="relative mt-2 font-display text-[15px] font-semibold text-white transition-colors duration-300 group-hover:text-[#E7C65B] sm:text-[16px]">
                      {step.title}
                    </h3>

                    <p className="relative mt-2 text-[11px] leading-[1.7] text-white/35 sm:text-[11.5px]">
                      {step.desc}
                    </p>

                    {/* mini benefit */}

                    <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-400">
                        <Check
                          size={10}
                          strokeWidth={2.5}
                        />
                      </div>

                      <span className="text-[8.5px] leading-tight text-white/30 sm:text-[9px]">
                        Guided by our property team
                      </span>
                    </div>

                    {/* hover line */}

                    <div className="absolute bottom-0 left-5 right-5 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent transition-transform duration-500 group-hover:scale-x-100 sm:left-6 sm:right-6" />
                  </div>

                  {/* =================================================
                      MOBILE CONNECTOR
                  ================================================= */}

                  {index < STEPS.length - 1 && (
                    <div className="pointer-events-none absolute left-1/2 top-[64px] h-[50px] w-px -translate-x-1/2 bg-gradient-to-b from-[#C9A227]/30 to-transparent sm:hidden" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* =====================================================
            BOTTOM CTA
        ===================================================== */}

        <div className="mt-12 flex flex-col items-center justify-center gap-5 border-t border-white/[0.06] pt-7 text-center sm:mt-14 sm:flex-row sm:pt-8 sm:text-left">
          <div className="max-w-md">
            <p className="font-display text-[12px] font-semibold text-white/70 sm:text-[13px]">
              Ready to find your next address?
            </p>

            <p className="mt-1 text-[9px] leading-relaxed text-white/30 sm:text-[10px]">
              Start with a property search or speak with our team.
            </p>
          </div>

          <a
            href="#listings"
            className="group flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#D9B43A] to-[#B78C1C] px-5 py-3 text-[10px] font-bold text-[#070914] shadow-[0_10px_35px_rgba(201,162,39,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_45px_rgba(201,162,39,0.3)]"
          >
            Start exploring

            <ArrowRight
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}