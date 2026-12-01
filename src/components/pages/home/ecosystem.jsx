import { LuSparkles } from "react-icons/lu";

const rowOne = ["01", "02", "03", "07", "08", "10", "11", "12"];
const rowTwo = ["14", "15", "16", "17", "18", "21", "23", "25"];

const Row = ({ logos, reverse }) => {
  const list = Array.from({ length: Math.ceil(12 / logos.length) }).flatMap(() => logos);

  return (
    <div className="overflow-hidden bg-white/50 [-webkit-mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div
        className={`flex w-max hover:[animation-play-state:paused] ${
          reverse
            ? "animate-[marquee_45s_linear_infinite_reverse]"
            : "animate-[marquee_45s_linear_infinite]"
        }`}
      >
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {list.map((n, i) => (
              <div
                key={i}
                className="flex h-[80px] w-[120px] shrink-0 items-center justify-center lg:h-[107px] lg:w-[168px]"
              >
                <img
                  src={`/images/logos-${n}.webp`}
                  alt={`Client logo ${n}`}
                  className="max-h-[56px] max-w-[84px] object-contain lg:max-h-[75px] lg:max-w-[110px] transition-transform duration-300 hover:scale-110"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const Ecosystem = () => {
  return (
    <section className="w-full pb-[40px] pt-[50px] lg:pb-[53px] lg:pt-[66px]">
      <div className="flex items-center justify-center">
        <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
        <LuSparkles size={18} className="ml-[19px] text-amber-500" />
        <span className="ml-[9px] mr-[21px] text-[13px] font-semibold tracking-[0.25em] text-[#0a0a23]">
          OUR ECOSYSTEM
        </span>
        <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
      </div>

      <h2 className="mt-[22px] px-5 text-center text-[24px] font-bold tracking-tight text-[#0a0a23] sm:text-[28px] lg:text-[32px]">
        Trusted by Innovative Market Leaders
      </h2>

      <div className="mt-10 flex flex-col gap-[23px] lg:mt-[56px]">
        <Row logos={rowOne} />
        <Row logos={rowTwo} reverse />
      </div>
    </section>
  );
};

export default Ecosystem;