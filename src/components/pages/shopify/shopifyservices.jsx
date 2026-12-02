import { Link } from "react-router-dom";
import {
  FiShoppingCart,
  FiMonitor,
  FiLayers,
  FiRefreshCw,
  FiZap,
  FiTrendingUp,
  FiChevronRight,
} from "react-icons/fi";

const services = [
  {
    title: "Store Setup & Design",
    tag: "STORE SETUP",
    text: "Custom store configuration, payment integrations, and visually stunning storefronts aligned with your brand.",
    icon: FiShoppingCart,
    wide: true,
  },
  {
    title: "Custom Theme Development",
    tag: "THEME DEV",
    text: "Tailored Shopify Liquid themes or Headless Hydrogen builds crafted for maximum speed and uniqueness.",
    icon: FiMonitor,
  },
  {
    title: "App Integrations & APIs",
    tag: "INTEGRATIONS",
    text: "Seamless connection with ERPs, CRMs, shipping carriers, and custom private app development.",
    icon: FiLayers,
  },
  {
    title: "Platform Migrations",
    tag: "MIGRATION",
    text: "Risk-free migration of products, customers, and orders from WooCommerce, Magento, or custom setups.",
    icon: FiRefreshCw,
  },
  {
    title: "Speed & Performance Optimization",
    tag: "OPTIMIZATION",
    text: "Performance auditing, code cleanup, and asset optimization to boost your conversion rates and Google Core Web Vitals.",
    icon: FiZap,
  },
  {
    title: "E-commerce SEO & Marketing",
    tag: "CRO & SEO",
    text: "Tailored on-page SEO strategies, Google Merchant Center setup, and conversion rate optimization (CRO) audits.",
    icon: FiTrendingUp,
    wide: true,
  },
];

const ShopifyServices = () => {
  return (
    <section className="bg-white px-5 py-[60px] sm:px-10 sm:py-[80px] lg:px-16 lg:py-[96px] xl:px-[95px]">
      <div className="mx-auto max-w-[1500px]">
        <div className="mx-auto max-w-[1100px] text-center">
          <span className="inline-block rounded-full border border-orange-200 bg-orange-50 px-[18px] py-[8px] text-[12px] font-bold tracking-[0.18em] text-orange-600 sm:text-[13px]">
            E-COMMERCE SERVICES
          </span>

          <h2 className="mt-[18px] text-[32px] font-bold leading-[1.1] tracking-tight text-[#05051a] sm:text-[44px] lg:text-[56px] xl:text-[64px]">
            Shopify Development Services
          </h2>

          <p className="mx-auto mt-[16px] max-w-[640px] text-[15px] leading-[26px] text-gray-500 sm:mt-[20px] sm:text-[18px] sm:leading-[30px]">
            End to end commerce development optimized for revenue, UX performance, and transaction stability.
          </p>
        </div>

        <div className="mt-[40px] grid grid-cols-1 gap-[18px] sm:mt-[52px] md:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
          {services.map(({ title, tag, text, icon: Icon, wide }) => (
            <div
              key={title}
              className={`group relative flex min-h-[240px] flex-col overflow-hidden rounded-[24px] bg-gradient-to-br from-[#ececf0] to-[#f8f8fa] p-[24px] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(234,88,12,0.12)] sm:p-[30px] lg:min-h-[290px] ${
                wide ? "md:col-span-2" : ""
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#fbebdf] to-[#fcf8f5] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex items-start justify-between">
                <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-2xl bg-white text-[#0a0a23] shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-colors duration-500 group-hover:text-orange-500 sm:h-[56px] sm:w-[56px]">
                  <Icon className="h-[22px] w-[22px] shrink-0 sm:h-[24px] sm:w-[24px]" />
                </div>

                <span className="rounded-full border border-gray-300/60 bg-gray-200/60 px-[14px] py-[6px] text-[10px] font-bold tracking-[0.14em] text-slate-600 transition-all duration-500 group-hover:border-orange-200 group-hover:bg-orange-100/70 group-hover:text-orange-600 sm:text-[12px]">
                  {tag}
                </span>
              </div>

              <h3 className="relative mt-[22px] text-[20px] font-bold text-[#05051a] sm:mt-[26px] sm:text-[24px]">
                {title}
              </h3>

              <p className="relative mt-[10px] max-w-[640px] text-[14px] leading-[24px] text-slate-600 sm:text-[16px] sm:leading-[27px]">
                {text}
              </p>

              <Link
                to="/apply/get-services"
                className="relative mt-auto inline-flex items-center gap-[6px] pt-[18px] text-[15px] font-bold text-orange-600 opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100"
              >
                Learn more
                <FiChevronRight className="h-[16px] w-[16px] shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopifyServices;