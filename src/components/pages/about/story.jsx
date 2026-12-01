import { useEffect, useRef, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { LuSparkles, LuCircleCheck } from "react-icons/lu";

const AUTOPLAY_MS = 5000;

const milestones = [
  {
    year: "2005",
    title: "Where Codes Thinker Began",
    text: "We started with one goal: build reliable software that businesses can depend on. Quality engineering and honest partnerships became the foundation of everything we do.",
    badge: "FOUNDATION",
    image: "/images/story1.avif",
  },
  {
    year: "2012",
    title: "From Builds to Full Product Delivery",
    text: "We expanded into complete product cycles covering web platforms, custom software, and digital transformation for growing companies across multiple industries.",
    badge: "FULL CYCLE DELIVERY",
    image: "/images/story2.avif",
  },
  {
    year: "2018",
    title: "Serving Clients Across Continents",
    text: "Our work reached teams in the UK, Europe, Middle East, and North America. Consistent delivery and clear communication turned first projects into long term partnerships.",
    badge: "GLOBAL CLIENT REACH",
    image: "/images/story3.avif",
  },
  {
    year: "2024",
    title: "Manchester UK Regional Office",
    text: "We opened our Manchester office to stay closer to European clients, while our Bahawalpur delivery center continues to power scalable engineering execution.",
    badge: "UK OFFICE LAUNCHED",
    image: "/images/story4.avif",
  },
  {
    year: "2026",
    title: "500+ Projects and Still Growing",
    text: "With 20+ years of experience, 500+ delivered projects, 45K+ satisfied clients, and a 4.9/5 rating, we help the next generation of products launch and scale with confidence.",
    badge: "500+ PROJECTS DELIVERED",
    image: "/images/story5.avif",
  },
];

const quickStats = [
  { value: "2005", label: "FOUNDED" },
  { value: "500+", label: "PROJECTS" },
  { value: "45K+", label: "CLIENTS" },
  { value: "4.9/5", label: "RATING" },
];

const Story = () => {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const next = () => setIndex((i) => (i + 1) % milestones.length);
  const paused = hovered || !inView;
  const m = milestones[index];

  return (
    <section
      ref={ref}
      className="w-full bg-gradient-to-b from-white to-[#f8f9fc] pb-[56px] pt-[72px] lg:pb-[70px] lg:pt-[100px]"
    >
      <div
        className={`mx-auto flex w-full max-w-[1494px] flex-col items-center px-5 text-center transition-all duration-700 sm:px-8 ${
          seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="flex items-center">
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
          <LuSparkles size={18} className="ml-[18px] text-amber-500" />
          <span className="ml-[8px] mr-[18px] text-[13px] font-bold tracking-[0.3em] text-[#0a0a23]">
            OUR JOURNEY
          </span>
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
        </div>

        <h2 className="mt-[14px] text-[30px] font-bold leading-[1.15] text-[#0a0a23] sm:text-[38px] lg:text-[44px]">
          The Codes Thinker Story
        </h2>

        <p className="mt-[18px] max-w-[720px] text-[16px] leading-[28px] text-gray-500 sm:text-[17px] sm:leading-[30px]">
          Since 2005 we have grown from a focused engineering team into a trusted global partner.
          Today that journey includes 500+ projects, 45K+ satisfied clients, and partnerships built
          on delivery and trust.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-[14px] lg:mt-[56px]">
          {milestones.map((x, i) => (
            <button
              key={x.year}
              onClick={() => setIndex(i)}
              className={`h-[40px] rounded-[14px] px-[12px] text-[15px] font-semibold transition-all duration-300 sm:h-[44px] sm:px-[22px] sm:text-[16px] ${
                i === index
                  ? "scale-105 bg-[#05051a] text-white shadow-lg"
                  : "border border-gray-100 bg-white text-slate-500 shadow-[0_4px_14px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 hover:text-[#0a0a23]"
              }`}
            >
              {x.year}
            </button>
          ))}
        </div>
      </div>

      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`mx-auto mt-8 flex w-full max-w-[1494px] flex-col gap-6 px-5 transition-all delay-200 duration-700 sm:px-8 lg:mt-[44px] lg:min-h-[488px] lg:flex-row lg:gap-[40px] ${
          seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="relative h-[280px] w-full overflow-hidden rounded-[28px] sm:h-[400px] lg:h-auto lg:min-w-0 lg:flex-[815] shadow-[0_30px_60px_rgba(0,0,0,0.12)]">
          <img
            key={m.year}
            src={m.image}
            alt={m.title}
            className="absolute inset-0 h-full w-full animate-[storyfade_0.6s_ease-out_both] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05051a]/80 via-[#05051a]/10 to-transparent" />

          <div className="absolute bottom-5 left-5 sm:bottom-[36px] sm:left-[36px]">
            <div className="flex w-fit items-center gap-[8px] rounded-full border border-white/25 bg-white/15 px-[14px] py-[7px] backdrop-blur-md">
              <LuCircleCheck size={16} className="text-white" />
              <span className="text-[13px] font-bold tracking-[0.15em] text-white">{m.badge}</span>
            </div>
            <p className="mt-[12px] text-[17px] text-white/90">
              Milestone {index + 1} of {milestones.length}
            </p>
          </div>
        </div>

        <div className="flex flex-col rounded-[28px] bg-[#04041a] p-6 sm:p-[44px] lg:min-w-0 lg:flex-[575] shadow-[0_30px_60px_rgba(0,0,0,0.18)]">
          <div key={m.year} className="animate-[storyfade_0.6s_ease-out_both]">
            <div className="flex items-start justify-between">
              <span className="text-[40px] font-bold leading-none text-white sm:text-[52px]">{m.year}</span>
              <span className="mt-[10px] text-[14px] font-semibold tracking-[0.2em] text-gray-500">
                {String(index + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mt-[22px] text-[24px] font-bold leading-[1.3] text-white sm:text-[30px]">{m.title}</h3>
            <p className="mt-[18px] text-[17px] leading-[29px] text-gray-400">{m.text}</p>
          </div>

          <div className="mt-auto pt-8 lg:pt-0">
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                key={index}
                onAnimationEnd={next}
                style={{
                  animationDuration: `${AUTOPLAY_MS}ms`,
                  animationPlayState: paused ? "paused" : "running",
                }}
                className="h-full w-full origin-left animate-[storybar_linear_forwards] rounded-full bg-white"
              />
            </div>

            <div className="mt-[22px] flex items-center justify-between">
              <button
                onClick={next}
                className="group flex items-center gap-[10px] text-[16px] font-bold text-white transition-colors duration-300 hover:text-amber-500"
              >
                Next milestone
                <FiArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <div className="flex items-center gap-[7px]">
                {milestones.map((x, i) => (
                  <button
                    key={x.year}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to ${x.year}`}
                    className={`h-[7px] rounded-full transition-all duration-500 ${
                      i === index ? "w-[32px] bg-white" : "w-[7px] bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 grid w-full max-w-[1494px] grid-cols-2 gap-3 px-5 sm:px-8 lg:mt-[56px] lg:grid-cols-4 lg:gap-[22px]">
        {quickStats.map((s, i) => (
          <div
            key={s.label}
            style={{ transitionDelay: seen ? `${400 + i * 90}ms` : "0ms" }}
            className={`flex h-[96px] flex-col items-center justify-center rounded-[18px] border border-gray-100 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] ${
              seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <span className="text-[26px] font-bold leading-none text-[#0a0a23]">{s.value}</span>
            <span className="mt-[8px] text-[11px] font-bold tracking-[0.2em] text-gray-500">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Story;