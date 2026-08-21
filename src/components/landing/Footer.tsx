import Link from "next/link";
import {
  KeyRound,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

const FOOTER_LINKS = {
  Company: [
    { label: "About Us", href: "#why-us" },
    { label: "Our Agents", href: "#agents" },
    { label: "Careers", href: "#" },
  ],
  Explore: [
    { label: "Houses", href: "#listings" },
    { label: "Apartments", href: "#listings" },
    { label: "Commercial", href: "#listings" },
    { label: "Plots", href: "#listings" },
  ],
  Support: [
    { label: "Contact Us", href: "#contact" },
    { label: "Agent Login", href: "/dashboard" },
    { label: "FAQs", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050710] text-white">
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

        <div className="absolute -left-52 top-0 h-[280px] w-[280px] rounded-full bg-[#C9A227]/[0.035] blur-[100px] sm:-left-40 sm:h-[400px] sm:w-[400px] sm:blur-[140px]" />

        <div className="absolute -right-52 bottom-0 h-[280px] w-[280px] rounded-full bg-blue-500/[0.025] blur-[100px] sm:-right-40 sm:h-[400px] sm:w-[400px] sm:blur-[140px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* =====================================================
            TOP GOLD LINE
        ===================================================== */}

        <div className="h-px bg-gradient-to-r from-transparent via-[#C9A227]/50 to-transparent" />

        {/* =====================================================
            MAIN FOOTER
        ===================================================== */}

        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          {/* =================================================
              BRAND
          ================================================= */}

          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="#home"
              className="group inline-flex max-w-full items-center gap-3"
            >
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] border border-[#C9A227]/25 bg-[#C9A227]/10 text-[#D9B43A] transition-all duration-300 group-hover:border-[#C9A227]/50 group-hover:bg-[#C9A227]/15 group-hover:shadow-[0_0_30px_rgba(201,162,39,0.15)] sm:h-11 sm:w-11 sm:rounded-[14px]">
                <KeyRound
                  size={19}
                  strokeWidth={1.6}
                />

                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#D9B43A]" />
              </div>

              <div className="min-w-0">
                <p className="font-display text-[17px] font-semibold tracking-tight text-white sm:text-[18px]">
                  Hanif Estates
                </p>

                <p className="mt-0.5 whitespace-nowrap text-[7px] uppercase tracking-[0.2em] text-[#C9A227]/70 sm:text-[8px] sm:tracking-[0.28em]">
                  Property • Trust • Legacy
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-[11.5px] leading-[1.8] text-white/35 sm:mt-6 sm:text-[12px]">
              Connecting buyers, sellers and investors with carefully
              selected property opportunities across Pakistan.
            </p>

            {/* Trust badge */}

            <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-2 sm:mt-6">
              <ShieldCheck
                size={13}
                className="shrink-0 text-[#C9A227]"
              />

              <span className="truncate text-[8.5px] font-medium text-white/40 sm:text-[9px]">
                Trusted property guidance since 2010
              </span>
            </div>

            {/* Socials */}

            <div className="mt-6 flex items-center gap-2 sm:mt-7">
              <a
                href="#"
                aria-label="Facebook"
                className="group flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] text-white/35 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227]/30 hover:bg-[#C9A227]/10 hover:text-[#D9B43A]"
              >
                <Facebook size={14} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="group flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] text-white/35 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227]/30 hover:bg-[#C9A227]/10 hover:text-[#D9B43A]"
              >
                <Instagram size={14} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="group flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] text-white/35 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227]/30 hover:bg-[#C9A227]/10 hover:text-[#D9B43A]"
              >
                <Linkedin size={14} />
              </a>
            </div>
          </div>

          {/* =================================================
              LINK GROUPS
          ================================================= */}

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div
              key={heading}
              className="lg:col-span-2"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9B43A]">
                {heading}
              </p>

              <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group flex w-fit items-center gap-1 text-[11px] text-white/35 transition-colors duration-200 hover:text-white/80 sm:text-[11.5px]"
                    >
                      <span>
                        {link.label}
                      </span>

                      <ChevronRight
                        size={11}
                        className="-ml-1 shrink-0 opacity-0 transition-all duration-200 group-hover:ml-0 group-hover:opacity-100 group-hover:text-[#C9A227]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* =================================================
              CONTACT
          ================================================= */}

          <div className="sm:col-span-2 lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9B43A]">
              Get in Touch
            </p>

            <div className="mt-4 space-y-3.5 sm:mt-5 sm:space-y-4">
              {/* Location */}

              <div className="flex items-start gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-[#C9A227]">
                  <MapPin size={12} />
                </div>

                <p className="pt-1 text-[10px] leading-relaxed text-white/35 sm:text-[10.5px]">
                  Blue Area,
                  <br />
                  Islamabad, Pakistan
                </p>
              </div>

              {/* Phone */}

              <a
                href="tel:+923429107828"
                className="group flex min-w-0 items-center gap-3"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-[#C9A227] transition-colors group-hover:border-[#C9A227]/25">
                  <Phone size={12} />
                </div>

                <span className="truncate text-[10px] text-white/35 transition-colors group-hover:text-white/70 sm:text-[10.5px]">
                  +92 21 3567 8900
                </span>
              </a>

              {/* Email */}

              <a
                href="mailto:hello@hanifestates.com"
                className="group flex min-w-0 items-center gap-3"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-[#C9A227]">
                  <Mail size={12} />
                </div>

                <span className="min-w-0 truncate text-[10px] text-white/35 transition-colors group-hover:text-white/70 sm:text-[10.5px]">
                  hello@hanifestates.com
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* =====================================================
            FEATURE STRIP
        ===================================================== */}

        <div className="mb-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-4 sm:mb-8 sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-center gap-3">
            <div className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-400" />

            <p className="text-[8px] uppercase leading-relaxed tracking-[0.14em] text-white/30 sm:text-[9px] sm:tracking-[0.18em]">
              Helping people find better places to live
            </p>
          </div>

          <Link
            href="#contact"
            className="group flex shrink-0 items-center gap-1.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#D9B43A] transition-colors hover:text-[#E7C65B] sm:text-[9px] sm:tracking-[0.16em]"
          >
            Talk to our team

            <ArrowUpRight
              size={12}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* =====================================================
            BOTTOM BAR
        ===================================================== */}

        <div className="flex flex-col items-center gap-4 border-t border-white/[0.06] py-5 text-center sm:flex-row sm:flex-wrap sm:justify-between sm:py-6 sm:text-left">
          <p className="text-[8.5px] text-white/25 sm:text-[9.5px]">
            © {new Date().getFullYear()} Hanif Estates. All rights reserved.
          </p>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              href="#"
              className="text-[8.5px] text-white/25 transition-colors hover:text-white/60 sm:text-[9.5px]"
            >
              Privacy Policy
            </Link>

            <span className="h-3 w-px bg-white/[0.08]" />

            <Link
              href="#"
              className="text-[8.5px] text-white/25 transition-colors hover:text-white/60 sm:text-[9.5px]"
            >
              Terms of Service
            </Link>
          </div>

          <p className="text-[7.5px] uppercase tracking-[0.13em] text-white/15 sm:text-[9px] sm:tracking-[0.18em]">
            Built for better property decisions
          </p>
        </div>
      </div>
    </footer>
  );
}