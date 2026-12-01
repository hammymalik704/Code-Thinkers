import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { LuSparkles } from "react-icons/lu";

const pills = [
  { dot: true, text: "Est. 2005" },
  { text: "500+ Projects Delivered" },
  { text: "45K+ Satisfied Clients" },
  { label: "Regional Office:", bold: "Manchester, UK" },
];

const AboutHero = () => {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#07071f] px-5 pb-[60px] pt-[100px] lg:pt-[90px]">
      <img
        src="/images/abouthero.avif"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#07071f]/70 via-[#07071f]/75 to-[#07071f]" />

      <div className="relative mx-auto flex w-full max-w-[1100px] flex-col items-center text-center">
        <div className="flex items-center">
          <span className="hidden h-px w-[47px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
          <LuSparkles size={18} className="ml-[18px] text-amber-500" />
          <span className="ml-[8px] mr-[18px] text-[11px] font-bold tracking-[0.18em] text-white sm:text-[13px] sm:tracking-[0.3em]">
            SINCE 2005 · TRUSTED SOFTWARE PARTNER
          </span>
          <span className="hidden h-px w-[47px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
        </div>

        <h1 className="mt-[28px] text-[34px] font-bold leading-[1.12] text-white sm:text-[46px] lg:text-[60px]">
          20+ Years Building Software
          <br />
          Clients{" "}
          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Can Rely On
          </span>
        </h1>

        <p className="mt-7 max-w-[1000px] text-[16px] leading-[28px] text-white/85 sm:text-[19px] sm:leading-[32px] lg:mt-[38px] lg:text-[22px] lg:leading-[36px]">
          Founded in 2005, Codes Thinker has delivered{" "}
          <span className="font-bold text-white">500+ projects</span> and earned the trust of{" "}
          <span className="font-bold text-white">45,000+ satisfied clients</span> worldwide from
          startups to enterprises needing scalable web, mobile, and AI solutions.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:mt-[38px] lg:gap-[18px]">
          {pills.map((p, i) => (
            <div
              key={i}
              className="flex min-h-[41px] items-center gap-[10px] rounded-full border border-white/15 bg-white/[0.06] px-[14px] text-[14px] text-white backdrop-blur-sm sm:px-[18px] sm:text-[16px]"
            >
              {p.dot && <span className="h-2 w-2 rounded-full bg-white" />}
              {p.label ? (
                <span>
                  {p.label} <span className="font-bold">{p.bold}</span>
                </span>
              ) : (
                <span>{p.text}</span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:mt-[38px] lg:gap-[22px]">
          <Link
            to="/projects"
            className="group flex h-[52px] items-center gap-[14px] rounded-[12px] bg-amber-500 px-[27px] text-[18px] font-bold text-[#0a0a23] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-[0_12px_30px_rgba(245,158,11,0.35)]"
          >
            View Our Projects
            <FiArrowRight
              size={22}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <Link
            to="/contact"
            className="flex h-[52px] items-center rounded-[12px] border-2 border-white/20 bg-white/[0.04] px-[28px] text-[18px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-white/10"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;