import { useEffect, useRef, useState } from "react";
import { LuSparkles, LuChevronRight } from "react-icons/lu";

const AUTOPLAY_MS = 5000;

const slides = [
  {
    tag: "STRATEGIC TECH PARTNERSHIP",
    title: "Empower Global Enterprises",
    text: "We help forward-thinking businesses innovate faster by delivering tailored software solutions, high-converting platforms, and scalable digital products.",
    image: "/images/story1.avif",
  },
  {
    tag: "HIGH PERFORMANCE ENGINEERING",
    title: "Architect Scalable Systems",
    text: "Our engineering focus centers on clean code architecture, robust cloud infrastructure, microservices, and modern web frameworks like Next.js & Node.",
    image: "/images/story2.avif",
  },
  {
    tag: "END TO END PRODUCT DELIVERY",
    title: "Accelerate Digital Transformation",
    text: "From rapid MVP development to enterprise-level software migration, we guide businesses through every stage of their technology evolution.",
    image: "/images/story3.avif",
  },
];

const Mission = () => {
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
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const paused = hovered || !inView;
  const s = slides[index];

  return (
    <section ref={ref} className="w-full bg-white pb-[100px]">
      <div
        className={`mx-auto flex w-full max-w-[1352px] flex-col items-center px-5 text-center transition-all duration-700 sm:px-8 ${
          seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="flex items-center">
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
          <LuSparkles size={18} className="ml-[18px] text-amber-500" />
          <span className="ml-[8px] mr-[18px] text-[13px] font-bold tracking-[0.3em] text-[#0a0a23]">
            OUR CORE MISSION
          </span>
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
        </div>

        <h2 className="mt-[20px] text-[32px] font-bold leading-[1.15] text-[#0a0a23] sm:text-[44px] lg:text-[56px]">
          What We <span className="text-amber-500">Drive</span> For
        </h2>

        <p className="mt-[22px] max-w-[640px] text-[16px] leading-[28px] text-slate-500 sm:text-[22px] sm:leading-[33px]">
          Empowering global brands and startups with engineering precision, scalable tech, and
          measurable outcome.
        </p>
      </div>

      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`mx-auto mt-10 flex w-full max-w-[1352px] flex-col items-center gap-8 px-5 transition-all delay-200 duration-700 sm:px-8 lg:mt-[72px] lg:flex-row lg:gap-[56px] ${
          seen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <div className="group relative h-[320px] w-full overflow-hidden rounded-[30px] sm:h-[420px] lg:h-[492px] lg:min-w-0 lg:max-w-[615px] lg:flex-1 shadow-[0_30px_60px_rgba(5,5,26,0.15)]">
          {slides.map((x, i) => (
            <img
              key={x.title}
              src={x.image}
              alt={x.title}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-out group-hover:scale-110 ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

          <div className="absolute inset-x-0 bottom-[28px] flex items-center justify-center gap-[9px]">
            {slides.map((x, i) => (
              <button
                key={x.title}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-[10px] rounded-full transition-all duration-500 ${
                  i === index ? "w-[36px] bg-amber-500" : "w-[10px] bg-white/70 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="w-full lg:min-w-0 lg:flex-1">
          <div key={index} className="h-[300px] min-[90rem]:h-[214px] animate-[storyfade_0.6s_ease-out_both]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-amber-200 bg-amber-50 px-[14px] py-[4px] text-[11px] font-bold tracking-[0.15em] text-amber-600 sm:text-[14px] sm:tracking-[0.25em]">
                {s.tag}
              </span>
              <span className="text-[16px] font-semibold tracking-[0.1em] text-gray-400">
                {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mt-[14px] text-[28px] font-bold leading-[1.1] text-[#0a0a23] sm:text-[36px] lg:text-[44px] lg:leading-[1.05]">
              {s.title}
            </h3>
            <p className="mt-4 text-[16px] leading-[26px] text-slate-500 sm:text-[20px] sm:leading-[33px] lg:mt-[24px]">{s.text}</p>
          </div>

          <div className="mt-[27px] h-[4px] w-full overflow-hidden rounded-full bg-gray-100">
            <div
              key={index}
              onAnimationEnd={next}
              style={{
                animationDuration: `${AUTOPLAY_MS}ms`,
                animationPlayState: paused ? "paused" : "running",
              }}
              className="h-full w-full origin-left animate-[storybar_5s_linear_forwards] rounded-full bg-amber-500"
            />
          </div>

          <div className="mt-[36px] flex flex-col gap-[14px]">
            {slides.map((x, i) => {
              const active = i === index;

              return (
                <button
                  key={x.title}
                  onClick={() => setIndex(i)}
                  className={`group/item flex min-h-[56px] w-full items-center justify-between gap-3 rounded-[20px] border px-4 py-2 text-left transition-all duration-300 sm:min-h-[63px] sm:px-[19px] sm:pr-[29px] ${
                    active
                      ? "translate-x-[4px] border-[#05051a] bg-[#05051a] shadow-[0_14px_30px_rgba(5,5,26,0.25)]"
                      : "border-gray-200 bg-[#f8f9fb] hover:border-amber-300 hover:bg-white hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)]"
                  }`}
                >
                  <span className="flex items-center gap-[16px]">
                    <span
                      className={`flex h-[27px] w-[27px] items-center justify-center rounded-full text-[13px] font-bold transition-colors duration-300 ${
                        active ? "bg-amber-500 text-[#05051a]" : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-[16px] font-semibold sm:text-[20px] ${
                        active ? "text-white" : "text-[#0a0a23]"
                      }`}
                    >
                      {x.title}
                    </span>
                  </span>
                  <LuChevronRight
                    size={20}
                    className={`transition-transform duration-300 group-hover/item:translate-x-1 ${
                      active ? "text-amber-500" : "text-gray-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;