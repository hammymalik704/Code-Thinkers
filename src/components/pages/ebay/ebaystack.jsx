import { Link } from "react-router-dom";
import { LuSparkles } from "react-icons/lu";

const tools = [
  "eBay API",
  "eBay Trading API",
  "Inventory Sync",
  "Node.js",
  "Python",
  "REST APIs",
  "Shopify",
  "WooCommerce",
  "ERP Integration",
  "Bulk Listing Tools",
  "Google Sheets",
  "Webhooks",
];

const EbayStack = () => {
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
                INTEGRATION STACK
              </span>
              <h2 className="mt-[16px] text-[36px] font-bold leading-[1.05] tracking-tight text-[#05051a] sm:text-[48px] lg:text-[56px] xl:text-[64px]">
                Tools &amp; Platforms We Use
              </h2>
            </div>

            <p className="max-w-[400px] text-[15px] leading-[26px] text-gray-500 sm:text-[17px] sm:leading-[28px] lg:pb-[8px]">
              Industry-standard APIs and automation tools for reliable eBay marketplace operations.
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
        <div className="relative mx-auto max-w-[1080px] overflow-hidden rounded-[24px] border border-gray-200 bg-gradient-to-br from-[#fff3cf] via-[#fffdf8] to-[#fffbea] px-[22px] py-[34px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:rounded-[32px] sm:px-[44px] sm:py-[44px]">
          <div className="relative grid grid-cols-1 items-center gap-[28px] lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-[8px] rounded-full border border-amber-200 bg-amber-50/70 px-[16px] py-[8px] text-[11px] font-bold tracking-[0.14em] text-[#1f2937] sm:text-[13px]">
                <LuSparkles className="h-[16px] w-[16px] shrink-0 text-amber-500" />
                LIMITED OPENINGS AVAILABLE
              </span>

              <h2 className="mt-[20px] max-w-[500px] text-[30px] font-bold leading-[1.12] tracking-tight text-[#05051a] sm:mt-[24px] sm:text-[40px] lg:text-[48px]">
                Ready to Launch Your{" "}
                <span className="text-amber-500">eBay Store?</span>
              </h2>

              <p className="mt-[18px] max-w-[470px] text-[15px] leading-[26px] text-slate-600 sm:mt-[22px] sm:text-[17px] sm:leading-[30px]">
                Connect with our experts today for a free consultation and start selling on eBay with professional setup and automation.
              </p>
            </div>

            <div className="flex flex-col items-stretch gap-[14px] lg:items-center">
              <Link
                to="/apply/get-services"
                className="flex h-[48px] items-center justify-center rounded-full bg-[#05051a] px-[28px] text-[16px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#15153a] hover:shadow-[0_14px_34px_rgba(5,5,26,0.3)] sm:h-[52px] sm:text-[18px] lg:w-[240px]"
              >
                Start Your Project
              </Link>

              <Link
                to="/contact"
                className="flex h-[48px] items-center justify-center rounded-full border-2 border-[#05051a] px-[28px] text-[16px] font-bold text-[#05051a] transition-all duration-300 hover:-translate-y-1 hover:bg-[#05051a] hover:text-white sm:h-[52px] sm:text-[18px] lg:w-[240px]"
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

export default EbayStack;