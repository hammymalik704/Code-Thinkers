import { useEffect, useRef, useState } from "react";
import {
  LuClock,
  LuBriefcase,
  LuUsers,
  LuGlobe,
  LuTrendingUp,
  LuLifeBuoy,
  LuSparkles,
} from "react-icons/lu";

const stats = [
  { icon: LuClock, value: "2005", label: "ESTABLISHED", text: "Two decades of engineering trust" },
  { icon: LuBriefcase, value: "500+", label: "PROJECTS DELIVERED", text: "Web, mobile, AI & enterprise builds" },
  { icon: LuUsers, value: "45K+", label: "SATISFIED CLIENTS", text: "Businesses that grew with us" },
  { icon: LuGlobe, value: "30+", label: "COUNTRIES SERVED", text: "UK, Europe, Middle East & beyond" },
  { icon: LuTrendingUp, value: "4.9/5", label: "CLIENT RATING", text: "Average satisfaction across delivered work" },
  { icon: LuLifeBuoy, value: "24/7", label: "AVAILABILITY", text: "Post launch care you can rely on" },
];

const Impact = () => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#060620] to-[#0a0a2c] pb-[55px] pt-[72px] lg:pt-[100px]"
    >
      <div className="pointer-events-none absolute right-[-200px] top-[-100px] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.08)_0%,transparent_70%)]" />

      <div
        className={`relative mx-auto flex w-full max-w-[1494px] flex-col items-center px-5 text-center transition-all duration-700 sm:px-8 ${
          seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="flex items-center">
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
          <LuSparkles size={18} className="ml-[18px] text-amber-500" />
          <span className="ml-[8px] mr-[18px] text-[13px] font-bold tracking-[0.3em] text-white">
            OUR IMPACT
          </span>
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
        </div>

        <h2 className="mt-[18px] text-[32px] font-bold leading-[1.15] text-white sm:text-[42px] lg:text-[52px]">
          Built for results clients{" "}
          <span className="bg-gradient-to-r from-gray-200 to-gray-400 bg-clip-text text-transparent">
            can measure
          </span>
        </h2>

        <p className="mt-[20px] max-w-[800px] text-[16px] leading-[28px] text-gray-400 sm:text-[20px] sm:leading-[33px]">
          Since 2005, Codes Thinker has helped startups and enterprises ship reliable software,
          scale products faster, and stay competitive — with clear delivery and real outcomes.
        </p>
      </div>

      <div className="relative mx-auto mt-10 grid w-full max-w-[1494px] grid-cols-1 gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:mt-[66px] lg:grid-cols-3 lg:gap-[27px]">
        {stats.map((s, i) => {
          const Icon = s.icon;

          return (
            <div
              key={s.label}
              style={{ transitionDelay: seen ? `${300 + i * 100}ms` : "0ms" }}
              className={`group relative min-h-[170px] rounded-[20px] border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] px-6 pb-5 pt-[26px] sm:px-[32px] sm:pt-[31px] lg:pb-0 transition-all duration-700 hover:-translate-y-1.5 hover:border-amber-500/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)] ${
                seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              <div className="absolute right-6 top-[26px] flex h-[49px] sm:right-[32px] sm:top-[31px] w-[49px] items-center justify-center rounded-[12px] border border-white/10 bg-white/[0.05] transition-all duration-300 group-hover:border-amber-500/60 group-hover:bg-amber-500/10">
                <Icon
                  size={20}
                  strokeWidth={1.6}
                  className="text-white/80 transition-colors duration-300 group-hover:text-amber-500"
                />
              </div>

              <p className="text-[44px] font-bold leading-none text-white">{s.value}</p>
              <p className="mt-[14px] text-[16px] font-bold tracking-[0.15em] text-white">
                {s.label}
              </p>
              <p className="mt-[14px] text-[15px] text-gray-400">{s.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Impact;