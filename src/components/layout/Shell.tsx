import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function Shell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#080B16] text-white">
      {/* =====================================================
          GLOBAL DASHBOARD BACKGROUND
      ====================================================== */}

      {/* Gold ambient glow */}
      <div
        className="
          pointer-events-none
          fixed
          -right-24
          -top-24
          h-[320px]
          w-[320px]
          rounded-full
          bg-[#D9B43A]/[0.055]
          blur-[90px]
          sm:-right-32
          sm:-top-32
          sm:h-[420px]
          sm:w-[420px]
          sm:blur-[105px]
          lg:-right-40
          lg:-top-40
          lg:h-[520px]
          lg:w-[520px]
          lg:blur-[120px]
        "
      />

      {/* Blue ambient glow */}
      <div
        className="
          pointer-events-none
          fixed
          -bottom-32
          -left-24
          h-[320px]
          w-[320px]
          rounded-full
          bg-[#3D5A80]/[0.08]
          blur-[95px]
          sm:-bottom-40
          sm:-left-32
          sm:h-[420px]
          sm:w-[420px]
          sm:blur-[110px]
          lg:-bottom-48
          lg:-left-40
          lg:h-[520px]
          lg:w-[520px]
          lg:blur-[130px]
        "
      />

      {/* Subtle grid */}
      <div
        className="
          pointer-events-none
          fixed
          inset-0
          opacity-[0.025]
        "
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "56px 56px",
        }}
      />

      {/* =====================================================
          SIDEBAR
      ====================================================== */}

      <Sidebar />

      {/* =====================================================
          MAIN AREA
      ====================================================== */}

      <div
        className="
          relative
          min-h-screen
          min-w-0
          lg:pl-64
        "
      >
        <Topbar
          title={title}
          subtitle={subtitle}
        />

        {/* =================================================
            CONTENT
        ================================================= */}

        <main
          className="
            relative
            w-full
            min-w-0
            px-3
            pb-8
            pt-4
            sm:px-5
            sm:pb-10
            sm:pt-5
            md:px-6
            lg:px-10
            lg:pb-14
          "
        >
          {/* Content container */}
          <div
            className="
              mx-auto
              w-full
              max-w-[1600px]
              min-w-0
              animate-[dashboardEnter_0.55s_ease-out]
            "
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}