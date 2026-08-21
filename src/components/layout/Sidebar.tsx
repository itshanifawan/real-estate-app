"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutGrid,
  Building2,
  Users,
  UserRound,
  Receipt,
  Settings,
  KeyRound,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutGrid },
  { label: "Listings", href: "/listings", icon: Building2 },
  { label: "Leads", href: "/leads", icon: Users },
  { label: "Agents", href: "/agents", icon: UserRound },
  { label: "Transactions", href: "/transactions", icon: Receipt },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [loggingOut, setLoggingOut] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    if (!confirm("Log out of the admin console?")) return;

    setLoggingOut(true);

    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/login");
      router.refresh();
    }
  }

  function closeMobileSidebar() {
    setMobileOpen(false);
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open navigation menu"
        className="
          focus-ring
          fixed
          left-3
          top-3
          z-40
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-key
          border
          border-ink-900/10
          bg-surface
          text-ink-700
          shadow-pop
          hover:bg-ink-900/[0.03]
          lg:hidden
        "
      >
        <Menu size={18} />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMobileSidebar}
          className="
            fixed
            inset-0
            z-40
            bg-ink-900/40
            backdrop-blur-[2px]
            lg:hidden
          "
        />
      )}

      {/* Desktop + Mobile Sidebar */}
      <aside
        className={cn(
          `
            fixed
            inset-y-0
            left-0
            z-50
            flex
            w-64
            flex-col
            bg-ink-900
            transition-transform
            duration-200
            ease-out
            lg:z-30
            lg:translate-x-0
            lg:flex
          `,
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full"
        )}
      >
        {/* Header / Logo */}
        <div
          className="
            flex
            items-center
            justify-between
            gap-2.5
            border-b
            border-white/[0.06]
            px-6
            py-6
          "
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-key
                bg-gold/15
                text-gold-light
              "
            >
              <KeyRound size={18} strokeWidth={2.25} />
            </div>

            <div className="min-w-0">
              <p
                className="
                  truncate
                  font-display
                  text-[17px]
                  font-semibold
                  leading-none
                  text-white
                "
              >
                Hanif Estates
              </p>

              <p
                className="
                  mt-1
                  truncate
                  text-[11px]
                  uppercase
                  tracking-wider
                  text-ink-400
                "
              >
                Admin Console
              </p>
            </div>
          </div>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={closeMobileSidebar}
            aria-label="Close navigation menu"
            className="
              focus-ring
              flex
              h-8
              w-8
              shrink-0
              items-center
              justify-center
              rounded-key
              text-ink-400
              hover:bg-white/[0.04]
              hover:text-white
              lg:hidden
            "
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-4 flex-1 space-y-1 overflow-y-auto px-3">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              pathname?.startsWith(item.href + "/");

            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileSidebar}
                className={cn(
                  `
                    focus-ring
                    group
                    relative
                    flex
                    items-center
                    gap-3
                    rounded-key
                    px-3
                    py-2.5
                    text-[14px]
                    font-medium
                    transition-colors
                  `,
                  isActive
                    ? "bg-gold/10 text-white"
                    : "text-ink-200 hover:bg-white/[0.04] hover:text-white"
                )}
              >
                {isActive && (
                  <span
                    className="
                      absolute
                      -left-3
                      top-1/2
                      h-5
                      w-[3px]
                      -translate-y-1/2
                      rounded-full
                      bg-gold
                    "
                  />
                )}

                <Icon
                  size={17}
                  strokeWidth={2}
                  className={
                    isActive
                      ? "text-gold-light"
                      : "text-ink-400"
                  }
                />

                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User / Logout */}
        <div className="border-t border-white/[0.06] px-3 py-4">
          <div
            className="
              flex
              items-center
              gap-3
              rounded-key
              px-3
              py-2.5
            "
          >
            <img
              src="https://i.pravatar.cc/100?img=68"
              alt=""
              className="
                h-9
                w-9
                shrink-0
                rounded-full
                object-cover
                ring-2
                ring-gold/30
              "
            />

            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-white">
                Muhammad Hanif
              </p>

              <p className="truncate text-[12px] text-ink-400">
                Super Admin
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="
              focus-ring
              mt-1
              flex
              w-full
              items-center
              gap-3
              rounded-key
              px-3
              py-2.5
              text-[14px]
              font-medium
              text-ink-200
              transition-colors
              hover:bg-signal-red/10
              hover:text-signal-red
              disabled:opacity-60
            "
          >
            <LogOut size={17} strokeWidth={2} />

            <span>
              {loggingOut ? "Logging out..." : "Log out"}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}