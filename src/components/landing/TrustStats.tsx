import {
  Building2,
  Users2,
  MapPinned,
  Award,
  ArrowUpRight,
} from "lucide-react";

import { connectDB } from "@/lib/mongodb";
import ListingModel from "@/models/Listing";
import AgentModel from "@/models/Agent";

async function getStats() {
  try {
    await connectDB();

    const [listingCount, agentCount, cities] = await Promise.all([
      ListingModel.countDocuments({}),
      AgentModel.countDocuments({}),
      ListingModel.distinct("city"),
    ]);

    return {
      listingCount,
      agentCount,
      cityCount: cities.length,
    };
  } catch {
    return {
      listingCount: 0,
      agentCount: 0,
      cityCount: 0,
    };
  }
}

export async function TrustStats() {
  const {
    listingCount,
    agentCount,
    cityCount,
  } = await getStats();

  const stats = [
    {
      label: "Properties Listed",
      value: `${listingCount}+`,
      icon: Building2,
      description: "Verified opportunities",
    },
    {
      label: "Cities Covered",
      value: `${cityCount}+`,
      icon: MapPinned,
      description: "Across Pakistan",
    },
    {
      label: "Active Agents",
      value: `${agentCount}+`,
      icon: Users2,
      description: "Market specialists",
    },
    {
      label: "Years of Trust",
      value: "15+",
      icon: Award,
      description: "Built on confidence",
    },
  ];

  return (
    <section
      className="
        relative
        overflow-hidden
        border-y
        border-white/[0.06]
        bg-[#070914]
      "
    >
      {/* Ambient glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-[10%]
          top-1/2
          h-28
          w-28
          -translate-y-1/2
          rounded-full
          bg-[#C9A227]/[0.06]
          blur-[70px]
          sm:left-[15%]
          sm:h-36
          sm:w-36
          sm:blur-[80px]
          lg:left-[20%]
          lg:h-40
          lg:w-40
          lg:blur-[90px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          right-[8%]
          top-1/2
          h-24
          w-24
          -translate-y-1/2
          rounded-full
          bg-blue-500/[0.05]
          blur-[65px]
          sm:right-[12%]
          sm:h-28
          sm:w-28
          sm:blur-[75px]
          lg:right-[15%]
          lg:h-32
          lg:w-32
          lg:blur-[80px]
        "
      />

      {/* Subtle top line */}
      <div
        className="
          absolute
          left-0
          right-0
          top-0
          h-px
          bg-gradient-to-r
          from-transparent
          via-[#C9A227]/25
          to-transparent
        "
      />

      {/* Main container */}
      <div
        className="
          relative
          mx-auto
          w-full
          max-w-7xl
          px-3
          sm:px-6
          lg:px-10
        "
      >
        <div
          className="
            grid
            grid-cols-2
            divide-x
            divide-y
            divide-white/[0.06]
            sm:grid-cols-4
            sm:divide-y-0
          "
        >
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="
                  group
                  relative
                  px-3
                  py-5
                  transition-all
                  duration-500
                  hover:bg-white/[0.025]
                  sm:px-5
                  sm:py-7
                  md:px-7
                  md:py-8
                  lg:px-10
                "
              >
                {/* Hover glow */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-x-5
                    bottom-0
                    h-px
                    scale-x-0
                    bg-gradient-to-r
                    from-transparent
                    via-[#C9A227]/60
                    to-transparent
                    transition-transform
                    duration-500
                    group-hover:scale-x-100
                    sm:inset-x-7
                    lg:inset-x-8
                  "
                />

                <div
                  className="
                    flex
                    items-center
                    gap-2.5
                    sm:gap-3
                    md:gap-4
                  "
                >
                  {/* Icon */}
                  <div
                    className="
                      relative
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-[10px]
                      border
                      border-white/[0.08]
                      bg-white/[0.035]
                      text-[#D9B43A]
                      transition-all
                      duration-500
                      group-hover:border-[#C9A227]/30
                      group-hover:bg-[#C9A227]/10
                      group-hover:shadow-[0_0_25px_rgba(201,162,39,0.12)]
                      sm:h-10
                      sm:w-10
                      sm:rounded-xl
                      md:h-11
                      md:w-11
                    "
                  >
                    <Icon
                      size={16}
                      strokeWidth={1.7}
                      className="
                        transition-transform
                        duration-500
                        group-hover:scale-110
                        sm:hidden
                      "
                    />

                    <Icon
                      size={18}
                      strokeWidth={1.7}
                      className="
                        hidden
                        transition-transform
                        duration-500
                        group-hover:scale-110
                        sm:block
                      "
                    />

                    {/* Tiny status dot */}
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

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-1">
                      <p
                        className="
                          truncate
                          font-display
                          text-[20px]
                          font-semibold
                          leading-none
                          tracking-tight
                          text-white
                          transition-colors
                          duration-300
                          group-hover:text-[#E7C65B]
                          sm:text-[23px]
                          md:text-[28px]
                        "
                      >
                        {stat.value}
                      </p>

                      <ArrowUpRight
                        size={12}
                        className="
                          shrink-0
                          translate-y-[-2px]
                          text-[#C9A227]
                          opacity-0
                          transition-all
                          duration-300
                          group-hover:translate-x-0.5
                          group-hover:-translate-y-0.5
                          group-hover:opacity-100
                          sm:h-[13px]
                          sm:w-[13px]
                        "
                      />
                    </div>

                    <p
                      className="
                        mt-1
                        truncate
                        text-[9.5px]
                        font-medium
                        text-white/55
                        sm:mt-1.5
                        sm:text-[11px]
                        md:text-[12px]
                      "
                    >
                      {stat.label}
                    </p>

                    <p
                      className="
                        mt-1
                        hidden
                        truncate
                        text-[9px]
                        text-white/25
                        sm:block
                      "
                    >
                      {stat.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom line */}
      <div
        className="
          absolute
          bottom-0
          left-0
          right-0
          h-px
          bg-gradient-to-r
          from-transparent
          via-white/[0.05]
          to-transparent
        "
      />
    </section>
  );
}