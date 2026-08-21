import {
  Phone,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export function CTABanner() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#070914] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28"
    >
      {/* =====================================================
          AMBIENT BACKGROUND
      ===================================================== */}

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
        <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A227]/[0.07] blur-[120px] sm:h-[400px] sm:w-[400px] lg:h-[500px] lg:w-[500px] lg:blur-[150px]" />

        {/* Blue glow */}
        <div className="absolute -right-32 top-0 h-[280px] w-[280px] rounded-full bg-blue-500/[0.045] blur-[110px] sm:-right-40 sm:h-[350px] sm:w-[350px] lg:h-[400px] lg:w-[400px] lg:blur-[140px]" />

        {/* Green glow */}
        <div className="absolute -left-32 bottom-0 h-[260px] w-[260px] rounded-full bg-emerald-500/[0.025] blur-[100px] sm:-left-40 sm:h-[300px] sm:w-[300px] lg:h-[350px] lg:w-[350px] lg:blur-[130px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl">
        {/* =====================================================
            MAIN CTA CARD
        ===================================================== */}

        <div className="group relative overflow-hidden rounded-[24px] border border-[#C9A227]/15 bg-white/[0.025] px-4 py-12 backdrop-blur-xl xs:px-5 sm:rounded-[30px] sm:px-8 sm:py-14 md:px-12 md:py-16 lg:px-20 lg:py-20">
          {/* Animated border glow */}
          <div className="pointer-events-none absolute inset-0 rounded-[24px] bg-gradient-to-br from-[#C9A227]/[0.08] via-transparent to-blue-500/[0.04] sm:rounded-[30px]" />

          {/* Top gold line */}
          <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D9B43A] to-transparent opacity-60 sm:w-1/3" />

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-48 w-48 rounded-full border border-[#C9A227]/10 sm:-right-24 sm:-top-24 sm:h-64 sm:w-64" />

          <div className="pointer-events-none absolute -right-20 -top-20 h-36 w-36 rounded-full border border-[#C9A227]/[0.06] sm:-right-16 sm:-top-16 sm:h-48 sm:w-48" />

          <div className="pointer-events-none absolute -left-32 -bottom-32 h-48 w-48 rounded-full border border-blue-400/[0.06] sm:-left-24 sm:-bottom-24 sm:h-64 sm:w-64" />

          {/* =================================================
              CONTENT
          ================================================= */}

          <div className="relative mx-auto max-w-3xl text-center">
            {/* Eyebrow */}
            <div className="mb-5 flex items-center justify-center gap-2 sm:mb-6">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C9A227]/20 bg-[#C9A227]/10 text-[#D9B43A]">
                <Sparkles size={12} />
              </div>

              <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#D9B43A] xs:text-[9px] xs:tracking-[0.22em] sm:tracking-[0.28em]">
                Your next chapter starts here
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-white xs:text-[31px] sm:text-[42px] lg:text-[48px]">
              The right property
              <span className="block text-[#D9B43A]">
                is closer than you think.
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-4 max-w-xl text-[12px] leading-6 text-white/40 xs:text-[13px] sm:mt-5 sm:text-[14px]">
              Tell us what you&apos;re looking for and let our property
              experts help you find the right opportunity — without
              the pressure.
            </p>

            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:items-center sm:flex-row">
              {/* Phone */}
              <a
                href="tel:+923429107828"
                className="group/phone flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D9B43A] to-[#B78C1C] px-5 py-3.5 text-[11px] font-bold text-[#070914] shadow-[0_12px_40px_rgba(201,162,39,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(201,162,39,0.3)] active:scale-[0.98] sm:w-auto sm:px-6"
              >
                <Phone
                  size={14}
                  strokeWidth={2.2}
                />

                Call an agent

                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover/phone:-translate-y-0.5 group-hover/phone:translate-x-0.5"
                />
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/923429107828"
                target="_blank"
                rel="noopener noreferrer"
                className="group/chat flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.035] px-5 py-3.5 text-[11px] font-medium text-white/75 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/20 hover:bg-emerald-400/[0.07] hover:text-emerald-300 active:scale-[0.98] sm:w-auto sm:px-6"
              >
                <MessageCircle
                  size={14}
                  className="shrink-0 text-emerald-400"
                />

                Chat on WhatsApp

                <ArrowUpRight
                  size={13}
                  className="shrink-0 opacity-40 transition-transform duration-300 group-hover/chat:-translate-y-0.5 group-hover/chat:translate-x-0.5"
                />
              </a>
            </div>

            {/* =================================================
                TRUST INDICATORS
            ================================================= */}

            <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center text-[9px] text-white/25 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3">
              <span className="flex items-center gap-1.5">
                <ShieldCheck
                  size={12}
                  className="shrink-0 text-[#C9A227]/70"
                />
                Verified property guidance
              </span>

              <span className="hidden h-3 w-px bg-white/[0.08] sm:block" />

              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                No obligation
              </span>

              <span className="hidden h-3 w-px bg-white/[0.08] sm:block" />

              <span>
                Honest advice, clear decisions
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================
            CONTACT INFO BELOW
        ===================================================== */}

        <div className="mt-6 flex flex-col items-center justify-center gap-2 px-2 text-center sm:mt-7 sm:flex-row sm:gap-4">
          <span className="text-[8px] uppercase tracking-[0.16em] text-white/20 xs:text-[9px] xs:tracking-[0.2em]">
            Prefer to call?
          </span>

          <a
            href="tel:+923429107828"
            className="font-display text-[11px] font-medium text-white/45 transition-colors hover:text-[#D9B43A] sm:text-[12px]"
          >
            +92 3429107828
          </a>
        </div>
      </div>
    </section>
  );
}