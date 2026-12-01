import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import {
  LuSparkles,
  LuAward,
  LuLayers,
  LuGlobe,
  LuCpu,
  LuCode,
  LuShieldCheck,
} from "react-icons/lu";

const reasons = [
  {
    icon: LuAward,
    title: "Proven Since 2005",
    text: "Two decades of shipping production software — processes refined by hundreds of real world client engagements.",
    image: "/images/story1.avif",
  },
  {
    icon: LuLayers,
    title: "500+ Projects Delivered",
    text: "From MVPs to enterprise platforms — web, mobile, AI, and cloud systems built for performance and growth.",
    image: "/images/story2.avif",
  },
  {
    icon: LuGlobe,
    title: "45K+ Satisfied Clients",
    text: "Businesses trust us for clear communication, on time delivery, and products that keep performing after launch.",
    image: "/images/story3.avif",
  },
  {
    icon: LuCpu,
    title: "Dedicated Engineering Teams",
    text: "Full stack engineers and technical leads aligned to your roadmap — not freelancers who disappear mid sprint.",
    image: "/images/story4.avif",
  },
  {
    icon: LuCode,
    title: "Modern Tech Architecture",
    text: "Scalable MERN, Next.js, cloud, and mobile stacks engineered for uptime, speed, and maintainability.",
    image: "/images/story7.avif",
  },
  {
    icon: LuShieldCheck,
    title: "End to End Delivery Support",
    text: "Discovery, design, build, launch, and ongoing support — one partner from idea to scale.",
    image: "/images/story6.avif",
  },
];

const WhyChoose = () => {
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
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="w-full bg-white pb-[80px] pt-[40px]">
      <div
        className={`mx-auto flex w-full max-w-[1352px] flex-col items-center px-5 text-center transition-all duration-700 sm:px-8 ${
          seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="flex items-center">
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
          <LuSparkles size={18} className="ml-[18px] text-amber-500" />
          <span className="ml-[8px] mr-[18px] text-[13px] font-bold tracking-[0.3em] text-[#0a0a23]">
            WHY PARTNER WITH US
          </span>
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
        </div>

        <h2 className="mt-[20px] text-[32px] font-bold leading-[1.15] text-[#0a0a23] sm:text-[44px] lg:text-[56px]">
          Why clients choose Codes Thinker
        </h2>

        <p className="mt-[22px] max-w-[760px] text-[16px] leading-[28px] text-slate-500 sm:text-[22px] sm:leading-[33px]">
          Experience, delivery volume, and lasting client relationships — the
          proof behind every partnership we start.
        </p>
      </div>

      <div className="mx-auto mt-10 grid w-full max-w-[1352px] grid-cols-1 gap-6 px-5 sm:px-8 md:grid-cols-2 lg:mt-[66px] lg:grid-cols-3 lg:gap-[36px]">
        {reasons.map((r, i) => {
          const Icon = r.icon;

          return (
            <div
              key={r.title}
              style={{
                transitionDelay: seen ? `${200 + (i % 3) * 120}ms` : "0ms",
              }}
              className={`group relative h-[520px] cursor-pointer overflow-hidden rounded-[30px] xl:h-[478px] bg-[#05051a] shadow-[0_30px_60px_rgba(5,5,26,0.2)] transition-all duration-700 ${
                seen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-[290px] overflow-hidden">
                <img
                  src={r.image}
                  alt={r.title}
                  className="h-full w-full scale-100 object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.15]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#05051a]/30 via-[#05051a]/45 to-[#05051a]" />
              </div>

              <div className="absolute right-[17px] top-[18px] flex h-[47px] w-[47px] items-center justify-center rounded-full bg-white shadow-lg">
                <Icon size={22} strokeWidth={1.8} className="text-[#0a0a23]" />
              </div>

              <div className="absolute inset-x-5 top-[262px] sm:inset-x-[28px]">
                <span className="flex h-[26px] w-fit items-center rounded-full border border-white/10 bg-white/10 px-[11px] text-[13px] font-bold tracking-[0.2em] text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-[16px] text-[24px] font-bold leading-tight text-white">
                  {r.title}
                </h3>
                <p className="mt-[16px] text-[16px] leading-[26px] text-gray-400">
                  {r.text}
                </p>
              </div>

              <span className="absolute inset-x-5 bottom-[30px] h-[3px] sm:inset-x-[28px] origin-left scale-x-0 rounded-full bg-white transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </div>
          );
        })}
      </div>

      <div
        className={`mt-[55px] flex flex-col items-center transition-all delay-300 duration-700 ${
          seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <Link
          to="/contact"
          className="group flex h-[58px] w-[237px] items-center justify-center gap-[12px] rounded-[16px] bg-[#05051a] text-[19px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(5,5,26,0.3)]"
        >
          Talk to Our Team
          <FiArrowRight
            size={22}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        <p className="mt-[16px] text-[15px] text-slate-500">
          Free consultation · Clear roadmap · No obligation
        </p>
      </div>
    </section>
  );
};

export default WhyChoose;
