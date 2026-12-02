import { Link } from "react-router-dom";
import { LuSparkles } from "react-icons/lu";

const tools = [
  "Unity",
  "Unreal Engine",
  "TensorFlow",
  "PyTorch",
  "OpenCV",
  "C#",
  "C++",
  "Python",
  "CUDA",
  "Blender",
  "OpenGL",
  "Vulkan",
  "Hugging Face",
  "Keras",
];

const GamingStack = () => {
  return (
    <section
      id="tech-stack"
      className="scroll-mt-[90px] bg-gradient-to-b from-white via-white to-[#f7f8fc]"
    >
      <div className="border-b border-gray-100 px-5 py-[56px] sm:px-10 sm:py-[72px] lg:px-16 lg:py-[84px] xl:px-[95px]">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col gap-[16px] lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-[18px] py-[8px] text-[12px] font-bold tracking-[0.18em] text-amber-700 sm:text-[13px]">
                TECHNOLOGY STACK
              </span>
              <h2 className="mt-[16px] text-[36px] font-bold leading-[1.05] tracking-tight text-[#05051a] sm:text-[48px] lg:text-[56px] xl:text-[64px]">
                Tools we master.
              </h2>
            </div>

            <p className="max-w-[400px] text-[15px] leading-[26px] text-gray-500 sm:text-[17px] sm:leading-[28px] lg:pb-[8px]">
              Engines, modeling frameworks, low-level languages, and GPU
              acceleration platforms.
            </p>
          </div>

          <div className="mx-auto mt-[32px] flex max-w-[1400px] flex-wrap justify-center gap-[10px] sm:mt-[44px] sm:gap-[14px]">
            {tools.map((tool) => (
              <span
                key={tool}
                className="cursor-default rounded-full border border-gray-200 bg-white px-[18px] py-[9px] text-[14px] font-semibold text-[#0a0a23] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:text-orange-600 hover:shadow-[0_12px_26px_rgba(245,158,11,0.2)] sm:px-[26px] sm:py-[12px] sm:text-[16px]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 py-[48px] sm:px-10 sm:py-[64px] lg:px-16 lg:py-[72px]">
        <div className="relative mx-auto max-w-[1080px] overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-[#0b0b26] via-[#05051a] to-[#04041a] px-[22px] py-[34px] shadow-[0_20px_60px_rgba(5,5,26,0.35)] sm:rounded-[32px] sm:px-[44px] sm:py-[48px]">
          <div className="relative grid grid-cols-1 items-center gap-[28px] lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-[8px] rounded-full border border-white/15 bg-white/[0.04] px-[16px] py-[8px] text-[11px] font-bold tracking-[0.14em] text-white sm:text-[13px]">
                <LuSparkles className="h-[16px] w-[16px] shrink-0 text-amber-500" />
                LIMITED OPENINGS AVAILABLE
              </span>

              <h2 className="mt-[20px] max-w-[520px] text-[30px] font-bold leading-[1.12] tracking-tight text-white sm:mt-[24px] sm:text-[40px] lg:text-[48px]">
                Ready to Build the{" "}
                <span className="text-amber-500">Future of AI &amp; Gaming?</span>
              </h2>

              <p className="mt-[18px] max-w-[500px] text-[15px] leading-[26px] text-white/90 sm:mt-[22px] sm:text-[17px] sm:leading-[30px]">
                Harness the power of intelligent systems and immersive gaming
                experiences to redefine your industry.
              </p>
            </div>

            <div className="flex flex-col items-stretch gap-[14px] lg:items-center">
              <Link
                to="/apply/get-services"
                className="flex h-[48px] items-center justify-center rounded-full bg-amber-500 px-[28px] text-[16px] font-bold text-[#0a0a23] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-[0_14px_34px_rgba(245,158,11,0.4)] sm:h-[52px] sm:text-[18px] lg:w-[240px]"
              >
                Start Your Project
              </Link>

              <Link
                to="/contact"
                className="flex h-[48px] items-center justify-center rounded-full border-2 border-white px-[28px] text-[16px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#05051a] sm:h-[52px] sm:text-[18px] lg:w-[240px]"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GamingStack;