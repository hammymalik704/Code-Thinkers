import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuSparkles, LuArrowRight, LuBookOpen, LuClock, LuAtom } from "react-icons/lu";

const topics = ["React", "UI/UX Design", "Backend Scaling", "Data Science"];

const BlogHero = ({ onSearch }) => {
  const [ready, setReady] = useState(false);
  const [text, setText] = useState("");
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  const anim = ready ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0";

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#05051a] lg:h-[calc(100vh/0.894)] lg:min-h-[860px]">
      <video
        src="/videos/video.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#05051a]/80" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1609px] flex-col items-center justify-between gap-10 px-5 pb-[90px] pt-[110px] sm:px-8 lg:h-full lg:flex-row lg:gap-8 lg:pb-0 lg:pt-[40px]">
        <div className="w-full lg:w-[560px] lg:shrink min-[90rem]:w-[640px]">
          <div
            style={{ transitionDelay: "0ms" }}
            className={`flex items-center transition-all duration-700 ease-out ${anim}`}
          >
            <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500/70" />
            <LuSparkles size={18} className="ml-[18px] text-amber-500" />
            <span className="ml-[9px] mr-[18px] text-[13px] font-semibold tracking-[0.22em] text-white">
              IDEAS, INSIGHTS & TECH
            </span>
            <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500/70" />
          </div>

          <h1
            style={{ transitionDelay: "150ms" }}
            className={`mt-3 text-[38px] font-bold leading-[46px] tracking-tight text-white transition-all duration-700 ease-out sm:text-[52px] sm:leading-[62px] min-[90rem]:text-[66px] min-[90rem]:leading-[83px] ${anim}`}
          >
            Ideas that Shape
            <br />
            <span className="animate-[shine_4s_linear_infinite] bg-[linear-gradient(90deg,#b8860b,#f59e0b,#fbbf24,#f59e0b,#b8860b)] bg-[length:200%_auto] bg-clip-text text-transparent">
              The Future
            </span>{" "}
            of Tech
          </h1>

          <p
            style={{ transitionDelay: "300ms" }}
            className={`mt-5 max-w-[610px] text-[16px] leading-[28px] text-white/80 transition-all duration-700 ease-out sm:text-[19px] sm:leading-[32px] lg:mt-[29px] min-[90rem]:text-[21px] min-[90rem]:leading-[36px] ${anim}`}
          >
            Dive into detailed research, engineering strategies, and design paradigms written by
            the product architects at Codes Thinker.
          </p>

          <div
            style={{ transitionDelay: "450ms" }}
            className={`mt-7 flex h-[56px] w-full max-w-[569px] items-center rounded-[18px] border border-white/10 bg-white/5 py-1 pl-5 pr-[4px] sm:h-[61px] sm:pl-[55px] lg:mt-[34px] backdrop-blur-sm transition-all duration-700 ease-out focus-within:border-amber-500 focus-within:shadow-[0_0_0_3px_rgba(245,158,11,0.22)] ${anim}`}
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSearch(text)}
              placeholder="Search articles or categories..."
              className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-white outline-none placeholder:text-gray-400 sm:text-[17px]"
            />
            <button
              onClick={() => onSearch(text)}
              className="flex h-[46px] w-[100px] shrink-0 items-center justify-center gap-2 rounded-[14px] sm:h-[52px] sm:w-[117px] bg-amber-500 text-[16px] font-bold text-[#05051a] shadow-[0_8px_20px_rgba(245,158,11,0.3)] transition-all duration-300 hover:bg-amber-400"
            >
              Search
              <LuArrowRight size={17} />
            </button>
          </div>

          <div
            style={{ transitionDelay: "600ms" }}
            className={`mt-7 flex flex-wrap items-center gap-[10px] transition-all duration-700 ease-out sm:gap-[15px] lg:mt-[34px] ${anim}`}
          >
            <span className="mr-[-2px] text-[15px] font-bold text-white">Popular Topics:</span>
            {topics.map((t) => (
              <button
                key={t}
                onClick={() => {
                  setText(t);
                  onSearch(t);
                }}
                className="flex h-[37px] items-center rounded-[10px] border border-white/10 bg-white/5 px-[16px] text-[14px] text-white transition-all duration-300 hover:border-amber-500 hover:bg-amber-500/10"
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <Link
          to="/blogs"
          style={{ transitionDelay: "400ms" }}
          className={`group block w-full max-w-[496px] shrink-0 rounded-[28px] lg:w-[420px] min-[90rem]:w-[496px] border border-white/10 bg-gradient-to-b from-[#14143a] to-[#0a0a24] p-5 shadow-[0_30px_70px_rgba(0,0,0,0.4)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-amber-500/60 hover:shadow-[0_0_55px_rgba(245,158,11,0.2)] ${
            ready ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
          }`}
        >
          <div className="relative h-[200px] overflow-hidden rounded-[18px] sm:h-[248px]">
            {imgFailed ? (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0e3a4a] to-[#0a0a24]">
                <LuAtom size={90} className="text-cyan-400" />
              </div>
            ) : (
              <img
                src="/images/bloghero.avif"
                alt="Mastering Enterprise React Architecture"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            )}
            <span className="absolute left-[11px] top-[8px] flex h-[31px] items-center rounded-full bg-amber-500 px-[13px] text-[11px] font-bold uppercase tracking-[0.1em] text-[#05051a]">
              Spotlight Article
            </span>
          </div>

          <div className="mt-[18px] flex items-center gap-[10px] text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-300">
            <LuBookOpen size={14} className="text-amber-500" />
            Engineering
            <span className="h-[5px] w-[5px] rounded-full bg-gray-500" />
            <LuClock size={14} />
            8 Min Read
          </div>

          <h3 className="mt-[11px] text-[22px] font-bold leading-[30px] tracking-tight text-white sm:text-[27px] sm:leading-[36px] transition-colors duration-300 group-hover:text-amber-500">
            Mastering Enterprise React Architecture
          </h3>

          <p className="mt-4 text-[15.5px] leading-[25px] text-gray-400">
            Explore advanced React patterns including Server Components, hybrid hydration, and
            enterprise grade state isolation.
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
            <div className="flex items-center gap-3">
              <span className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-amber-500 text-[14px] font-bold text-[#05051a]">
                S
              </span>
              <div>
                <p className="text-[14px] font-bold leading-tight text-white">Sarah Chen</p>
                <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-gray-400">
                  Contributor
                </p>
              </div>
            </div>
            <span className="flex items-center gap-[6px] text-[14px] font-bold text-amber-500 group-hover:underline">
              Read Story
              <LuArrowRight size={15} />
            </span>
          </div>
        </Link>
      </div>

      <div className="absolute bottom-[48px] left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[10px] font-semibold tracking-[0.3em] text-gray-400">
          SCROLL TO EXPLORE
        </span>
        <span className="flex h-[30px] w-[16px] justify-center rounded-full border border-gray-300 bg-white/80 pt-[6px]">
          <span className="h-[5px] w-[3px] animate-[scrolldot_1.6s_ease-in-out_infinite] rounded-full bg-amber-500" />
        </span>
      </div>

      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="absolute -bottom-px left-0 z-10 h-[50px] w-full lg:h-[100px]"
      >
        <path
          d="M0 78 C300 82 460 14 720 14 C980 14 1140 82 1440 78 L1440 100 L0 100 Z"
          fill="#fafbfd"
        />
      </svg>
    </section>
  );
};

export default BlogHero;