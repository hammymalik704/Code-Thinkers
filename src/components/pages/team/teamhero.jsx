import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";
import { LuSparkles, LuUsers, LuGlobe, LuRocket } from "react-icons/lu";

const stats = [
  { icon: LuUsers, value: "50+", label: "TEAM MEMBERS" },
  { icon: LuGlobe, value: "8+ Nations", label: "GLOBAL REACH" },
  { icon: LuRocket, value: "99%", label: "SUCCESS RATE" },
];

const TeamHero = () => {
  return (
    <section className="relative flex min-h-[640px] w-full items-center overflow-hidden bg-[#04041a] pb-16 pt-[100px] lg:min-h-[830px] lg:pb-0 lg:pt-[83px]">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/team-hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-[#03031a]/70 via-[#03031a]/20 to-transparent" />

      <div className="relative z-10 flex w-full flex-col items-start gap-12 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-[27px]">
        <div className="w-full lg:min-w-0 lg:max-w-[945px] lg:flex-1">
          <div className="flex items-center">
            <span className="hidden h-px w-[53px] sm:block bg-gradient-to-r from-transparent to-amber-500/70" />
            <LuSparkles size={18} className="ml-[18px] text-amber-500" />
            <span className="ml-[9px] mr-[18px] text-[13px] font-bold tracking-[0.3em] text-white">
              MEET OUR TEAM
            </span>
            <span className="hidden h-px w-[53px] sm:block bg-gradient-to-l from-transparent to-amber-500/70" />
          </div>

          <h1 className="mt-[16px] text-[36px] font-bold leading-[44px] tracking-tight text-white sm:text-[46px] sm:leading-[54px] lg:text-[58px] lg:leading-[67px]">
            Architecting the
            <br />
            <span className="text-amber-500">Digital Future</span>
          </h1>

          <p className="mt-5 max-w-[660px] text-[16px] leading-[28px] text-white/90 sm:text-[19px] sm:leading-[32px] lg:mt-[28px] lg:text-[22px] lg:leading-[36px]">
            We bridge the gap between complex strategy and human centric execution. Join a global
            network of innovators dedicated to your growth.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:mt-[52px] lg:gap-[27px]">
            {stats.map((s) => {
              const Icon = s.icon;

              return (
                <div
                  key={s.label}
                  className="group flex h-[90px] w-full cursor-pointer items-center gap-[19px] sm:w-[297px] rounded-[20px] border border-white/10 bg-white/[0.03] px-[19px] transition-all duration-300 hover:-translate-y-[5px] hover:border-amber-500/40 hover:bg-amber-500/[0.06]"
                >
                  <div className="flex h-[53px] w-[53px] shrink-0 items-center justify-center rounded-[14px] border border-white/10 bg-white/[0.05] transition-all duration-300 group-hover:border-amber-500/40 group-hover:bg-amber-500/10">
                    <Icon size={24} strokeWidth={1.6} className="text-amber-500" />
                  </div>
                  <div>
                    <p className="text-[28px] font-bold leading-none text-white">{s.value}</p>
                    <p className="mt-[8px] text-[14px] font-medium tracking-[0.15em] text-gray-400">
                      {s.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <Link
            to="/apply/job"
            className="mt-9 inline-flex h-[43px] lg:mt-[55px] items-center gap-[10px] rounded-[14px] border border-transparent bg-amber-500 pl-[23px] pr-[26px] text-[18px] font-bold text-[#0a0a23] transition-all duration-300 hover:scale-[1.03] hover:border-white/15 hover:bg-[#050520] hover:text-white"
          >
            Start Collaborating
            <FiChevronRight size={20} />
          </Link>
        </div>

        <div className="relative w-full max-w-[497px] shrink-0 animate-[float_6s_ease-in-out_infinite] lg:-top-[34px] lg:w-[420px] min-[90rem]:w-[497px]">
          <div className="absolute -right-[60px] -top-[50px] h-[260px] w-[260px] rounded-full bg-amber-500/25 blur-[70px]" />

          <div className="group relative rounded-[38px] border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-[15px] shadow-[0_30px_80px_rgba(0,0,0,0.5)] backdrop-blur-sm">
            <div className="relative h-[280px] w-full sm:h-[391px]">
              <div className="h-full w-full overflow-hidden rounded-[26px]">
                <img
                  src="/images/abouthero.avif"
                  alt="Our team at work"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>

              <div className="absolute -left-[5px] top-[23px] flex items-center gap-[14px] rounded-[18px] border border-white/10 bg-[#0b0b2d]/95 py-[18px] pl-[18px] pr-[24px] shadow-xl">
                <div className="flex h-[44px] w-[44px] items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
                  <LuSparkles size={22} strokeWidth={1.6} className="text-amber-500" />
                </div>
                <div>
                  <p className="text-[16px] font-bold uppercase tracking-wide text-white">
                    Innovation Hub
                  </p>
                  <p className="mt-0.5 text-[13px] font-semibold uppercase text-amber-500">
                    2024 Design Winner
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamHero;