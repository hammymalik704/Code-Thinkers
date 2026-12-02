import { useParams, Link } from "react-router-dom";
import Software from "./software";
import WebDevelopment from "./webdevelopment";
import MobileApp from "./mobileapp";
import Wordpress from "./wordpress";
import Shopify from "./shopify";
import Ebay from "./ebay";
import Blockchain from "./blockchain";
import Gaming from "./gaming";
import NotFound from "./notfound";

const pages = {
  software: Software,
  web: WebDevelopment,
  mobile: MobileApp,
  wordpress: Wordpress,
  shopify: Shopify,
  ebay: Ebay,
  blockchain: Blockchain,
  gaming: Gaming,
  "ai-automation": Gaming,
};

const comingSoon = ["data-analytics", "ui-ux", "digital-marketing", "graphic-design", "cyber-security", "it-support"];

const titleFromSlug = (slug = "") =>
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const ServicePage = () => {
  const { slug } = useParams();
  const Page = pages[slug];

  if (Page) return <Page />;

  if (!comingSoon.includes(slug)) return <NotFound />;

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#070720] px-5 pt-[90px] text-center">
      <div className="max-w-[640px]">
        <h1 className="text-[34px] font-bold leading-tight text-white sm:text-[48px]">
          {titleFromSlug(slug)}
        </h1>
        <p className="mt-4 text-[16px] leading-[27px] text-white/70 sm:text-[19px] sm:leading-[32px]">
          This page is coming soon.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-flex h-[48px] items-center rounded-2xl bg-amber-500 px-[28px] text-[16px] font-bold text-[#0a0a23] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 sm:h-[54px] sm:text-[18px]"
        >
          Talk to Our Team
        </Link>
      </div>
    </section>
  );
};

export default ServicePage;