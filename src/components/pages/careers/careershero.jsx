import { useState } from "react";
import { FiBriefcase, FiMapPin, FiSearch, FiArrowRight, FiClock } from "react-icons/fi";
import { LuSparkles } from "react-icons/lu";

const stats = [
  { value: "5+", label: "Open Roles" },
  { value: "100%", label: "Remote Friendly" },
  { value: "14d", label: "Avg. Feedback" },
];

const CareersHero = () => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: pass `query` to your open roles section filter
    const el = document.getElementById("open-roles");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#fffdf8] to-[#f7f8fc]">
      {/* floating animation */}
      <style>{`
        @keyframes careersfloat {
          0%, 100% { transform: translateY(0) rotate(var(--r, 0deg)); }
          50% { transform: translateY(-16px) rotate(var(--r, 0deg)); }
        }
      `}</style>

      {/* soft glow */}
      <div className="pointer-events-none absolute right-[-120px] top-[10%] h-[520px] w-[520px] rounded-full bg-amber-100/50 blur-3xl" />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1800px] grid-cols-1 items-center gap-[40px] px-5 pb-[60px] pt-[120px] sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:px-[100px]">
        {/* Left */}
        <div>
          <span className="inline-flex animate-[storyfade_0.7s_ease-out_both] items-center gap-[10px] rounded-full border border-amber-100 bg-amber-50/70 px-[18px] py-[10px] text-[15px] font-bold text-amber-500 shadow-sm">
            <span className="h-[10px] w-[10px] rounded-full bg-emerald-500" />
            We're Hiring!
          </span>

          <h1
            style={{ animationDelay: "100ms" }}
            className="mt-[34px] animate-[storyfade_0.7s_ease-out_both] text-[42px] font-bold leading-[1.1] tracking-tight text-[#0a0a23] sm:text-[58px] lg:text-[64px] xl:text-[78px]"
          >
            Shape the Future of Technology with{" "}
            <span className="text-amber-500">Code's Thinker</span>
          </h1>

          <p
            style={{ animationDelay: "200ms" }}
            className="mt-[30px] max-w-[760px] animate-[storyfade_0.7s_ease-out_both] text-[17px] leading-[30px] text-slate-600 sm:text-[19px] sm:leading-[34px] xl:text-[22px] xl:leading-[40px]"
          >
            Join a team of creators, designers, and systems architects building
            premium digital software. We empower businesses globally with
            next-generation engineering.
          </p>

          <form
            onSubmit={handleSearch}
            style={{ animationDelay: "300ms" }}
            className="mt-[40px] flex max-w-[720px] animate-[storyfade_0.7s_ease-out_both] items-center gap-[10px] rounded-[22px] border border-[#0a0a23]/80 bg-white p-[8px] pl-[20px] shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
          >
            <FiSearch className="h-[22px] w-[22px] shrink-0 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search position title, location, department..."
              className="h-[48px] min-w-0 flex-1 bg-transparent text-[15px] text-[#0a0a23] outline-none placeholder:text-slate-400 sm:text-[17px]"
            />
            <button
              type="submit"
              className="inline-flex h-[48px] shrink-0 items-center gap-[10px] rounded-2xl bg-amber-500 px-[18px] text-[15px] font-bold text-white transition-all duration-300 hover:bg-amber-400 sm:h-[54px] sm:px-[26px] sm:text-[17px]"
            >
              View Roles
              <FiArrowRight className="h-[18px] w-[18px]" />
            </button>
          </form>

          <div
            style={{ animationDelay: "400ms" }}
            className="mt-[44px] flex animate-[storyfade_0.7s_ease-out_both] flex-wrap items-center gap-x-[28px] gap-y-[18px]"
          >
            {stats.map(({ value, label }, i) => (
              <div key={label} className="flex items-center gap-[28px]">
                <div className="flex items-center gap-[14px]">
                  <span className="flex h-[54px] min-w-[54px] items-center justify-center rounded-xl border border-[#0a0a23]/80 bg-white px-[8px] text-[17px] font-bold text-[#0a0a23]">
                    {value}
                  </span>
                  <span className="text-[16px] font-semibold text-slate-500 sm:text-[18px]">
                    {label}
                  </span>
                </div>
                {i < stats.length - 1 && (
                  <span className="hidden h-[24px] w-px bg-gray-200 sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: floating cards (desktop) */}
        <div className="relative hidden h-[640px] lg:block">
          <div className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gray-200/70" />

          {/* Software Engineer */}
          <div
            style={{ "--r": "-3deg" }}
            className="absolute left-[-4%] top-[6%] flex w-[300px] animate-[careersfloat_6s_ease-in-out_infinite] items-center gap-[16px] rounded-[22px] border border-gray-200 bg-white p-[16px] shadow-[0_20px_50px_rgba(15,23,42,0.1)]"
          >
            <span className="flex h-[60px] w-[60px] items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
              <FiBriefcase className="h-[26px] w-[26px]" />
            </span>
            <div>
              <p className="text-[18px] font-bold text-[#0a0a23]">Software Engineer</p>
              <p className="mt-[4px] flex items-center gap-[6px] text-[14px] font-semibold text-slate-500">
                <FiMapPin className="h-[14px] w-[14px]" />
                Remote
              </p>
            </div>
          </div>

          {/* Why Code's Thinker */}
          <div
            style={{ "--r": "0deg", animationDelay: "-2s" }}
            className="absolute right-[4%] top-[30%] w-[440px] max-w-full animate-[careersfloat_8s_ease-in-out_infinite] rounded-[32px] border border-gray-200 bg-white p-[30px] shadow-[0_30px_70px_rgba(15,23,42,0.12)]"
          >
            <div className="flex items-center gap-[16px]">
              <span className="flex h-[56px] w-[56px] items-center justify-center rounded-2xl bg-amber-50 text-[22px] font-bold text-amber-500">
                C
              </span>
              <div>
                <p className="text-[20px] font-bold text-[#0a0a23]">Why Code's Thinker?</p>
                <p className="mt-[4px] text-[13px] font-bold tracking-[0.08em] text-amber-500">
                  JOIN US
                </p>
              </div>
            </div>

            <p className="mt-[26px] text-[16px] leading-[30px] text-slate-500">
              We build high performance distributed teams. Join us to build,
              scale, and push software boundaries.
            </p>

            <div className="mt-[28px] h-[8px] w-full overflow-hidden rounded-full bg-gray-100">
              <div className="h-full w-[80%] rounded-full bg-amber-500" />
            </div>
            <div className="mt-[10px] flex items-center justify-between text-[13px] font-semibold text-slate-400">
              <span>Active Team Growth</span>
              <span className="text-[#0a0a23]">80%</span>
            </div>
          </div>

          {/* UI/UX Designer */}
          <div
            style={{ "--r": "-6deg", animationDelay: "-4s" }}
            className="absolute bottom-[4%] right-[-4%] flex w-[290px] animate-[careersfloat_7s_ease-in-out_infinite] items-center gap-[16px] rounded-[22px] border border-gray-200 bg-white p-[16px] shadow-[0_20px_50px_rgba(15,23,42,0.1)]"
          >
            <span className="flex h-[60px] w-[60px] items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
              <LuSparkles className="h-[26px] w-[26px]" />
            </span>
            <div>
              <p className="text-[18px] font-bold text-[#0a0a23]">UI/UX Designer</p>
              <p className="mt-[4px] flex items-center gap-[6px] text-[14px] font-semibold text-slate-500">
                <FiClock className="h-[14px] w-[14px]" />
                Full-Time
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersHero;