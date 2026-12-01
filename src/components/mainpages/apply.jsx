import { useParams, Link } from "react-router-dom";
import ProjectTraining from "./projecttraining";
import ApplyRequest from "./applyrequest";
// import Internship from "./internship";
// import Careers from "./careers";

const pages = {
  "project-training": ProjectTraining,
  "get-services": ApplyRequest,
  // internship: Internship,
  // careers: Careers,
};

const titleFromSlug = (slug = "") =>
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const Apply = () => {
  const { slug } = useParams();
  const Page = pages[slug];

  if (Page) return <Page />;

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#070720] px-5 pt-[90px] text-center">
      <div className="max-w-[640px]">
        <h1 className="text-[34px] font-bold leading-tight text-white sm:text-[48px]">
          {titleFromSlug(slug) || "Apply"}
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

export default Apply;