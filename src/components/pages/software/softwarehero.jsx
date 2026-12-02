import { useState } from "react";
import { Link } from "react-router-dom";

const AUTOPLAY_MS = 6000;

const slides = [
  {
    eyebrow: "CUSTOM SOLUTIONS",
    title: "Building Software That Scales",
    text: "We deliver high quality, scalable software solutions tailored to your unique business needs and challenges.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
    primary: { label: "Start Your Project", to: "/apply/get-services" },
    secondary: { label: "View Our Work", to: "/projects" },
  },
  {
    eyebrow: "ENTERPRISE GRADE",
    title: "Modernizing Your Business Infrastructure",
    text: "From legacy system migration to cloud-native architecture, we help you stay ahead in the digital era.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop",
    primary: { label: "Consult Our Experts", to: "/contact" },
    secondary: { label: "Case Studies", to: "/projects" },
  },
  {
    eyebrow: "INNOVATION FIRST",
    title: "Pioneering Future-Ready Applications",
    text: "Leveraging AI, IoT, and Blockchain to build applications that redefine industry standards.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
    primary: { label: "Explore Innovation", to: "/projects" },
    secondary: { label: "Our Tech Stack", to: "#tech-stack" },
  },
];

const ActionButton = ({ to, className, children }) => {
  if (to.startsWith("#")) {
    return (
      <a href={to} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
};

const SoftwareHero = () => {
  const [index, setIndex] = useState(0);
  const s = slides[index];

  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section className="relative h-svh min-h-[640px] w-full overflow-hidden bg-[#070720]">
      {slides.map((x, i) => (
        <img
          key={x.eyebrow}
          src={x.image}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1400ms] ease-out ${
            i === index ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-[#070720]/90 via-[#070720]/70 to-[#070720]/50 sm:from-[#070720]/85 sm:via-[#070720]/55 sm:to-[#070720]/25" />
      <div className="absolute inset-x-0 bottom-0 h-[200px] bg-gradient-to-t from-[#0a0a2e] to-transparent sm:h-[320px]" />

      <div className="relative z-10 flex h-full items-center px-5 pb-[70px] pt-[90px] sm:px-10 sm:pb-0 sm:pt-[20px] lg:px-16 xl:px-[143px]">
        <div key={index} className="w-full max-w-[1000px]">
          <div className="flex animate-[storyfade_0.7s_ease-out_both] items-center">
            <span className="h-px w-[28px] bg-white sm:w-[35px]" />
            <span className="ml-[12px] text-[12px] font-bold tracking-[0.3em] text-white/90 sm:ml-[18px] sm:text-[15px] sm:tracking-[0.4em]">
              {s.eyebrow}
            </span>
          </div>

          <h1
            style={{ animationDelay: "100ms" }}
            className="mt-[20px] animate-[storyfade_0.7s_ease-out_both] text-[34px] font-bold leading-[40px] tracking-tight text-white sm:mt-[30px] sm:text-[46px] sm:leading-[54px] lg:text-[54px] lg:leading-[62px] xl:text-[60px] xl:leading-[67px]"
          >
            {s.title}
          </h1>

          <p
            style={{ animationDelay: "200ms" }}
            className="mt-[18px] max-w-[780px] animate-[storyfade_0.7s_ease-out_both] text-[16px] leading-[27px] text-white/90 sm:mt-[26px] sm:text-[19px] sm:leading-[32px] xl:mt-[30px] xl:text-[22px] xl:leading-[36px]"
          >
            {s.text}
          </p>

          <div
            style={{ animationDelay: "300ms" }}
            className="mt-[26px] flex animate-[storyfade_0.7s_ease-out_both] flex-col gap-[14px] sm:mt-[32px] sm:flex-row sm:items-center sm:gap-[24px]"
          >
            <ActionButton
              to={s.primary.to}
              className="flex h-[48px] w-full items-center justify-center rounded-2xl bg-amber-500 px-[24px] text-[16px] font-bold text-[#0a0a23] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-[0_14px_34px_rgba(245,158,11,0.4)] sm:h-[56px] sm:w-auto sm:px-[35px] sm:text-[19px]"
            >
              {s.primary.label}
            </ActionButton>
            <ActionButton
              to={s.secondary.to}
              className="flex h-[48px] w-full items-center justify-center rounded-2xl border-2 border-white/25 bg-white/[0.04] px-[24px] text-[16px] font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/10 sm:h-[56px] sm:w-auto sm:px-[35px] sm:text-[19px]"
            >
              {s.secondary.label}
            </ActionButton>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[28px] left-5 z-10 flex items-center gap-[9px] sm:bottom-[50px] sm:left-auto sm:right-10 xl:bottom-[89px] xl:right-[75px]">
        {slides.map((x, i) => {
          const active = i === index;

          return (
            <button
              key={x.eyebrow}
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}`}
              className={`relative h-[3px] overflow-hidden rounded-full bg-white/25 transition-all duration-500 ${
                active ? "w-[56px] sm:w-[71px]" : "w-[28px] hover:bg-white/50 sm:w-[35px]"
              }`}
            >
              {active && (
                <span
                  key={index}
                  onAnimationEnd={next}
                  style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                  className="absolute inset-0 origin-left animate-[storybar_6s_linear_forwards] bg-amber-500"
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default SoftwareHero;