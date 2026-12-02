import { FiChevronRight } from "react-icons/fi";
import { LuUsers, LuGlobe, LuRocket } from "react-icons/lu";

const stats = [
  { icon: LuUsers, value: "50+", label: "TEAM MEMBERS" },
  { icon: LuGlobe, value: "8+ Nations", label: "GLOBAL REACH" },
  { icon: LuRocket, value: "99%", label: "SUCCESS RATE" },
];

const InternshipHero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#070b1a]">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/video.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-[#060a1c]/60" />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1800px] grid-cols-1 items-center gap-[40px] px-5 pb-[60px] pt-[120px] sm:px-8 lg:grid-cols-[1.45fr_1fr] lg:gap-[40px] lg:px-10">
        {/* Left */}
        <div>
          <h1 className="animate-[storyfade_0.7s_ease-out_both] text-[40px] font-bold leading-[1.15] tracking-tight text-white sm:text-[52px] lg:text-[56px] xl:text-[64px]">
            Design the Future
            <span className="block">
              <span className="text-amber-500">With</span> Our Team
            </span>
          </h1>

          <p
            style={{ animationDelay: "100ms" }}
            className="mt-[26px] max-w-[760px] animate-[storyfade_0.7s_ease-out_both] text-[16px] leading-[28px] text-white/90 sm:text-[18px] sm:leading-[32px] xl:text-[20px] xl:leading-[34px]"
          >
            We bridge the gap between complex strategy and human centric
            execution. Join a global network of innovators dedicated to your
            professional growth.
          </p>

          <div
            style={{ animationDelay: "200ms" }}
            className="mt-[44px] grid max-w-[900px] animate-[storyfade_0.7s_ease-out_both] grid-cols-3 gap-[12px] sm:gap-[24px]"
          >
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label}>
                <div className="flex h-[44px] w-[44px] items-center justify-center rounded-2xl bg-[#1b2131] text-white sm:h-[52px] sm:w-[52px]">
                  <Icon className="h-[20px] w-[20px] shrink-0 sm:h-[22px] sm:w-[22px]" />
                </div>
                <p className="mt-[14px] text-[20px] font-bold leading-none text-white sm:text-[26px]">
                  {value}
                </p>
                <p className="mt-[8px] text-[10px] font-semibold tracking-[0.08em] text-slate-300 sm:text-[13px]">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{ animationDelay: "300ms" }}
            className="mt-[36px] animate-[storyfade_0.7s_ease-out_both]"
          >
            <a
              href="#internship-form"
              className="inline-flex h-[48px] items-center justify-center gap-[12px] rounded-2xl bg-amber-500 px-[30px] text-[16px] font-bold text-[#0a0a23] shadow-[0_10px_28px_rgba(245,158,11,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-[0_16px_36px_rgba(245,158,11,0.45)] sm:h-[54px] sm:text-[18px]"
            >
              Start Collaborating
              <FiChevronRight className="h-[18px] w-[18px] shrink-0" />
            </a>
          </div>
        </div>

        {/* Right: framed photo */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[560px] animate-[storyfade_0.9s_ease-out_both] rounded-[28px] border border-white/10 bg-[#1b2030] p-[14px] shadow-[0_30px_70px_rgba(0,0,0,0.45)] sm:rounded-[34px] sm:p-[18px] lg:max-w-[none]">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] sm:rounded-[24px]">
              <img
                src="https://images.pexels.com/photos/16323454/pexels-photo-16323454.jpeg"
                alt="Interns collaborating on laptops in the office"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternshipHero;