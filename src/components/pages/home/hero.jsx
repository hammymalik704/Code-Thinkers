import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuPresentation, LuRocket, LuThumbsUp } from "react-icons/lu";

const slides = [
  {
    white: "Welcome to ",
    orange: "Codes Thinker",
    text: "We craft smart, user friendly digital solutions that help businesses innovate and grow.",
  },
  {
    white: "Transform Ideas Into ",
    orange: "Digital Reality",
    text: "Our team blends creative design and clean code to deliver impactful digital experiences.",
  },
  {
    white: "Your Vision, ",
    orange: "Our Expertise",
    text: "Partner with us to build scalable, modern websites that bring your vision to life.",
  },
];

const cards = [
  {
    icon: LuPresentation,
    title: "Perfect Business Solutions",
    text: "When an unknown printer took a galley type book to make a type specimen.",
  },
  {
    icon: LuRocket,
    title: "Growth Strategy & Scale",
    text: "Accelerate your roadmap with high performing dedicated development frameworks.",
  },
  {
    icon: LuThumbsUp,
    title: "Top Tier Quality Assurance",
    text: "Delivering pixel perfect products optimized for Conversions and Stability.",
  },
];

const hero = () => {
  const [current, setCurrent] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <>
      <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-[#03031c] lg:h-[100vh] lg:min-h-0">
        <video
          src="/public/videos/video.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#03031c]/50" />

        {slides.map((slide, i) => (
          <div
            key={slide.orange}
            className={`absolute inset-0 z-10 flex flex-col items-center justify-center px-5 pt-[68px] text-center transition-all lg:pt-0 duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
              current === i
                ? "scale-100 opacity-100 delay-200"
                : "pointer-events-none scale-90 opacity-0"
            }`}
          >
            <h1 className="text-[34px] font-bold leading-tight text-white sm:text-[44px] lg:text-[56px]">
              {slide.white}
              <span className="text-amber-500">{slide.orange}</span>
            </h1>
            <p className="mt-4 max-w-[720px] text-[16px] leading-[1.7] text-white/90 sm:text-[19px] lg:mt-6 lg:text-[22px]">
              {slide.text}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 sm:gap-5 lg:mt-8">
              <Link
                to="/projects"
                className="flex h-[43px] items-center rounded-2xl bg-amber-500 px-6 text-[17px] font-semibold text-[#0a0a23] transition-colors duration-300 hover:bg-amber-400"
              >
                View Our Work
              </Link>
              <Link
                to="/contact"
                className="flex h-[43px] items-center rounded-2xl border border-white/25 px-6 text-[17px] font-semibold text-white transition-colors duration-300 hover:bg-white/10"
              >
                Contact Us
              </Link>
            </div>
          </div>
        ))}

        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-3">
          {slides.map((slide, i) => (
            <button
              key={slide.orange}
              onClick={() => setCurrent(i)}
              className={`h-[13px] rounded-full transition-all duration-500 ${
                current === i ? "w-9 bg-gray-300" : "w-[13px] bg-gray-500"
              }`}
            />
          ))}
        </div>
      </section>

            <section className="w-full bg-white py-7">
        <div className="mx-auto flex w-full max-w-[1494px] flex-col gap-5 px-5 sm:px-8 lg:flex-row lg:gap-7">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="group flex flex-1 cursor-pointer items-center gap-6 rounded-[22px] bg-white px-[23px] py-5 shadow-[0_6px_24px_rgba(0,0,0,0.06)] transition-all duration-500 ease-in-out hover:-translate-y-1.5 hover:bg-black hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)]"
              >
                <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl bg-[#ececec] transition-colors duration-500 group-hover:bg-white">
                  <Icon size={38} strokeWidth={1.6} className="text-[#0a0a23]" />
                </div>

                <div>
                  <h3 className="text-[23px] font-bold leading-tight text-[#0a0a23] transition-colors duration-500 group-hover:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[17px] leading-[1.5] text-gray-500 transition-colors duration-500 group-hover:text-white/85">
                    {card.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default hero;