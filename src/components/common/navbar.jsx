import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiChevronDown, FiArrowRight, FiMenu, FiX } from "react-icons/fi";

const lightPages = ["/projects"];

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services", menu: "services", hub: true },
  { label: "Projects", to: "/projects" },
  { label: "Apply", to: "/apply", menu: "apply" },
  { label: "Team", to: "/team" },
  { label: "Blogs", to: "/blogs" },
  { label: "Contact Us", to: "/contact" },
];

const categories = [
  {
    name: "Engineering & Dev",
    items: [
      { label: "Software Development", text: "Custom software tailored to your specific business needs.", to: "/services/software" },
      { label: "Web Development", text: "Modern, scalable, and high performance web applications.", to: "/services/web" },
      { label: "Mobile App Dev", text: "Native and cross platform mobile experiences.", to: "/services/mobile" },
      { label: "WordPress Dev", text: "Custom themes, plugins, and CMS solutions.", to: "/services/wordpress" },
      { label: "Shopify Dev", text: "High-converting custom e-commerce stores.", to: "/services/shopify" },
      { label: "eBay Integration", text: "Professional eBay store setup and product syncing.", to: "/services/ebay" },
      { label: "Blockchain Dev", text: "Secure decentralized apps and smart contracts.", to: "/services/blockchain" },
    ],
  },
  {
    name: "AI & Data",
    items: [
      { label: "AI/ML & Gaming", text: "Intelligent workflows that remove repetitive work.", to: "/services/ai-automation" },
      { label: "Data Analytics", text: "Dashboards and insights that drive decisions.", to: "/services/data-analytics" },
    ],
  },
  {
    name: "Design & Marketing",
    items: [
      { label: "UI/UX Design", text: "Research driven interfaces people enjoy using.", to: "/services/ui-ux" },
      { label: "Digital Marketing", text: "Campaigns that bring qualified leads.", to: "/services/digital-marketing" },
      { label: "Graphic Design", text: "Brand visuals and marketing creatives.", to: "/services/graphic-design" },
    ],
  },
  {
    name: "Security & IT",
    items: [
      { label: "Cyber Security", text: "Audits, hardening and continuous protection.", to: "/services/cyber-security" },
      { label: "IT Support", text: "Responsive support for your daily operations.", to: "/services/it-support" },
    ],
  },
];

const applyLinks = [
  { label: "Project Training", text: "Hands-on tech training and skill development.", to: "/apply/project-training" },
  { label: "Apply for Internship", text: "Kickstart your career with real world experience.", to: "/apply/internship" },
  { label: "Careers", text: "Join our team of expert developers and designers.", to: "/apply/careers" },
];

const requestTo = "/apply/project-training#training-form";

const Navbar = () => {
  const { pathname, hash } = useLocation();
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const [cat, setCat] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setHovered(false);
    setMobileOpen(false);
    setMobileSection(null);

    if (hash) {
      const t = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
      }, 150);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const lightTop = lightPages.includes(pathname) && !scrolled;
  const light = hovered || lightTop || mobileOpen;
  const current = categories[cat];

  const closeAll = () => {
    setOpen(null);
    setHovered(false);
  };

  const spotlight = (
    <div className="px-[24px] py-[44px] xl:px-[37px]">
      <p className="text-[14px] font-bold tracking-[0.25em] text-slate-400">SPOTLIGHT</p>
      <Link
        to="/blogs"
        onClick={closeAll}
        className="group relative mt-[22px] block h-[420px] overflow-hidden rounded-[28px] bg-[#0b0b2d] xl:h-[460px]"
      >
        <img
          src="/images/service.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b2d] via-[#0b0b2d]/70 to-[#0b0b2d]/40" />
        <div className="absolute inset-x-0 bottom-0 p-[27px]">
          <p className="text-[20px] font-bold leading-[28px] text-white">
            Mastering Enterprise React Architecture
          </p>
          <p className="mt-[12px] line-clamp-2 text-[14px] leading-[24px] text-white/85">
            Explore advanced React patterns including Server Components, hybrid hydration, and enterprise grade state isolation.
          </p>
          <p className="mt-[14px] flex items-center gap-[8px] text-[16px] font-bold text-amber-400">
            Read Guide
            <FiArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </p>
        </div>
      </Link>
    </div>
  );

  const itemClass = (isActive) =>
    `flex h-[39px] items-center gap-2 rounded-full px-[14px] text-[15px] font-medium transition-colors duration-300 xl:px-[17px] ${
      light
        ? isActive
          ? hovered
            ? "bg-[#eeeeee] text-[#0a0a23]"
            : "font-bold text-[#0a0a23]"
          : "text-[#0a0a23] hover:bg-[#eeeeee]"
        : isActive
        ? "text-amber-500"
        : "text-white hover:bg-white/10"
    }`;

  const chevron = (menu) => (
    <FiChevronDown
      size={16}
      className={`transition-transform duration-300 ${open === menu ? "rotate-180" : ""}`}
    />
  );

  return (
    <header
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setOpen(null);
      }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`relative flex h-[72px] w-full items-center justify-between px-5 transition-colors duration-300 sm:px-8 lg:h-[83px] lg:px-9 ${
          mobileOpen || hovered
            ? "bg-[#f6f6f6]"
            : scrolled
            ? "bg-[#0c0b2a]"
            : lightTop
            ? "bg-white"
            : "bg-transparent"
        }`}
      >
        <Link to="/">
          <img
            src={light ? "/images/logo-blue.webp" : "/images/logo-white.webp"}
            alt="Codes Thinker"
            className="w-[92px] lg:w-[110px]"
          />
        </Link>

        <nav
          className={`absolute left-1/2 hidden h-[55px] -translate-x-1/2 items-center rounded-full border px-2 transition-all duration-300 lg:flex ${
            light
              ? "border-gray-200 bg-white shadow-sm"
              : "border-white/10 bg-[#0a0a26]/60 backdrop-blur-md"
          }`}
        >
          {links.map(({ label, to, menu, hub }) => {
            if (hub) {
              return (
                <button
                  key={label}
                  onMouseEnter={() => setOpen(menu)}
                  onClick={() => setOpen(open === menu ? null : menu)}
                  className={itemClass(pathname.startsWith(to))}
                >
                  {label}
                  {chevron(menu)}
                </button>
              );
            }

            return (
              <NavLink
                key={label}
                to={to}
                end={to === "/"}
                onMouseEnter={() => setOpen(menu || null)}
                className={({ isActive }) => itemClass(isActive)}
              >
                {label}
                {menu && chevron(menu)}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to={requestTo}
            onMouseEnter={() => setHovered(false)}
            onMouseLeave={() => setHovered(true)}
            className={`hidden h-[46px] items-center rounded-2xl border bg-white px-[22px] text-[15px] font-semibold text-[#0a0a23] transition-all duration-300 hover:border-amber-500 hover:bg-amber-500 hover:text-white lg:flex xl:px-[27px] ${
              light ? "border-gray-200 shadow-sm" : "border-transparent shadow-md"
            }`}
          >
            Services Request
          </Link>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            className={`flex h-[44px] w-[44px] items-center justify-center rounded-xl border transition-colors duration-300 lg:hidden ${
              light
                ? "border-gray-200 bg-white text-[#0a0a23]"
                : "border-white/20 bg-white/10 text-white"
            }`}
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Services mega menu */}
      <div
        className={`absolute inset-x-0 top-full hidden border-t-[3px] border-amber-500 bg-white shadow-[0_30px_60px_rgba(0,0,0,0.15)] transition-all duration-300 lg:block ${
          open === "services"
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto grid max-w-[1700px] grid-cols-[320px_1fr_340px] xl:grid-cols-[400px_1fr_440px]">
          <div className="bg-[#fafbfd] px-[24px] py-[50px] xl:pl-[40px] xl:pr-[28px]">
            {categories.map((c, i) => (
              <button
                key={c.name}
                onMouseEnter={() => setCat(i)}
                onClick={() => setCat(i)}
                className={`mb-[14px] flex h-[52px] w-full items-center justify-between rounded-xl px-[20px] text-left text-[17px] font-semibold transition-all duration-300 ${
                  cat === i
                    ? "border-l-2 border-[#05051a] bg-white text-[#05051a] shadow-[0_6px_20px_rgba(0,0,0,0.07)]"
                    : "text-slate-600 hover:text-[#05051a]"
                }`}
              >
                {c.name}
                {cat === i && <FiArrowRight size={20} />}
              </button>
            ))}
          </div>

          <div className="flex flex-col px-[32px] py-[44px] xl:px-[68px]">
            <div className="grid flex-1 grid-cols-2 content-start gap-x-[40px] gap-y-[34px] xl:gap-x-[60px] xl:gap-y-[42px]">
              {current.items.map((item) => (
                <Link key={item.to} to={item.to} onClick={closeAll} className="group block">
                  <p className="text-[18px] font-bold text-[#0a0a23] transition-colors duration-300 group-hover:text-amber-500">
                    {item.label}
                  </p>
                  <p className="mt-[8px] text-[15px] leading-[24px] text-slate-500">{item.text}</p>
                </Link>
              ))}
            </div>

            <div className="mt-[30px] border-t border-gray-100 pt-[30px]">
              <Link
                to={current.items[0].to}
                onClick={closeAll}
                className="group inline-flex items-center gap-[12px] text-[18px] font-bold text-[#0a0a23]"
              >
                View all {current.name} services
                <FiArrowRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {spotlight}
        </div>
      </div>

      {/* Apply mega menu */}
      <div
        className={`absolute inset-x-0 top-full hidden border-t-[3px] border-amber-500 bg-white shadow-[0_30px_60px_rgba(0,0,0,0.15)] transition-all duration-300 lg:block ${
          open === "apply"
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto grid max-w-[1700px] grid-cols-[320px_1fr_340px] xl:grid-cols-[400px_1fr_440px]">
          <div className="bg-[#fafbfd] px-[24px] py-[50px] xl:pl-[40px] xl:pr-[28px]">
            <div className="flex h-[52px] w-full items-center justify-between rounded-xl border-l-2 border-[#05051a] bg-white px-[20px] text-[17px] font-semibold text-[#05051a] shadow-[0_6px_20px_rgba(0,0,0,0.07)]">
              Opportunities
              <FiArrowRight size={20} />
            </div>
          </div>

          <div className="px-[32px] py-[44px] xl:px-[68px]">
            <div className="grid grid-cols-2 content-start gap-x-[40px] gap-y-[34px] xl:gap-x-[60px] xl:gap-y-[42px]">
              {applyLinks.map((item) => (
                <Link key={item.to} to={item.to} onClick={closeAll} className="group block">
                  <p className="text-[18px] font-bold text-[#0a0a23] transition-colors duration-300 group-hover:text-amber-500">
                    {item.label}
                  </p>
                  <p className="mt-[8px] text-[15px] leading-[24px] text-slate-500">{item.text}</p>
                </Link>
              ))}
            </div>
          </div>

          {spotlight}
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`absolute inset-x-0 top-full max-h-[calc(100svh-72px)] overflow-y-auto bg-white px-5 pb-8 pt-3 shadow-[0_30px_60px_rgba(0,0,0,0.15)] transition-all duration-300 sm:px-8 lg:hidden ${
          mobileOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
      >
        {links.map(({ label, to, menu }) => {
          if (!menu) {
            return (
              <NavLink
                key={label}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `block border-b border-gray-100 py-[16px] text-[18px] font-semibold ${
                    isActive ? "text-amber-500" : "text-[#0a0a23]"
                  }`
                }
              >
                {label}
              </NavLink>
            );
          }

          const expanded = mobileSection === menu;

          return (
            <div key={label} className="border-b border-gray-100">
              <button
                onClick={() => setMobileSection(expanded ? null : menu)}
                className="flex w-full items-center justify-between py-[16px] text-[18px] font-semibold text-[#0a0a23]"
              >
                {label}
                <FiChevronDown
                  size={20}
                  className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                />
              </button>

              {expanded && menu === "services" && (
                <div className="pb-[14px]">
                  {categories.map((c) => (
                    <div key={c.name} className="mb-[10px]">
                      <p className="px-2 pb-[6px] pt-[8px] text-[12px] font-bold uppercase tracking-[0.2em] text-slate-400">
                        {c.name}
                      </p>
                      {c.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="block rounded-xl px-2 py-[10px] text-[16px] font-medium text-[#0a0a23] active:bg-gray-50"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {expanded && menu === "apply" && (
                <div className="pb-[14px]">
                  {applyLinks.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="block rounded-xl px-2 py-[10px] text-[16px] font-medium text-[#0a0a23] active:bg-gray-50"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <Link
          to={requestTo}
          className="mt-6 flex h-[52px] items-center justify-center rounded-2xl bg-amber-500 text-[17px] font-bold text-[#0a0a23]"
        >
          Services Request
        </Link>
      </div>
    </header>
  );
};

export default Navbar;