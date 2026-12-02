import { Link } from "react-router-dom";
import { FiLayers, FiDatabase, FiZap, FiGlobe, FiCpu, FiChevronRight } from "react-icons/fi";
import { LuRocket } from "react-icons/lu";

const services = [
  {
    title: "Enterprise Applications",
    tag: "ENTERPRISE",
    text: "Scalable, mission-critical systems designed for organizations that demand reliability and performance at scale.",
    icon: FiLayers,
    wide: true,
  },
  {
    title: "Custom CRM & ERP",
    tag: "BUSINESS SYSTEMS",
    text: "Bespoke business systems tailored to your unique workflows and industry requirements.",
    icon: FiDatabase,
  },
  {
    title: "API Integration",
    tag: "INTEGRATION",
    text: "Seamlessly connect disparate systems and build robust data pipelines for modern enterprises.",
    icon: FiZap,
  },
  {
    title: "Cloud-Native Solutions",
    tag: "CLOUD",
    text: "Modern applications built for the cloud with containerization and orchestration at their core.",
    icon: FiGlobe,
  },
  {
    title: "Legacy Modernization",
    tag: "MODERNIZATION",
    text: "Transform legacy systems into modern, maintainable applications without disrupting operations.",
    icon: FiCpu,
  },
  {
    title: "Performance Engineering",
    tag: "PERFORMANCE",
    text: "Optimize every millisecond with advanced profiling, caching strategies, and architectural improvements.",
    icon: LuRocket,
    wide: true,
  },
];

const SoftwareServices = () => {
  return (
    <section className="bg-white px-5 py-[70px] sm:px-10 sm:py-[90px] lg:px-16 lg:py-[110px] xl:px-[143px]">
      <div className="mx-auto max-w-[1400px]">
        <div className="mx-auto max-w-[900px] text-center">
          <span className="inline-block rounded-full border border-orange-200 bg-orange-50 px-[20px] py-[9px] text-[12px] font-bold tracking-[0.2em] text-orange-600 sm:text-[14px]">
            OUR SERVICES
          </span>

          <h2 className="mt-[22px] text-[32px] font-bold leading-[1.1] tracking-tight text-[#05051a] sm:text-[46px] lg:text-[58px] xl:text-[66px]">
            Complete Development Solutions
          </h2>

          <p className="mx-auto mt-[20px] max-w-[760px] text-[16px] leading-[27px] text-gray-500 sm:mt-[26px] sm:text-[19px] sm:leading-[32px] xl:text-[21px]">
            From concept to launch, we deliver end to end software development excellence engineered for enterprise complexity.
          </p>
        </div>

        <div className="mt-[50px] grid grid-cols-1 gap-[20px] sm:mt-[64px] md:grid-cols-2 lg:grid-cols-3 lg:gap-[24px]">
          {services.map(({ title, tag, text, icon: Icon, wide }) => (
            <div
              key={title}
              className={`group relative flex min-h-[280px] flex-col overflow-hidden rounded-[28px] bg-gradient-to-br from-[#ececf0] to-[#f8f8fa] p-[26px] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(234,88,12,0.12)] sm:p-[34px] lg:min-h-[330px] ${
                wide ? "md:col-span-2" : ""
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#fbebdf] to-[#fcf8f5] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex items-start justify-between">
                <div className="flex h-[56px] w-[56px] items-center justify-center rounded-2xl bg-white text-[#0a0a23] shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-colors duration-500 group-hover:text-orange-500 sm:h-[62px] sm:w-[62px]">
                  <Icon size={26} />
                </div>

                <span className="rounded-full border border-gray-300/60 bg-gray-200/60 px-[16px] py-[7px] text-[11px] font-bold tracking-[0.15em] text-slate-600 transition-all duration-500 group-hover:border-orange-200 group-hover:bg-orange-100/70 group-hover:text-orange-600 sm:text-[13px]">
                  {tag}
                </span>
              </div>

              <h3 className="relative mt-[26px] text-[22px] font-bold text-[#05051a] sm:mt-[32px] sm:text-[26px]">
                {title}
              </h3>

              <p className="relative mt-[12px] max-w-[680px] text-[15px] leading-[26px] text-slate-600 sm:text-[17px] sm:leading-[29px]">
                {text}
              </p>

              <Link
                to="/apply/get-services"
                className="relative mt-auto inline-flex items-center gap-[6px] pt-[22px] text-[16px] font-bold text-orange-600 opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100"
              >
                Learn more
                <FiChevronRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoftwareServices;