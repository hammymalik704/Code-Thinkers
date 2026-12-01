import { Link } from "react-router-dom";
import {
  LuSparkles,
  LuUsers,
  LuCpu,
  LuAward,
  LuTarget,
  LuHeadphones,
  LuCreditCard,
  LuChevronRight,
} from "react-icons/lu";

const features = [
  { icon: LuUsers, title: "Industry Expert Staff", text: "10+ years of collective experience" },
  { icon: LuCpu, title: "Cutting-Edge Tech", text: "React, Node.js, Python, Cloud" },
  { icon: LuAward, title: "Certified Pros", text: "Industry-recognized certifications" },
  { icon: LuTarget, title: "Client Centric", text: "Your success is our priority" },
  { icon: LuHeadphones, title: "24/7 Support", text: "Round-the-clock assistance" },
  { icon: LuCreditCard, title: "Transparent Pricing", text: "No hidden costs, clear terms" },
];

const whoweare = () => {
  return (
    <section className="w-full bg-gradient-to-br from-[#f9fafb] to-[#eceef2] py-12 lg:py-[71px]">
      <div className="mx-auto flex w-full max-w-[1424px] flex-col items-center gap-10 px-5 sm:px-8 lg:flex-row lg:gap-[71px]">
        <div className="group w-full max-w-[645px] shrink-0 overflow-hidden lg:min-w-0 lg:flex-1 rounded-[28px] border border-white bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
          <img
            src="/images/ct.webp"
            alt="About Code's Thinker"
            className="block h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </div>

        <div className="w-full max-w-[644px] lg:min-w-0 lg:flex-1">
          <div className="flex items-center">
            <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
            <LuSparkles size={18} className="ml-[19px] text-amber-500" />
            <span className="ml-[9px] mr-[21px] text-[13px] font-semibold tracking-[0.25em] text-[#0a0a23]">
              WHO WE ARE
            </span>
            <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
          </div>

          <h2 className="mt-4 text-[34px] font-bold leading-tight text-[#0a0a23] sm:text-[44px] lg:text-[50px]">
            About <span className="text-amber-500">Code's</span> Thinker
          </h2>

          <p className="mt-3 max-w-[520px] text-[16px] leading-[1.65] text-gray-600 sm:text-[19.5px]">
            We redefine excellence in business solutions. Our approach combines technical mastery
            with creative strategy to drive sustainable growth for modern enterprises.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-x-[17px] gap-y-[17px] sm:grid-cols-2">
            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group flex cursor-pointer items-center gap-[19px] rounded-xl border border-gray-100 bg-white px-[18px] py-[12px] shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                >
                  <div className="flex h-[39px] w-[39px] shrink-0 items-center justify-center rounded-lg bg-[#f4f5f7] transition-colors duration-300 group-hover:bg-[#0a0a23]">
                    <Icon
                      size={18}
                      className="text-[#0a0a23] transition-colors duration-300 group-hover:text-white"
                    />
                  </div>
                  <div>
                    <h4 className="text-[16px] font-semibold leading-tight text-[#0a0a23]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-[13px] text-gray-500 xl:whitespace-nowrap">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-11 flex justify-center">
            <Link
              to="/about"
              className="flex h-[44px] items-center gap-3 rounded-full bg-[#0a0a23] px-8 text-[19px] font-semibold text-white transition-colors duration-300 hover:bg-[#1c1c45]"
            >
              Learn More About Us
              <LuChevronRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default whoweare;