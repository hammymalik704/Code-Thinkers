import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuClock,
  LuUsers,
  LuTrendingUp,
  LuBookOpen,
  LuBriefcase,
  LuAward,
} from "react-icons/lu";

const items = [
  {
    icon: LuClock,
    title: "Live Project Tracking",
    text: "Real time updates on milestones and deployments.",
    side: "right",
    x: -167,
    y: -299,
    from: [-17, -299],
    textW: 215,
  },
  {
    icon: LuTrendingUp,
    title: "Insightful Analytics",
    text: "Data driven insights to optimize your growth.",
    side: "right",
    x: 337,
    y: -155,
    from: [458, -155],
    textW: 215,
  },
  {
    icon: LuBookOpen,
    title: "Learning Hub",
    text: "Curated resources for your success.",
    side: "right",
    x: 337,
    y: 135,
    from: [458, 135],
    textW: 240,
  },
  {
    icon: LuAward,
    title: "Award-Winning Solutions",
    text: "Innovative software recognized by experts.",
    side: "right",
    x: -167,
    y: 281,
    from: [-2, 281],
    textW: 260,
  },
  {
    icon: LuBriefcase,
    title: "Scalable Architecture",
    text: "Flexible systems built for the future.",
    side: "left",
    x: 336,
    y: 135,
    from: [-458, 135],
    textW: 240,
  },
  {
    icon: LuUsers,
    title: "Vibrant Community",
    text: "Join a network of passionate developers.",
    side: "left",
    x: 336,
    y: -155,
    from: [-458, -155],
    textW: 240,
  },
];

const Hexagon = () => {
  return (
    <div className="relative flex h-[150px] w-[150px] items-center justify-center">
      <div className="absolute inset-0 animate-[orbit_16s_linear_infinite]">
        <svg viewBox="0 0 150 150" className="h-full w-full">
          <polygon
            points="75,5 135.6,40 135.6,110 75,145 14.4,110 14.4,40"
            stroke="#f5b942"
            strokeWidth="1.5"
            className="fill-amber-400/5 transition-all duration-700 group-hover:fill-amber-400/20"
          />
        </svg>
      </div>
      <div className="absolute inset-[22px] animate-[orbit_10s_linear_infinite_reverse]">
        <svg viewBox="0 0 106 106" className="h-full w-full">
          <polygon
            points="53,2 97.2,27.5 97.2,78.5 53,104 8.8,78.5 8.8,27.5"
            stroke="#fcd9a0"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            className="fill-amber-200/5 transition-all duration-700 group-hover:fill-amber-300/25"
          />
        </svg>
      </div>
      <div className="h-[33px] w-[33px] animate-[glowpulse_3s_ease-in-out_infinite] rounded-[5px] bg-gradient-to-br from-[#ffd27a] to-[#f59e0b] shadow-[0_0_34px_rgba(245,158,11,0.75)]" />
    </div>
  );
};

const FeatureHub = () => {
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
      { threshold: window.innerWidth < 1280 ? 0.1 : 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-[#050519] xl:h-[1169px] bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:53px_53px]"
    >
      <div className="mx-auto w-fit px-5 pt-16 text-center xl:absolute xl:left-1/2 xl:top-[96px] xl:mx-0 xl:-translate-x-1/2 xl:px-0 xl:pt-0">
        <p
          className={`text-[24px] font-semibold leading-tight text-white/90 transition-all delay-500 duration-700 sm:text-[28px] xl:text-[32px] ${
            seen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          Why Choose
        </p>
        <h2
          className={`mt-1 text-[34px] font-bold leading-tight text-white transition-all delay-500 duration-700 sm:text-[42px] xl:text-[48px] ${
            seen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          Code's Thinker.
        </h2>
        <span
          className={`mx-auto mt-1 block h-1 w-full origin-center rounded-full bg-gradient-to-r from-amber-700 via-amber-500 to-amber-700 transition-transform duration-700 ${
            seen ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </div>

      <div className="absolute left-0 top-[634px] hidden h-0 w-full xl:block">
        <div className="group absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full">
          <div className="absolute -inset-[10px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.2)_0%,transparent_65%)]" />
          <div className="absolute -inset-[10px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.42)_0%,rgba(245,158,11,0.12)_45%,transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="absolute inset-0 rounded-full border border-white/[0.07]" />
          <div className="absolute inset-[50px] rounded-full border border-white/[0.06]" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-out group-hover:scale-[1.22]">
            <Hexagon />
          </div>
        </div>

        {items.map((item, i) => {
          const Icon = item.icon;
          const left = item.side === "left";

          return (
            <div
              key={item.title}
              style={
                left
                  ? { right: `calc(50% + ${item.x}px)`, top: item.y }
                  : { left: `calc(50% + ${item.x}px)`, top: item.y }
              }
              className="absolute -translate-y-1/2"
            >
              <div
                style={{
                  transform: seen
                    ? "translate(0px, 0px) scale(1)"
                    : `translate(${-item.from[0]}px, ${-item.from[1]}px) scale(0.3)`,
                  opacity: seen ? 1 : 0,
                  transitionDelay: `${700 + i * 90}ms`,
                }}
                className={`group flex cursor-pointer items-center gap-[19px] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  left ? "flex-row-reverse text-right" : ""
                }`}
              >
                <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:border-amber-500/60 group-hover:bg-amber-500/10">
                  <Icon
                    size={28}
                    strokeWidth={1.5}
                    className="text-white/85 transition-colors duration-300 group-hover:text-amber-500"
                  />
                </div>
                <div style={{ maxWidth: item.textW }}>
                  <h3 className="text-[20px] font-bold leading-tight text-white">{item.title}</h3>
                  <p className="mt-1 text-[13px] leading-[1.5] text-gray-400">{item.text}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-x-0 top-[1050px] hidden justify-center xl:flex">
        <Link
          to="/about"
          style={{ transitionDelay: seen ? "1500ms" : "0ms" }}
          className={`flex h-[48px] w-[169px] items-center justify-center rounded-[14px] bg-white text-[18px] font-semibold text-[#0a0a23] transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(255,255,255,0.18)] ${
            seen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          More About Us
        </Link>
      </div>

      <div className="flex flex-col items-center px-5 pb-16 pt-10 sm:px-8 xl:hidden">
        <div className="group relative flex h-[260px] w-[260px] cursor-pointer items-center justify-center rounded-full">
          <div className="absolute -inset-[10px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.2)_0%,transparent_65%)]" />
          <div className="absolute -inset-[10px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.42)_0%,rgba(245,158,11,0.12)_45%,transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="absolute inset-0 rounded-full border border-white/[0.07]" />
          <div className="absolute inset-[34px] rounded-full border border-white/[0.06]" />
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.15]">
            <Hexagon />
          </div>
        </div>

        <div className="mt-10 grid w-full max-w-[680px] grid-cols-1 gap-4 sm:grid-cols-2">
          {items.map((item, i) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                style={{ transitionDelay: seen ? `${300 + i * 90}ms` : "0ms" }}
                className={`group flex cursor-pointer items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-700 hover:border-amber-500/40 hover:bg-amber-500/[0.06] ${
                  seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
              >
                <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:border-amber-500/60 group-hover:bg-amber-500/10">
                  <Icon
                    size={26}
                    strokeWidth={1.5}
                    className="text-white/85 transition-colors duration-300 group-hover:text-amber-500"
                  />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold leading-tight text-white">{item.title}</h3>
                  <p className="mt-1 text-[14px] leading-[1.5] text-gray-400">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <Link
          to="/about"
          className="mt-10 flex h-[48px] w-[169px] items-center justify-center rounded-[14px] bg-white text-[18px] font-semibold text-[#0a0a23] transition-all duration-300 hover:-translate-y-1"
        >
          More About Us
        </Link>
      </div>
    </section>
  );
};

export default FeatureHub;