import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiTrendingUp } from "react-icons/fi";

const REST = { x: 6, y: -16 };

const MobileHero = () => {
  const [tilt, setTilt] = useState(REST);
  const [hovering, setHovering] = useState(false);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 28, y: px * 36 });
  };

  const handleLeave = () => {
    setHovering(false);
    setTilt(REST);
  };

  return (
    <section className="relative flex min-h-svh w-full items-center overflow-hidden bg-[#050521]">
      <style>{`
        @keyframes mobilefloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-16px); }
        }
      `}</style>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(70,20,40,0.35),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(30,30,90,0.35),transparent_55%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1700px] grid-cols-1 items-center gap-[50px] px-5 pb-[70px] pt-[110px] sm:px-10 lg:grid-cols-2 lg:gap-[20px] lg:px-16 lg:py-[110px] xl:px-[130px]">
        <div>
          <div className="flex animate-[storyfade_0.7s_ease-out_both] items-center">
            <span className="h-px w-[28px] bg-white sm:w-[35px]" />
            <span className="ml-[12px] text-[12px] font-bold tracking-[0.3em] text-white/90 sm:ml-[18px] sm:text-[15px] sm:tracking-[0.4em]">
              AVAILABLE FOR PROJECTS
            </span>
          </div>

          <h1
            style={{ animationDelay: "100ms" }}
            className="mt-[22px] animate-[storyfade_0.7s_ease-out_both] text-[44px] font-bold leading-[48px] tracking-tight text-white sm:mt-[30px] sm:text-[64px] sm:leading-[68px] lg:text-[76px] lg:leading-[80px] xl:text-[88px] xl:leading-[92px]"
          >
            Mastering
            <br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              Mobile Flow
            </span>
          </h1>

          <p
            style={{ animationDelay: "200ms" }}
            className="mt-[22px] max-w-[760px] animate-[storyfade_0.7s_ease-out_both] text-[16px] leading-[27px] text-white/90 sm:mt-[30px] sm:text-[19px] sm:leading-[32px] xl:text-[22px] xl:leading-[36px]"
          >
            We don&rsquo;t just build apps we engineer digital experiences that sit at the intersection of user desire and business logic.
          </p>

          <div
            style={{ animationDelay: "300ms" }}
            className="mt-[28px] flex animate-[storyfade_0.7s_ease-out_both] flex-col gap-[14px] sm:mt-[40px] sm:flex-row sm:items-center sm:gap-[22px]"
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
              className="flex h-[48px] w-full items-center justify-center rounded-2xl border-2 border-white px-[26px] text-[16px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#0a0a23] sm:h-[56px] sm:w-auto sm:px-[32px] sm:text-[19px]"
            >
              Our Work
            </Link>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div
            onMouseEnter={() => setHovering(true)}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            className="relative flex items-center justify-center px-[10px] py-[24px] [perspective:1400px] sm:px-[60px] sm:py-[30px]"
          >
            <div
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) rotateZ(2deg)`,
                transition: hovering ? "transform 0.12s ease-out" : "transform 0.8s ease-out",
                boxShadow:
                  "5px 0 0 #142842, 10px 0 0 #0f2036, 0 40px 80px rgba(0,0,0,0.6)",
              }}
              className="relative h-[420px] w-[210px] rounded-[34px] border-[6px] border-[#1d3350] bg-[#050505] p-[16px] [transform-style:preserve-3d] sm:h-[480px] sm:w-[240px] sm:rounded-[40px] sm:p-[18px] xl:h-[500px] xl:w-[250px]"
            >
              <div
                style={{ transform: "translateZ(30px)" }}
                className="h-[20px] w-[96px] rounded-full bg-[#1a1a1a] sm:h-[22px] sm:w-[105px]"
              />

              <div
                style={{ transform: "translateZ(50px)" }}
                className="mt-[16px] h-[105px] rounded-[18px] border border-amber-900/40 bg-[#1c1406] sm:h-[125px] xl:h-[135px]"
              />

              <div
                style={{ transform: "translateZ(40px)" }}
                className="mt-[14px] grid grid-cols-2 gap-[12px]"
              >
                <div className="h-[72px] rounded-[16px] bg-[#141414] sm:h-[84px] xl:h-[92px]" />
                <div className="h-[72px] rounded-[16px] bg-[#141414] sm:h-[84px] xl:h-[92px]" />
              </div>

              <div
                style={{ transform: "translateZ(70px)" }}
                className="absolute inset-x-[16px] bottom-[16px] h-[44px] rounded-[16px] bg-amber-500 shadow-[0_12px_26px_rgba(245,158,11,0.35)] sm:inset-x-[18px] sm:bottom-[18px] sm:h-[50px]"
              />
            </div>

            <div className="absolute bottom-[14%] left-[-6px] z-20 animate-[mobilefloat_4.5s_ease-in-out_infinite] sm:left-[0px] lg:left-[10px] xl:left-[30px]">
              <div className="flex items-center gap-[12px] rounded-2xl border border-white/15 bg-white/10 px-[16px] py-[12px] shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md sm:gap-[14px] sm:px-[18px] sm:py-[14px]">
                <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-xl bg-amber-500 text-[#0a0a23] sm:h-[44px] sm:w-[44px]">
                  <FiTrendingUp className="h-[20px] w-[20px] shrink-0 sm:h-[22px] sm:w-[22px]" />
                </div>

                <div>
                  <p className="text-[11px] font-bold tracking-[0.18em] text-white/60 sm:text-[12px]">
                    ACTIVE GROWTH
                  </p>
                  <p className="text-[20px] font-bold text-white sm:text-[22px]">+128%</p>
                </div>

                <div className="ml-[4px] flex h-[32px] items-end gap-[4px]">
                  <span className="h-[12px] w-[5px] rounded-full bg-white/30" />
                  <span className="h-[18px] w-[5px] rounded-full bg-white/40" />
                  <span className="h-[24px] w-[5px] rounded-full bg-amber-400/80" />
                  <span className="h-[32px] w-[5px] rounded-full bg-amber-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileHero;