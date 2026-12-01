import { LuSparkles } from "react-icons/lu";

const steps = [
  {
    no: "01",
    title: "End to End Development",
    text: "We handle everything from initial architecture to final deployment, ensuring a seamless and scalable product.",
  },
  {
    no: "02",
    title: "Software IT Outsource",
    text: "Extend your team with our expert developers to accelerate your roadmap and technical capabilities.",
  },
  {
    no: "03",
    title: "Digital Marketing",
    text: "Data driven strategies designed to scale your brand and capture high intent leads effectively.",
  },
];

const Execution = () => {
  return (
    <section className="w-full bg-gradient-to-br from-[#f9fafb] to-[#eef0f4] py-12 lg:py-[53px]">
      <div className="mx-auto flex w-full max-w-[1494px] flex-col items-center gap-10 px-5 sm:px-8 lg:flex-row lg:gap-[71px]">
        <div className="w-full lg:min-w-0 lg:max-w-[680px] lg:flex-1">
          <div className="flex items-center">
            <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
            <LuSparkles size={18} className="ml-[19px] text-amber-500" />
            <span className="ml-[9px] mr-[21px] text-[13px] font-semibold tracking-[0.25em] text-[#0a0a23]">
              EXECUTION PROCESS
            </span>
            <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
          </div>

          <h2 className="mt-5 text-[34px] font-bold leading-[1.1] text-[#0a0a23] sm:text-[42px] lg:text-[50px]">
            Always <span className="text-amber-500">Deliver</span> More than you Expected
          </h2>

          <div className="mt-[34px] flex flex-col gap-[27px]">
            {steps.map((step) => (
              <div
                key={step.no}
                className="group flex cursor-pointer items-start gap-4 rounded-[22px] border border-gray-100 bg-white px-4 py-4 sm:gap-[22px] sm:px-[21px] sm:py-[11px] shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-500 ease-in-out hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.1)]"
              >
                <div className="flex h-[55px] w-[55px] shrink-0 items-center justify-center rounded-[14px] bg-[#f6f7f9] text-[24px] font-bold text-[#0a0a23] shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-500 group-hover:bg-[#0c0b2a] group-hover:text-white">
                  {step.no}
                </div>
                <div>
                  <h3 className="text-[19px] font-bold leading-tight text-[#0a0a23] sm:text-[22px]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-[496px] text-[16px] leading-[1.6] text-gray-500">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="group relative h-[380px] w-full overflow-hidden rounded-[28px] sm:h-[480px] lg:h-[615px] lg:min-w-0 lg:max-w-[680px] lg:flex-1 shadow-[0_24px_60px_rgba(0,0,0,0.15)]">
          <img
            src="/images/process.webp"
            alt="Our team"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          <div className="absolute bottom-4 left-4 rounded-[18px] sm:bottom-[27px] sm:left-[27px] bg-white/95 px-[22px] py-[14px] shadow-lg backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <span className="h-[10px] w-[10px] rounded-full bg-amber-500" />
              <span className="text-[12px] font-semibold tracking-[0.2em] text-gray-600">
                OUR MISSION
              </span>
            </div>
            <p className="mt-2 text-[22px] font-bold leading-tight text-[#0a0a23]">
              Execute your
              <br />
              <span className="text-amber-500">Ideas From Start</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Execution;