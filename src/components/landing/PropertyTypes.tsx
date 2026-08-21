import {
  Home,
  Building,
  Castle,
  Trees,
  Store,
  ArrowUpRight,
} from "lucide-react";

import { connectDB } from "@/lib/mongodb";
import ListingModel from "@/models/Listing";

const TYPE_META: Record<
  string,
  {
    icon: any;
    blurb: string;
    gradient: string;
  }
> = {
  House: {
    icon: Home,
    blurb: "Family homes in gated communities",
    gradient:
      "from-amber-500/20 via-transparent to-transparent",
  },

  Apartment: {
    icon: Building,
    blurb: "Modern apartments & penthouses",
    gradient:
      "from-blue-500/20 via-transparent to-transparent",
  },

  Villa: {
    icon: Castle,
    blurb: "Luxury villas with private amenities",
    gradient:
      "from-purple-500/20 via-transparent to-transparent",
  },

  Plot: {
    icon: Trees,
    blurb: "Residential & commercial plots",
    gradient:
      "from-emerald-500/20 via-transparent to-transparent",
  },

  Commercial: {
    icon: Store,
    blurb: "Offices, plazas & retail spaces",
    gradient:
      "from-rose-500/20 via-transparent to-transparent",
  },
};

async function getTypeCounts() {
  try {
    await connectDB();

    const counts = await ListingModel.aggregate([
      {
        $group: {
          _id: "$type",
          count: {
            $sum: 1,
          },
        },
      },
    ]);

    const map: Record<string, number> = {};

    counts.forEach((c: any) => {
      map[c._id] = c.count;
    });

    return map;
  } catch {
    return {};
  }
}

export async function PropertyTypes() {
  const counts = await getTypeCounts();

  const types = Object.keys(TYPE_META);

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#070914]
        px-4
        py-14
        sm:px-6
        sm:py-20
        lg:px-10
        lg:py-24
      "
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* Grid */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.025]
          "
          style={{
            backgroundImage:
              "linear-gradient(rgba(217,180,58,1) 1px, transparent 1px), linear-gradient(90deg, rgba(217,180,58,1) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        {/* Ambient glow */}
        <div
          className="
            absolute
            left-[5%]
            top-1/3
            h-52
            w-52
            rounded-full
            bg-[#C9A227]/[0.055]
            blur-[90px]
            sm:left-[10%]
            sm:h-64
            sm:w-64
            sm:blur-[110px]
            lg:h-72
            lg:w-72
            lg:blur-[120px]
          "
        />

        <div
          className="
            absolute
            bottom-0
            right-[-5%]
            h-60
            w-60
            rounded-full
            bg-blue-500/[0.035]
            blur-[100px]
            sm:right-[5%]
            sm:h-72
            sm:w-72
            sm:blur-[115px]
            lg:h-80
            lg:w-80
            lg:blur-[130px]
          "
        />
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Heading */}
        <div
          className="
            mx-auto
            mb-9
            max-w-2xl
            text-center
            sm:mb-12
          "
        >
          <div
            className="
              mb-3
              flex
              items-center
              justify-center
              gap-2
              sm:mb-4
              sm:gap-3
            "
          >
            <span
              className="
                h-px
                w-5
                bg-gradient-to-r
                from-transparent
                to-[#C9A227]
                sm:w-8
              "
            />

            <p
              className="
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.22em]
                text-[#D9B43A]
                sm:text-[10px]
                sm:tracking-[0.28em]
              "
            >
              Explore Properties
            </p>

            <span
              className="
                h-px
                w-5
                bg-gradient-to-l
                from-transparent
                to-[#C9A227]
                sm:w-8
              "
            />
          </div>

          <h2
            className="
              font-display
              text-[25px]
              font-semibold
              leading-tight
              tracking-[-0.025em]
              text-white
              sm:text-[30px]
              md:text-[34px]
              lg:text-[38px]
            "
          >
            Find the right
            <span className="ml-1.5 text-[#D9B43A] sm:ml-2">
              property type
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-3
              max-w-lg
              text-[12px]
              leading-5
              text-white/40
              sm:mt-4
              sm:text-[13.5px]
              sm:leading-6
              md:text-[14px]
            "
          >
            From family homes to high-value investments, explore
            properties tailored to the way you want to live and invest.
          </p>
        </div>

        {/* =================================================
            CATEGORY GRID
        ================================================= */}

        <div
          className="
            grid
            grid-cols-2
            gap-2.5
            sm:grid-cols-2
            sm:gap-3
            md:grid-cols-3
            md:gap-4
            lg:grid-cols-5
          "
        >
          {types.map((type, index) => {
            const meta = TYPE_META[type];
            const Icon = meta.icon;
            const count = counts[type] || 0;

            return (
              <a
                key={type}
                href="#listings"
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[18px]
                  border
                  border-white/[0.07]
                  bg-white/[0.025]
                  p-4
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:border-[#C9A227]/25
                  hover:bg-white/[0.045]
                  hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]
                  sm:rounded-[20px]
                  sm:p-5
                  md:rounded-[22px]
                  md:p-6
                "
              >
                {/* =================================================
                    CARD TOP GLOW
                ================================================= */}

                <div
                  className={`
                    pointer-events-none
                    absolute
                    -right-14
                    -top-14
                    h-32
                    w-32
                    rounded-full
                    bg-gradient-to-br
                    ${meta.gradient}
                    blur-2xl
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                    sm:-right-16
                    sm:-top-16
                    sm:h-40
                    sm:w-40
                  `}
                />

                {/* =================================================
                    CARD NUMBER
                ================================================= */}

                <div
                  className="
                    absolute
                    right-4
                    top-4
                    text-[8px]
                    font-medium
                    tracking-[0.16em]
                    text-white/15
                    transition-colors
                    duration-300
                    group-hover:text-[#D9B43A]/50
                    sm:right-5
                    sm:top-5
                    sm:text-[9px]
                    sm:tracking-[0.18em]
                  "
                >
                  0{index + 1}
                </div>

                {/* =================================================
                    ICON
                ================================================= */}

                <div
                  className="
                    relative
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-[12px]
                    border
                    border-white/[0.07]
                    bg-white/[0.035]
                    text-white/60
                    transition-all
                    duration-500
                    group-hover:border-[#C9A227]/30
                    group-hover:bg-[#C9A227]/10
                    group-hover:text-[#E7C65B]
                    group-hover:shadow-[0_0_30px_rgba(201,162,39,0.12)]
                    sm:h-11
                    sm:w-11
                    sm:rounded-[14px]
                    md:h-12
                    md:w-12
                    md:rounded-[15px]
                  "
                >
                  <Icon
                    size={18}
                    strokeWidth={1.6}
                    className="
                      transition-transform
                      duration-500
                      group-hover:scale-110
                      sm:h-[19px]
                      sm:w-[19px]
                      md:h-5
                      md:w-5
                    "
                  />

                  {/* Icon dot */}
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

                {/* =================================================
                    TEXT
                ================================================= */}

                <h3
                  className="
                    mt-4
                    font-display
                    text-[14px]
                    font-semibold
                    text-white
                    transition-colors
                    duration-300
                    group-hover:text-[#E7C65B]
                    sm:mt-5
                    sm:text-[15px]
                    md:mt-6
                    md:text-[16px]
                  "
                >
                  {type}
                </h3>

                <p
                  className="
                    mt-1.5
                    min-h-0
                    text-[10px]
                    leading-[1.55]
                    text-white/35
                    sm:mt-2
                    sm:min-h-[36px]
                    sm:text-[11px]
                    md:min-h-[38px]
                    md:text-[11.5px]
                    md:leading-[1.6]
                  "
                >
                  {meta.blurb}
                </p>

                {/* =================================================
                    BOTTOM
                ================================================= */}

                <div
                  className="
                    mt-4
                    flex
                    items-center
                    justify-between
                    border-t
                    border-white/[0.06]
                    pt-3
                    sm:mt-5
                    sm:pt-4
                  "
                >
                  <div className="min-w-0">
                    <span
                      className="
                        font-display
                        text-[13px]
                        font-semibold
                        text-white
                        sm:text-[14px]
                        md:text-[15px]
                      "
                    >
                      {count}
                    </span>

                    <span
                      className="
                        ml-0.5
                        text-[8px]
                        text-white/30
                        sm:ml-1
                        sm:text-[9px]
                        md:text-[10px]
                      "
                    >
                      listings
                    </span>
                  </div>

                  <div
                    className="
                      flex
                      h-6
                      w-6
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/[0.08]
                      text-white/25
                      transition-all
                      duration-300
                      group-hover:border-[#C9A227]/30
                      group-hover:bg-[#C9A227]
                      group-hover:text-[#070914]
                      sm:h-7
                      sm:w-7
                    "
                  >
                    <ArrowUpRight
                      size={11}
                      className="
                        transition-transform
                        duration-300
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                        sm:h-[13px]
                        sm:w-[13px]
                      "
                    />
                  </div>
                </div>

                {/* =================================================
                    BOTTOM HOVER LINE
                ================================================= */}

                <div
                  className="
                    absolute
                    bottom-0
                    left-5
                    right-5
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
                    sm:left-6
                    sm:right-6
                  "
                />
              </a>
            );
          })}
        </div>

        {/* =====================================================
            BOTTOM TRUST LINE
        ===================================================== */}

        <div
          className="
            mt-8
            flex
            flex-col
            items-center
            justify-between
            gap-3
            border-t
            border-white/[0.06]
            pt-5
            text-center
            sm:mt-10
            sm:flex-row
            sm:gap-4
            sm:pt-6
            sm:text-left
          "
        >
          <p
            className="
              text-[8px]
              uppercase
              tracking-[0.16em]
              text-white/25
              sm:text-[10px]
              sm:tracking-[0.2em]
            "
          >
            Carefully curated property categories
          </p>

          <a
            href="#listings"
            className="
              group
              flex
              items-center
              gap-1.5
              text-[10px]
              font-medium
              text-[#D9B43A]
              sm:gap-2
              sm:text-[11px]
            "
          >
            <span>View all properties</span>

            <ArrowUpRight
              size={12}
              className="
                transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
                sm:h-[13px]
                sm:w-[13px]
              "
            />
          </a>
        </div>
      </div>
    </section>
  );
}