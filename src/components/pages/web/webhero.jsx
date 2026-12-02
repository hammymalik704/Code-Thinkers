import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const AUTOPLAY_MS = 4000;

const images = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2070&auto=format&fit=crop",
];

const WebHero = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % images.length),
      AUTOPLAY_MS,
    );
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="relative flex min-h-svh w-full items-center overflow-hidden bg-[#070720]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(90,20,40,0.4),transparent_60%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1700px] grid-cols-1 items-center gap-[40px] px-5 pb-[60px] pt-[110px] sm:px-10 lg:grid-cols-2 lg:gap-[30px] lg:px-16 lg:py-[110px] xl:px-[120px]">
        <div>
          <h1 className="animate-[storyfade_0.7s_ease-out_both] text-[36px] font-bold leading-[42px] tracking-tight text-white sm:text-[48px] sm:leading-[56px] lg:text-[56px] lg:leading-[64px] xl:text-[64px] xl:leading-[72px]">
            Web <span className="text-amber-500">Development</span> That
            Converts
          </h1>

          <p
            style={{ animationDelay: "150ms" }}
            className="mt-[22px] max-w-[640px] animate-[storyfade_0.7s_ease-out_both] text-[16px] leading-[27px] text-white/90 sm:mt-[30px] sm:text-[18px] sm:leading-[32px] xl:text-[20px] xl:leading-[36px]"
          >
            We create stunning, high performance websites that engage your
            audience and drive measurable results. From responsive design to
            complex applications, we build digital experiences that matter.
          </p>

          <div
            style={{ animationDelay: "300ms" }}
            className="mt-[30px] flex animate-[storyfade_0.7s_ease-out_both] flex-col gap-[14px] sm:mt-[44px] sm:flex-row sm:items-center sm:gap-[22px]"
          >
            <Link
              to="/apply/get-services"
              className="group flex h-[48px] w-full items-center justify-center gap-[10px] rounded-2xl bg-amber-500 px-[26px] text-[16px] font-bold text-[#0a0a23] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-[0_14px_34px_rgba(245,158,11,0.4)] sm:h-[56px] sm:w-auto sm:px-[32px] sm:text-[19px]"
            >
              Start Your Project
              <FiArrowRight className="h-[18px] w-[18px] shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/projects"
              className="flex h-[48px] w-full items-center justify-center rounded-2xl border-2 border-white/25 bg-white/[0.04] px-[26px] text-[16px] font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/10 sm:h-[56px] sm:w-auto sm:px-[32px] sm:text-[19px]"
            >
              View Our Work
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[640px] lg:max-w-none">
          <span className="pointer-events-none absolute -left-[12px] -top-[12px] z-20 hidden h-[60px] w-[60px] rounded-tl-[28px] border-l-2 border-t-2 border-white/30 sm:block" />
          <span className="pointer-events-none absolute -bottom-[12px] -right-[12px] z-20 hidden h-[60px] w-[60px] rounded-br-[28px] border-b-2 border-r-2 border-white/30 sm:block" />

          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative h-[260px] overflow-hidden rounded-[28px] border border-white/10 bg-[#0d0d2e] shadow-[0_40px_80px_rgba(0,0,0,0.5)] transition-transform duration-700 sm:h-[400px] sm:rounded-[40px] lg:h-[500px] lg:[transform:perspective(1400px)_rotateY(-6deg)_rotateX(3deg)] lg:hover:[transform:perspective(1400px)_rotateY(0deg)_rotateX(0deg)] xl:h-[560px]"
          >
            {images.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out ${
                  i === index ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              />
            ))}

            <div className="absolute inset-0 bg-gradient-to-t from-[#070720]/60 via-transparent to-transparent" />

            <div className="absolute bottom-[18px] left-1/2 z-10 flex -translate-x-1/2 items-center gap-[8px] sm:bottom-[26px]">
              {images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={`h-[4px] rounded-full transition-all duration-500 ${
                    i === index
                      ? "w-[40px] bg-amber-500"
                      : "w-[10px] bg-white/50 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebHero;
