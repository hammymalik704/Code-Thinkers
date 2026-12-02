import { Link } from "react-router-dom";
import { FiArrowLeft, FiHome } from "react-icons/fi";

const NotFound = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070720] px-5 pt-[90px] text-center">
      {/* soft glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative z-10 max-w-[640px]">
        <p className="text-[110px] font-bold leading-none tracking-tight text-amber-500 sm:text-[160px]">
          404
        </p>

        <h1 className="mt-[10px] text-[28px] font-bold leading-tight text-white sm:text-[40px]">
          This page doesn't exist
        </h1>

        <p className="mt-[16px] text-[16px] leading-[27px] text-white/70 sm:text-[19px] sm:leading-[32px]">
          It may have been moved, removed, or never existed. Let's get you back
          on track.
        </p>

        <div className="mt-[36px] flex flex-col items-center justify-center gap-[14px] sm:flex-row">
          <Link
            to="/"
            className="inline-flex h-[48px] items-center justify-center gap-[10px] rounded-2xl bg-amber-500 px-[28px] text-[16px] font-bold text-[#0a0a23] shadow-[0_10px_28px_rgba(245,158,11,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 sm:h-[54px] sm:text-[18px]"
          >
            <FiHome className="h-[18px] w-[18px]" />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex h-[48px] items-center justify-center gap-[10px] rounded-2xl border border-white/20 bg-white/5 px-[28px] text-[16px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 sm:h-[54px] sm:text-[18px]"
          >
            <FiArrowLeft className="h-[18px] w-[18px]" />
            Go Back
          </button>
        </div>
      </div>
    </section>
  );
};

export default NotFound;