import {
  Star,
  Mail,
  Phone,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import { connectDB } from "@/lib/mongodb";
import AgentModel from "@/models/Agent";

async function getTopAgents() {
  try {
    await connectDB();

    const agents = await AgentModel.find({})
      .sort({ rating: -1 })
      .limit(3)
      .lean();

    return JSON.parse(JSON.stringify(agents));
  } catch {
    return [];
  }
}

export async function FeaturedAgents() {
  const agents = await getTopAgents();

  if (agents.length === 0) {
    return null;
  }

  return (
    <section
      id="agents"
      className="relative overflow-hidden bg-[#070914] py-20 lg:py-28"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(217,180,58,1) 1px, transparent 1px), linear-gradient(90deg, rgba(217,180,58,1) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        <div className="absolute left-[-10%] top-[25%] h-[400px] w-[400px] rounded-full bg-[#C9A227]/[0.04] blur-[150px]" />

        <div className="absolute right-[-10%] bottom-0 h-[400px] w-[400px] rounded-full bg-blue-500/[0.035] blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        
        {/* Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#D9B43A]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D9B43A]">
              Meet the Experts
            </p>

            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#D9B43A]" />
          </div>

          <h2 className="font-display text-[32px] font-semibold tracking-[-0.03em] text-white sm:text-[42px]">
            Meet the people behind
            <span className="block text-[#D9B43A]">
              better property decisions.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[13px] leading-6 text-white/40">
            Our experienced property advisors help buyers, sellers
            and investors make confident decisions.
          </p>
        </div>

        {/* Agents */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent: any) => (
            <div
              key={agent.id || agent._id}
              className="group relative overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#101322]/90 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A227]/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.35)]"
            >
              {/* Card glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#C9A227]/[0.045] blur-[70px] transition-opacity duration-500 group-hover:bg-[#C9A227]/[0.08]" />

              <div className="relative text-center">
                {/* Avatar */}
                <div className="relative mx-auto w-fit">
                  <div className="rounded-full border border-[#C9A227]/25 p-1">
                    <img
                      src={agent.avatar}
                      alt={agent.name}
                      className="h-24 w-24 rounded-full object-cover"
                    />
                  </div>

                  <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#101322] bg-emerald-400 text-[#070914]">
                    <ShieldCheck size={13} />
                  </div>
                </div>

                <h3 className="mt-5 font-display text-[19px] font-semibold text-white">
                  {agent.name}
                </h3>

                {/* Rating */}
                <div className="mt-2 flex items-center justify-center gap-1.5">
                  <div className="flex items-center gap-0.5 text-[#D9B43A]">
                    <Star
                      size={13}
                      fill="currentColor"
                    />

                    <span className="text-[12px] font-semibold">
                      {agent.rating}
                    </span>
                  </div>

                  <span className="text-[10px] text-white/25">
                    Top rated advisor
                  </span>
                </div>

                {/* Stats */}
                <div className="mt-6 grid grid-cols-2 divide-x divide-white/[0.07] border-y border-white/[0.07] py-4">
                  <div>
                    <p className="font-display text-[17px] font-semibold text-white">
                      {agent.dealsClosed}
                    </p>

                    <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-white/30">
                      Deals Closed
                    </p>
                  </div>

                  <div>
                    <p className="font-display text-[17px] font-semibold text-white">
                      {agent.listings}
                    </p>

                    <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-white/30">
                      Active Listings
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-2.5 text-[10px] font-medium text-white/55 transition-all duration-300 hover:border-[#C9A227]/25 hover:bg-[#C9A227]/10 hover:text-[#E7C65B]"
                  >
                    <Mail size={13} />
                    Email
                  </a>

                  <a
                    href={`tel:${agent.phone}`}
                    className="group/phone flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-2.5 text-[10px] font-medium text-white/55 transition-all duration-300 hover:border-emerald-400/20 hover:bg-emerald-400/[0.08] hover:text-emerald-300"
                  >
                    <Phone size={13} />
                    Call

                    <ArrowUpRight
                      size={11}
                      className="opacity-40 transition-transform duration-300 group-hover/phone:-translate-y-0.5 group-hover/phone:translate-x-0.5"
                    />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}