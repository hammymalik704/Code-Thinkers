import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const slides = [
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
  "https://blogs.cisco.com/gcs/ciscoblogs/1/2024/07/AI_blog.png",
];

const REST_TILT =
  "perspective(1200px) rotateX(-2deg) rotateY(-9deg) rotateZ(-0.5deg)";

const GamingHero = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [transform, setTransform] = useState(REST_TILT);
  const cardRef = useRef(null);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  const handleMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(1200px) rotateX(${(-y * 14).toFixed(2)}deg) rotateY(${(x * 18).toFixed(2)}deg) scale(1.02)`
    );
  };

  const handleLeave = () => {
    setTransform(REST_TILT);
    setPaused(false);
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#f7f8fc] via-white to-[#f7f8fc]">
      <div className="mx-auto grid min-h-[85svh] max-w-[1500px] grid-cols-1 items-center gap-[40px] px-5 pb-[56px] pt-[110px] sm:px-10 lg:min-h-[100svh] lg:grid-cols-[1.1fr_1fr] lg:gap-[48px] lg:px-16 xl:px-[95px]">
        {/* Left */}
        <div>
          <h1 className="animate-[storyfade_0.7s_ease-out_both] text-[38px] font-bold leading-[1.08] tracking-tight text-[#05051a] sm:text-[48px] lg:text-[50px] xl:text-[56px]">
            AI &amp; Gaming <span className="text-amber-500">Revolution</span>
          </h1>

          <p
            style={{ animationDelay: "100ms" }}
            className="mt-[20px] max-w-[640px] animate-[storyfade_0.7s_ease-out_both] text-[16px] leading-[28px] text-slate-600 sm:mt-[26px] sm:text-[18px] sm:leading-[32px] xl:text-[20px] xl:leading-[36px]"
          >
            Harness the power of artificial intelligence. We build intelligent
            systems and engaging games that redefine possibilities.
          </p>

          <div
            style={{ animationDelay: "200ms" }}
            className="mt-[30px] flex animate-[storyfade_0.7s_ease-out_both] flex-col gap-[14px] sm:mt-[40px] sm:flex-row sm:items-center sm:gap-[20px]"
          >
            <Link
              to="/apply/get-services"
              className="inline-flex h-[52px] items-center justify-center gap-[10px] rounded-2xl bg-amber-500 px-[28px] text-[16px] font-bold text-[#0a0a23] shadow-[0_10px_28px_rgba(245,158,11,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-[0_16px_36px_rgba(245,158,11,0.45)] sm:h-[56px] sm:px-[32px] sm:text-[17px]"
            >
              Build the Future
              <FiArrowRight className="h-[18px] w-[18px] shrink-0" />
            </Link>

            <a
              href="#tech-stack"
              className="inline-flex h-[52px] items-center justify-center rounded-2xl border-2 border-gray-200 bg-white px-[28px] text-[16px] font-bold text-[#05051a] transition-all duration-300 hover:-translate-y-1 hover:border-[#05051a] hover:shadow-[0_14px_30px_rgba(0,0,0,0.08)] sm:h-[56px] sm:px-[32px] sm:text-[17px]"
            >
              Explore Tech
            </a>
          </div>
        </div>

        {/* Right: wrapper holds the fade-in, inner card holds the tilt */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[520px] animate-[storyfade_0.9s_ease-out_both] sm:max-w-[580px] lg:max-w-[none] xl:max-w-[600px]">
            <div
              ref={cardRef}
              onMouseMove={handleMove}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={handleLeave}
              style={{ transform }}
              className="relative aspect-[8/7] w-full overflow-hidden rounded-[36px] bg-[#0b1020] shadow-[0_40px_80px_rgba(5,5,26,0.22)] transition-transform duration-200 ease-out will-change-transform sm:rounded-[48px]"
            >
              {slides.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                />
              ))}

              <div className="pointer-events-none absolute inset-0 bg-[#0b1020]/35" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05051a]/50 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-[22px] flex items-center justify-center gap-[8px] sm:bottom-[28px]">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Show slide ${i + 1}`}
                    onClick={() => setActive(i)}
                    className={`h-[5px] rounded-full transition-all duration-500 ${
                      i === active
                        ? "w-[52px] bg-amber-500"
                        : "w-[12px] bg-white/55 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GamingHero;