import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const tabs = ["All", "Website Development", "App", "WordPress", "Shopify", "UI/UX", "SEO"];

const labels = ["Home Page", "Key Features", "Dashboard", "Contact"];

const shots = (slug) => [1, 2, 3, 4].map((n) => `/images/projects/${slug}-${n}.webp`);

const projects = [
  {
    id: 1,
    title: "Akoya Deluxe Cleaning",
    category: "Website Development",
    text: "User-friendly, modern design showcasing top resources for managing overtime.",
    colors: ["#8a6a2f", "#2a1f12"],
    url: "#",
    images: [
      "/images/lundary1.webp",
      "/images/lundary2.webp",
      "/images/lundary3.webp",
      "/images/lundary4.webp",
    ],
  },
  {
    id: 2,
    title: "Eduport Education Course & LMS",
    category: "Website Development",
    text: "A modern education and learning management website designed for online courses, training centers, academies, schools, colleges and universities. The website features multiple course layouts, instructor and student dashboards, course details, pricing plans, admission forms, authentication pages, blogs and responsive educational interfaces. Built with Next.js and React for a fast and scalable learning platform experience.",
    colors: ["#1f3b57", "#0e1d2e"],
    url: "#",
    images: [
      "/images/edu1.webp",
      "/images/edu2.webp",
      "/images/edu3.webp",
      "/images/edu4.webp",
    ],
  },
  {
    id: 3,
    title: "Link Way Rides Platform",
    category: "App",
    text: "A streamlined ride-booking website that connects users with reliable drivers, enhances bookings and ride management.",
    colors: ["#2a2a2a", "#0b0b0b"],
    url: "#",
    images: [
      "/images/home.webp",
      "/images/service.webp",
      "/images/about.webp",
      "/images/contact.webp",
    ],
  },
  {
    id: 4,
    title: "Tamakon Comprehensive School",
    category: "WordPress",
    text: "Tamakon School offers specialized education and rehabilitation for students with diverse abilities across all academic levels.",
    colors: ["#1e3a8a", "#0f1d4a"],
    url: "#",
    images: [
      "/images/thome.webp",
      "/images/tcontact.webp",
      "/images/partner.webp",
      "/images/tamakon.webp",
    ],
  },
  {
    id: 5,
    title: "Ferm Living Accessories",
    category: "Shopify",
    text: "A modern e-commerce accessories collection featuring beautifully designed home décor, including mirrors, vases, plant pots, candle holders, candles, storage solutions, bags, baskets and wallpaper. The website combines a clean Scandinavian aesthetic with elegant product presentation and a smooth shopping experience.",
    colors: ["#8a3b22", "#2b1a14"],
    url: "#",
    images: [
      "/images/ferm1.webp",
      "/images/ferm2.webp",
      "/images/ferm3.webp",
      "/images/ferm4.webp",
    ],
  },
  {
    id: 6,
    title: "FitPulse Fitness Tracker",
    category: "App",
    text: "A cross platform fitness app with guided workout plans, live progress tracking and wearable sync, built with Flutter for iOS and Android.",
    colors: ["#059669", "#0f766e"],
    url: "#",
  },
  {
    id: 7,
    title: "Nova Legal Partners",
    category: "WordPress",
    text: "A professional law firm website with practice area pages, attorney profiles, case studies and an online consultation booking system.",
    colors: ["#334155", "#4338ca"],
    url: "#",
  },
  {
    id: 8,
    title: "Urban Kicks Store",
    category: "Shopify",
    text: "A high converting sneaker store with a fast storefront, size guides, wishlists, product filters and a one page checkout.",
    colors: ["#e11d48", "#f97316"],
    url: "#",
  },
  {
    id: 9,
    title: "FinTrack Dashboard",
    category: "UI/UX",
    text: "A clean analytics dashboard and design system for a fintech startup, covering user research, wireframes, interactive prototypes and developer handoff.",
    colors: ["#7c3aed", "#2563eb"],
    url: "#",
  },
  {
    id: 10,
    title: "GreenLeaf Organics SEO",
    category: "SEO",
    text: "A full SEO campaign that grew organic traffic by 180% through technical fixes, content strategy and local search optimization.",
    colors: ["#65a30d", "#15803d"],
    url: "#",
  },
  {
    id: 11,
    title: "MediCare Booking App",
    category: "App",
    text: "A patient appointment and teleconsultation app with secure video calls, digital prescriptions and automatic reminders.",
    colors: ["#0284c7", "#06b6d4"],
    url: "#",
  },
  {
    id: 12,
    title: "Craftly Marketplace",
    category: "Website Development",
    text: "A multi vendor marketplace for handmade products with vendor dashboards, secure payments, reviews and live order tracking, built on Next.js.",
    colors: ["#d97706", "#b91c1c"],
    url: "#",
  },
  {
    id: 13,
    title: "Wellness App UX Redesign",
    category: "UI/UX",
    text: "A complete UX redesign of a meditation and wellness app, improving onboarding, navigation and retention through user testing.",
    colors: ["#db2777", "#7c3aed"],
    url: "#",
  },
  {
    id: 14,
    title: "Atlas Travel SEO Growth",
    category: "SEO",
    text: "Search strategy for a travel agency that doubled qualified leads with destination landing pages, schema markup and link building.",
    colors: ["#0891b2", "#1e40af"],
    url: "#",
  },
];

const Shot = ({ project, n, small }) => {
  const src = project.images?.[n];
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        style={{
          background: `linear-gradient(${120 + n * 40}deg, ${project.colors[0]}, ${project.colors[1]})`,
        }}
        className="flex h-full w-full flex-col items-center justify-center text-center"
      >
        {!small && (
          <>
            <p className="px-6 text-[24px] font-bold leading-tight text-white sm:px-10 sm:text-[34px]">{project.title}</p>
            <p className="mt-2 text-[14px] font-semibold tracking-[0.2em] text-white/75">
              {labels[n].toUpperCase()}
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={project.title}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top"
    />
  );
};

const ProjectCard = ({ project, order }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setActive((p) => (p + 1) % 4), 4000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      style={{ animationDelay: `${order * 90}ms` }}
      className="flex min-h-[331px] animate-[pop_0.5s_ease-out_both] flex-col overflow-hidden rounded-[28px] lg:flex-row bg-white shadow-[0_10px_40px_rgba(0,0,0,0.07)] transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
    >
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="group relative h-[240px] w-full shrink-0 self-start overflow-hidden sm:h-[330px] lg:h-[331px] lg:w-[48%] xl:w-[685px]"
      >
        {[0, 1, 2, 3].map((n) => (
          <div
            key={n}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              active === n ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
          >
            <Shot project={project} n={n} />
          </div>
        ))}

        <button
          onClick={() => setActive((p) => (p + 3) % 4)}
          className="absolute left-2 top-1/2 flex h-[31px] w-[31px] -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white opacity-0 backdrop-blur-sm transition-all duration-300 hover:bg-black/60 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <FiChevronLeft size={18} />
        </button>
        <button
          onClick={() => setActive((p) => (p + 1) % 4)}
          className="absolute right-2 top-1/2 flex h-[31px] w-[31px] -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white opacity-0 backdrop-blur-sm transition-all duration-300 hover:bg-black/60 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <FiChevronRight size={18} />
        </button>

        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-[7px]">
          {[0, 1, 2, 3].map((n) => (
            <button
              key={n}
              onClick={() => setActive(n)}
              className={`h-[7px] rounded-full transition-all duration-500 ${
                active === n ? "w-[14px] bg-amber-500" : "w-[7px] bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 px-5 pb-6 pt-6 sm:px-6 lg:pb-[34px] lg:pl-9 lg:pr-4">
        <h3 className="text-[24px] font-bold leading-tight tracking-tight text-[#0a0a23]">
          {project.title}
        </h3>
        <p className="mt-[9px] text-[16px] leading-[25px] text-gray-600 sm:text-[18px] sm:leading-[27px]">{project.text}</p>

        <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-[14px] lg:mt-[23px] lg:flex">
          {[0, 1, 2, 3].map((n) => (
            <button
              key={n}
              onClick={() => setActive(n)}
              className={`aspect-[107/105] w-full overflow-hidden rounded-xl border-[3px] transition-all duration-300 lg:aspect-auto lg:h-[105px] lg:w-[107px] ${
                active === n
                  ? "border-amber-500"
                  : "border-transparent opacity-90 hover:-translate-y-0.5 hover:opacity-100"
              }`}
            >
              <Shot project={project} n={n} small />
            </button>
          ))}
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="mt-[27px] inline-flex h-[49px] items-center rounded-2xl bg-[#05051a] px-[18px] text-[20px] font-bold tracking-tight text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1c1c45]"
        >
          View Project
        </a>
      </div>
    </div>
  );
};

const ProjectsList = () => {
  const [filter, setFilter] = useState("All");
  const [count, setCount] = useState(5);

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const shown = filtered.slice(0, count);

  return (
    <section className="w-full bg-white pb-[19px] pt-[92px] lg:pt-[107px]">
      <div className="flex justify-center">
        <span className="flex h-[33px] items-center gap-[10px] rounded-full border border-gray-200 bg-white px-5 text-[13px] font-bold tracking-[0.22em] text-[#0a0a23] shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          OUR PROJECTS
        </span>
      </div>

      <h1 className="mt-[18px] text-center text-[34px] font-bold leading-[40px] tracking-tight text-[#0a0a23] sm:text-[44px] sm:leading-[50px] lg:text-[52px] lg:leading-[57px]">
        View <span className="text-amber-500">Our</span> Projects
      </h1>

      <div className="mt-[33px] flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:flex-wrap sm:pb-0 sm:justify-center sm:overflow-visible lg:gap-[18px] [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setFilter(tab);
              setCount(5);
            }}
            className={`h-[46px] shrink-0 whitespace-nowrap rounded-2xl px-[14px] text-[16px] font-semibold transition-all duration-300 sm:h-[54px] sm:text-[20px] ${
              filter === tab
                ? "bg-[#05051a] text-white shadow-lg"
                : "bg-[#f3f4f8] text-[#0a0a23] hover:bg-[#e8eaf2]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 flex w-full max-w-[1454px] flex-col gap-6 px-5 sm:px-8 lg:mt-[45px] lg:gap-[36px]">
        {shown.map((project, i) => (
          <ProjectCard key={`${filter}-${project.id}`} project={project} order={i % 3} />
        ))}
      </div>

      {count < filtered.length && (
        <div className="mt-9 flex justify-center">
          <button
            onClick={() => setCount((c) => c + 3)}
            className="flex h-[53px] items-center justify-center rounded-2xl bg-[#05051a] px-[27px] text-[19px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1c1c45]"
          >
            Explore More
          </button>
        </div>
      )}
    </section>
  );
};

export default ProjectsList;