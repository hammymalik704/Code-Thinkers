import { useState } from "react";
import { FiSearch, FiHelpCircle, FiCode, FiClock } from "react-icons/fi";
import { LuSparkles, LuMessageCircle } from "react-icons/lu";

const pills = [
  { key: "All", label: "ALL QUESTIONS", icon: FiHelpCircle },
  { key: "General", label: "GENERAL", icon: LuSparkles },
  { key: "Services", label: "SERVICES", icon: FiCode },
  { key: "Process", label: "PROCESS", icon: FiClock },
];

const faqs = [
  {
    id: 1,
    cat: "General",
    q: "What makes Code's Thinker different?",
    a: "We combine technical excellence with strategic thinking. Unlike traditional agencies, we act as partners rather than vendors, focusing on long term success through collaborative approaches and transparent communication.",
  },
  {
    id: 2,
    cat: "Process",
    q: "How long does it typically take to develop a solution?",
    a: "Timelines depend on scope and complexity. Most projects take between 4 and 12 weeks, and we share a clear schedule with milestones before we begin.",
  },
  {
    id: 3,
    cat: "Services",
    q: "What technologies do you specialize in?",
    a: "We specialize in React, Node.js, Python, Laravel, Flutter, cloud and DevOps tooling, and modern AI frameworks, choosing the stack that fits your product best.",
  },
  {
    id: 4,
    cat: "Services",
    q: "Do you offer ongoing maintenance?",
    a: "Yes. We offer maintenance and support plans covering updates, monitoring, security patches and feature improvements after launch.",
  },
  {
    id: 5,
    cat: "General",
    q: "Do you work with startups and large businesses?",
    a: "Yes. We work with startups, growing companies and large enterprises, and scale our team and process to match your needs.",
  },
];

const Faq = () => {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(1);

  const visible = faqs.filter(
    (f) =>
      (cat === "All" || f.cat === cat) &&
      (f.q + f.a).toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <section className="w-full bg-gradient-to-br from-[#f9fafb] to-[#f1f3f7] py-12 lg:py-[60px]">
      <div className="mx-auto flex w-full max-w-[1494px] flex-col items-center gap-10 px-5 sm:px-8 xl:flex-row xl:gap-[71px]">
        <div className="w-full xl:min-w-0 xl:max-w-[805px] xl:flex-1">
          <div className="flex items-center">
            <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
            <LuSparkles size={18} className="ml-[19px] text-amber-500" />
            <span className="ml-[9px] mr-[21px] text-[13px] font-semibold tracking-[0.25em] text-[#0a0a23]">
              HELP CENTRE
            </span>
            <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
          </div>

          <h2 className="mt-5 text-[34px] font-bold leading-[1.1] text-[#0a0a23] sm:text-[42px] lg:text-[50px]">
            Frequently <span className="text-amber-500">Asked</span> Questions
          </h2>

          <div className="relative mt-[25px] w-full max-w-[500px]">
            <FiSearch
              size={22}
              className="absolute left-[18px] top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for answers..."
              className="h-[53px] w-full rounded-[19px] border border-gray-100 bg-white pl-[55px] pr-4 text-[17px] text-[#0a0a23] shadow-[0_4px_16px_rgba(0,0,0,0.04)] outline-none transition-shadow duration-300 placeholder:text-gray-400 focus:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
            />
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {pills.map((p) => {
              const Icon = p.icon;
              const active = cat === p.key;

              return (
                <button
                  key={p.key}
                  onClick={() => setCat(p.key)}
                  className={`flex h-[38px] items-center gap-[10px] rounded-[14px] px-[18px] text-[14px] font-bold tracking-wide transition-all duration-300 ${
                    active
                      ? "scale-105 bg-[#0c0b2a] text-white shadow-lg"
                      : "bg-white text-[#0a0a23] shadow-[0_4px_14px_rgba(0,0,0,0.06)] hover:-translate-y-0.5"
                  }`}
                >
                  <Icon size={18} />
                  {p.label}
                </button>
              );
            })}
          </div>

          <div className="mt-[34px] flex flex-col gap-[18px]">
            {visible.length === 0 && (
              <p className="py-6 text-[17px] text-gray-500">
                No answers found. Try a different search.
              </p>
            )}

            {visible.map((f, i) => {
              const open = openId === f.id;

              return (
                <div
                  key={`${cat}-${f.id}`}
                  style={{ animationDelay: `${i * 70}ms` }}
                  className={`animate-[pop_0.5s_ease-out_both] overflow-hidden rounded-[20px] border bg-white transition-all duration-500 ${
                    open
                      ? "border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.07)]"
                      : "border-gray-100 shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                  }`}
                >
                  <button
                    onClick={() => setOpenId(open ? null : f.id)}
                    className="flex min-h-[49px] w-full items-center justify-between gap-4 px-[18px] py-3 text-left sm:px-[23px] min-[90rem]:h-[49px] min-[90rem]:py-0"
                  >
                    <span className="text-[17px] font-bold text-[#0a0a23] sm:text-[19px] min-[90rem]:text-[21px]">
                      {f.q}
                    </span>
                    <span
                      className={`relative flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
                        open ? "bg-amber-50" : "bg-[#f3f4f6]"
                      }`}
                    >
                      <span
                        className={`absolute h-[2px] w-[13px] rounded transition-colors duration-300 ${
                          open ? "bg-amber-500" : "bg-gray-700"
                        }`}
                      />
                      <span
                        className={`absolute h-[13px] w-[2px] rounded transition-all duration-300 ${
                          open
                            ? "scale-y-0 bg-amber-500"
                            : "scale-y-100 bg-gray-700"
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="border-t border-gray-100 px-[18px] pb-6 pt-[19px] sm:px-[27px]">
                        <p className="text-[16.5px] leading-[1.6] text-gray-500">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="w-full max-w-[555px] animate-[float_6s_ease-in-out_infinite] xl:w-[555px] xl:shrink-0">
          <div className="group relative h-[420px] overflow-hidden rounded-[28px] sm:h-[520px] xl:h-[633px] border border-white bg-white shadow-[0_30px_60px_rgba(0,0,0,0.12)]">
            <img
              src="/images/ct.webp"
              alt="Support"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            <div className="absolute inset-x-4 bottom-4 flex items-center gap-[19px] sm:inset-x-[27px] sm:bottom-[26px] rounded-[18px] bg-white/95 px-[18px] py-[18px] shadow-lg backdrop-blur-sm">
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl bg-[#e8f8ef]">
                <LuMessageCircle size={24} className="text-green-500" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-[12px] font-semibold tracking-[0.2em] text-gray-500">
                    LIVE SYSTEM
                  </span>
                </div>
                <p className="mt-0.5 text-[18px] font-bold leading-tight text-[#0a0a23]">
                  Support Engineers Online
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
