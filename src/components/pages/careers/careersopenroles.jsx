import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiBriefcase, FiMapPin, FiClock, FiArrowRight } from "react-icons/fi";

// Add real postings here. Leave empty to show the "no postings" card.
// Example: { title: "Software Engineer", department: "Engineering", type: "Remote", location: "Remote", text: "Build and scale our products." }
const jobs = [];

const types = ["All", "Full Time", "Part Time", "Remote", "Contract", "Internship"];

const chip = (active) =>
  `rounded-full border px-[18px] py-[10px] text-[13px] font-bold uppercase tracking-[0.03em] transition-all duration-300 sm:px-[24px] sm:py-[14px] sm:text-[16px] ${
    active
      ? "border-amber-500 bg-amber-500 text-white"
      : "border-gray-200 bg-white text-slate-600 hover:border-amber-500 hover:text-amber-500"
  }`;

const CareersOpenRoles = () => {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [type, setType] = useState("All");

  const departments = useMemo(
    () => ["All", ...Array.from(new Set(jobs.map((j) => j.department)))],
    []
  );

  const filtered = jobs.filter((j) => {
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      [j.title, j.department, j.location, j.type].some((v) => v.toLowerCase().includes(q));
    const matchDept = dept === "All" || j.department === dept;
    const matchType = type === "All" || j.type === type;
    return matchQuery && matchDept && matchType;
  });

  return (
    <section
      id="open-roles"
      className="w-full scroll-mt-[100px] bg-[#fafafa] px-5 py-[70px] sm:px-8 lg:px-[100px] lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Heading + search */}
        <div className="flex flex-col gap-[28px] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-[34px] font-bold leading-tight text-[#0a0a23] sm:text-[44px] lg:text-[48px]">
              Active Job Openings
            </h2>
            <p className="mt-[12px] text-[16px] text-slate-500 sm:text-[19px]">
              Filter by department or browse open postings below.
            </p>
          </div>

          <div className="flex h-[58px] w-full items-center gap-[14px] rounded-2xl border border-gray-100 bg-white px-[20px] shadow-[0_8px_30px_rgba(15,23,42,0.05)] lg:w-[520px]">
            <FiSearch className="h-[22px] w-[22px] shrink-0 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles..."
              className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-[#0a0a23] outline-none placeholder:text-slate-400 sm:text-[18px]"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mt-[40px] flex flex-col gap-[20px] border-b border-gray-200 pb-[36px] lg:flex-row lg:items-center lg:gap-[28px]">
          <div className="flex flex-wrap items-center gap-[10px] lg:gap-[12px]">
            <span className="mr-[6px] text-[14px] font-bold uppercase tracking-[0.04em] text-slate-400 sm:text-[17px]">
              Department:
            </span>
            {departments.map((d) => (
              <button key={d} onClick={() => setDept(d)} className={chip(dept === d)}>
                {d}
              </button>
            ))}
          </div>

          <span className="hidden h-[40px] w-px bg-gray-200 lg:block" />

          <div className="flex flex-wrap items-center gap-[10px] lg:gap-[12px]">
            <span className="mr-[6px] text-[14px] font-bold uppercase tracking-[0.04em] text-slate-400 sm:text-[17px]">
              Type:
            </span>
            {types.map((t) => (
              <button key={t} onClick={() => setType(t)} className={chip(type === t)}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="mx-auto mt-[60px] max-w-[1000px] rounded-[40px] border border-gray-100 bg-white px-[24px] py-[70px] text-center shadow-[0_20px_60px_rgba(15,23,42,0.05)] sm:py-[90px]">
            <FiBriefcase className="mx-auto h-[64px] w-[64px] text-[#0a0a23]" strokeWidth={1.6} />
            <h3 className="mt-[28px] text-[24px] font-bold text-[#0a0a23] sm:text-[30px]">
              No postings matching filters
            </h3>
            <p className="mx-auto mt-[18px] max-w-[680px] text-[15px] leading-[28px] text-slate-500 sm:text-[17px] sm:leading-[32px]">
              We couldn't find any listings matching your search or filters. Try
              adjusting your preferences, or send us a speculative inquiry via
              the Contact page.
            </p>
          </div>
        ) : (
          <div className="mt-[50px] grid grid-cols-1 gap-[22px] lg:grid-cols-2">
            {filtered.map((j) => (
              <div
                key={j.title}
                className="group rounded-[28px] border border-gray-100 bg-white p-[28px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
              >
                <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-amber-500">
                  {j.department}
                </p>
                <h3 className="mt-[10px] text-[22px] font-bold text-[#0a0a23]">{j.title}</h3>
                <p className="mt-[10px] text-[15px] leading-[26px] text-slate-500">{j.text}</p>
                <div className="mt-[18px] flex flex-wrap items-center gap-x-[20px] gap-y-[8px] text-[14px] font-semibold text-slate-500">
                  <span className="flex items-center gap-[6px]">
                    <FiMapPin className="h-[14px] w-[14px]" />
                    {j.location}
                  </span>
                  <span className="flex items-center gap-[6px]">
                    <FiClock className="h-[14px] w-[14px]" />
                    {j.type}
                  </span>
                </div>
                <Link
                  to="/contact"
                  className="mt-[22px] inline-flex items-center gap-[10px] text-[16px] font-bold text-[#0a0a23] transition-colors duration-300 group-hover:text-amber-500"
                >
                  Apply Now
                  <FiArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CareersOpenRoles;