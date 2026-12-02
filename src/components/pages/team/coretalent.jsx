import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiMail, FiX } from "react-icons/fi";
import { FaLinkedin, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { LuSparkles, LuMapPin, LuAward } from "react-icons/lu";

const members = [
  {
    name: "Mughees Ur Rehman",
    role: "Senior Software Engineer",
    country: "Pakistan",
    photo: "/images/Mughees_Ur_Rehman.webp",
    text: "Full Stack Engineer building scalable end to end applications with clean architecture and solid delivery practices. Comfortable across frontend, backend, and deployment workflows.",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB"],
  },
  {
    name: "Sadiq Hussain",
    role: "Team Leader Full Stack Engineer",
    country: "Pakistan",
    photo: "/images/Sadiq_Hussain_Full-Satack-Developer.webp",
    text: "Dynamic Full Stack Engineer with deep expertise in building scalable web applications and microservices. Leads architecture and mentors engineers across delivery teams.",
    skills: ["DevOps", "AWS", "Problem Solving", "Team Management"],
  },
  {
    name: "Ayaz Aslam",
    role: "Senior App Developer",
    country: "Pakistan",
    photo: "/images/ayaz aslam.webp",
    text: "Senior App Developer building high quality mobile applications for iOS and Android. Experienced in cross-platform development with a focus on performance and polished UX.",
    skills: ["React Native", "Flutter", "iOS", "Android"],
  },
  {
    name: "M Abdullah",
    role: "Mobile Application Developer",
    country: "Pakistan",
    photo: "/images/AbdullahFlutter.webp",
    text: "Cross platform mobile expert building beautiful, performant apps with a strong focus on UX and battery/network efficiency. Experienced with modern mobile tooling and release pipelines.",
    skills: ["iOS", "Flutter", "Android", "Problem Solving"],
  },
  {
    name: "Zahid Hussain",
    role: "Digital Marketer",
    country: "Pakistan",
    photo: "/images/zahid.webp",
    text: "Digital marketing strategist driving brand growth through data driven campaigns, paid media and SEO. Builds measurable funnels that increase leads and conversions.",
    skills: ["SEO", "Content Marketing", "Social Media Management", "Analytics"],
  },
  {
    name: "James Thornton",
    role: "DevOps Engineer",
    country: "Manchester, UK",
    photo: "https://i.pinimg.com/1200x/6b/94/30/6b9430c1c6b6041e8008f301e813028a.jpg",
    text: "DevOps Engineer focused on CI/CD pipelines, cloud infrastructure, and reliable deployments. Builds secure, automated environments that keep products fast and stable.",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    name: "Jahanzaib Mahar",
    role: "Web Developer",
    country: "Manchester, UK",
    photo: "/images/Jahanzaib_Frontend.webp",
    text: "Web Developer with a passion for creating modern, responsive websites and applications. Skilled in various programming languages and frameworks.",
    skills: ["JavaScript", "React", "Node.js", "Python"],
  },
  {
    name: "Alicia Hartley",
    role: "AI Automation Expert",
    country: "Manchester, UK",
    photo: "https://i.pinimg.com/736x/1c/88/70/1c887069fec338e0ff5285bd5cbe7511.jpg",
    text: "AI Automation Expert building intelligent workflows that remove repetitive work and speed up operations. Combines AI tools, integrations, and automation platforms to deliver results.",
    skills: ["AI Automation", "Python", "n8n", "Zapier"],
  },
  {
    name: "Kinz Ul Iman",
    role: "Mobile Application Developer",
    country: "Pakistan",
    photo: "/images/kinzul.webp",
    text: "Mobile Application Developer building smooth, user friendly apps for iOS and Android. Focused on clean UI, performance, and reliable cross-platform delivery.",
    skills: ["React Native", "Flutter", "iOS", "Android"],
  },
  {
    name: "Zahra Nazeer",
    role: "Full Stack Developer",
    country: "Pakistan",
    photo: "/images/Zahra_Nazeer.webp",
    text: "Full Stack Developer focused on building clean, scalable web applications from frontend to backend. Delivers reliable features with strong attention to quality.",
    skills: ["React", "Next.js", "TypeScript", "Node.js"],
  },
  {
    name: "Irsa Hijab",
    role: "Full Stack Developer",
    country: "Pakistan",
    photo: "/images/Irsa_Hijab.webp",
    text: "Full Stack Developer crafting responsive, high performance applications across the stack. Enjoys solving product problems with practical engineering.",
    skills: ["React", "Next.js", "JavaScript", "Node.js"],
  },
  {
    name: "Kiran Saif",
    role: "WordPress Developer",
    country: "Pakistan",
    photo: "/images/Kiran_Saif_wordpress.webp",
    text: "Experienced WordPress developer creating custom themes, plugins and performant CMS experiences. Skilled at optimizing WP for SEO, speed and security.",
    skills: ["WordPress", "PHP", "JavaScript", "CSS"],
  },
];

const rows = [0, 1, 2, 3].map((r) => members.slice(r * 3, r * 3 + 3));

const initialsOf = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

const CardPhoto = ({ m }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1c1c45] to-[#05051a] text-[80px] font-bold text-white/80">
        {initialsOf(m.name)}
      </div>
    );
  }

  return (
    <img
      src={m.photo}
      alt={m.name}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
    />
  );
};

const Line = ({ pos }) => (
  <span className={`absolute inset-x-0 ${pos} z-10 h-[6px] bg-[#12122f]`}>
    <span className="absolute left-0 top-0 h-full w-0 bg-gradient-to-r from-amber-900 via-amber-600 to-amber-500 transition-[width] duration-700 ease-out group-hover:w-full" />
  </span>
);

const TalentModal = ({ m, onClose }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex animate-[modalfade_0.25s_ease-out_both] items-center justify-center bg-black/55 px-4 py-6 backdrop-blur-[2px] sm:px-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-full w-[859px] max-w-full animate-[modalpop_0.35s_ease-out_both] overflow-y-auto rounded-[28px] bg-white p-6 sm:p-[36px] shadow-[0_40px_100px_rgba(0,0,0,0.35)]"
      >
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:gap-[40px] sm:text-left">
          <div className="relative h-[130px] w-[130px] shrink-0 sm:h-[175px] sm:w-[175px]">
            <div className="h-full w-full rounded-full bg-gradient-to-br from-amber-400 via-amber-500 to-amber-800 p-[6px]">
              <div className="h-full w-full overflow-hidden rounded-full border-[4px] border-white">
                {failed ? (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1c1c45] to-[#05051a] text-[52px] font-bold text-white">
                    {initialsOf(m.name)}
                  </div>
                ) : (
                  <img
                    src={m.photo}
                    alt={m.name}
                    onError={() => setFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>
            </div>
            <span className="absolute bottom-[6px] right-[4px] h-[24px] w-[24px] rounded-full border-[3px] border-white bg-amber-500 shadow-md" />
          </div>

          <div className="flex-1">
            <h3 className="text-[28px] font-bold leading-tight tracking-tight text-[#05051a] sm:text-[38px]">
              {m.name}
            </h3>
            <p className="mt-[6px] text-[16px] font-bold uppercase tracking-[0.1em] text-slate-500">
              {m.role}
            </p>
            <p className="mt-[8px] text-[17px] text-slate-400">{m.country}</p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 text-slate-500 transition-all duration-300 hover:rotate-90 hover:text-[#05051a] sm:static sm:self-center"
          >
            <FiX size={30} strokeWidth={1.2} />
          </button>
        </div>

        <p className="mt-[22px] text-[17px] leading-[29px] text-slate-700">{m.text}</p>

        <div className="mt-[18px] flex flex-wrap gap-[9px]">
          {m.skills.map((s) => (
            <span
              key={s}
              className="flex h-[37px] items-center rounded-lg border border-gray-100 bg-[#f7f8fb] px-[15px] text-[15px] text-slate-600"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="mt-[22px] flex flex-wrap items-center gap-[12px]">
          <Link
            to="/contact"
            onClick={onClose}
            className="flex h-[44px] items-center rounded-xl bg-[#05051a] px-[18px] text-[17px] font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1c1c45]"
          >
            Contact
          </Link>
          <a
            href="#"
            className="flex h-[37px] w-[37px] items-center justify-center rounded-lg bg-[#f1f3f7] text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#05051a] hover:text-white"
          >
            <FaLinkedinIn size={17} />
          </a>
          <a
            href="#"
            className="flex h-[37px] w-[37px] items-center justify-center rounded-lg bg-[#f1f3f7] text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#05051a] hover:text-white"
          >
            <FaGithub size={17} />
          </a>
        </div>
      </div>
    </div>
  );
};

const fromX = [
  "lg:[--from-x:385px] min-[90rem]:[--from-x:492px]",
  "",
  "lg:[--from-x:-385px] min-[90rem]:[--from-x:-492px]",
];

const TalentCard = ({ m, col, seen, onOpen }) => {
  return (
    <div
      style={{ animationDelay: `${col * 120}ms` }}
      className={`h-full ${fromX[col]} ${seen ? "animate-[cardemit_0.9s_ease-out_both]" : "opacity-0"}`}
    >
      <div
        onClick={() => onOpen(m)}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_10px_40px_rgba(10,10,35,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(10,10,35,0.14)]"
      >
        <div className="relative h-[357px] shrink-0 overflow-hidden">
          <CardPhoto m={m} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05051a]/80 via-transparent to-[#05051a]/10" />
          <Line pos="top-0" />
          <Line pos="bottom-0" />

          <span className="absolute bottom-[19px] left-[19px] z-20 flex min-h-[32px] max-w-[calc(100%-38px)] items-center rounded-full py-1 leading-tight border border-white/20 bg-[#0a0a26]/80 px-[14px] text-[13px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-md">
            {m.role}
          </span>
        </div>

        <div className="flex flex-1 flex-col px-6 pb-6 pt-6 sm:px-[32px] sm:pb-[32px] sm:pt-[28px]">
          <h3 className="text-[30px] font-bold leading-tight tracking-tight text-[#05051a]">
            {m.name}
          </h3>

          <div className="mt-[14px] flex flex-wrap items-center gap-x-[14px] gap-y-2">
            <span className="flex h-[30px] items-center rounded-lg border border-gray-200 bg-[#f3f4f8] px-[12px] text-[14px] font-semibold text-[#0a0a23] transition-all duration-300 group-hover:border-[#05051a] group-hover:bg-[#05051a] group-hover:text-white">
              {m.role}
            </span>
            <span className="flex items-center gap-[7px] text-[16px] text-slate-400">
              <LuMapPin size={17} className="text-[#0a0a23]" />
              {m.country}
            </span>
          </div>

          <p className="mt-[22px] line-clamp-3 text-[16px] leading-[29px] text-slate-500">
            {m.text}
          </p>

          <div className="mt-[22px] flex flex-wrap gap-[9px]">
            {m.skills.slice(0, 4).map((s) => (
              <span
                key={s}
                className="flex h-[33px] items-center rounded-lg border border-gray-200 bg-[#f7f8fa] px-[14px] text-[14px] font-semibold text-[#0a0a23]"
              >
                {s}
              </span>
            ))}
          </div>

          <p className="mt-[28px] flex items-center gap-[8px] text-[14px] font-bold uppercase tracking-[0.15em] text-slate-400">
            <LuAward size={15} className="text-[#0a0a23]" />
            Key Milestones
          </p>
          <div className="min-h-[62px] flex-1" />

          <div className="flex items-center justify-between border-t border-gray-100 pt-[24px]">
            <div className="flex gap-[11px]">
              <a
                href="#"
                onClick={(e) => e.stopPropagation()}
                className="group/in flex h-[44px] w-[44px] items-center justify-center rounded-xl border border-gray-100 bg-white text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#05051a] hover:bg-[#05051a] hover:text-white"
              >
                <FaLinkedinIn size={18} className="group-hover/in:hidden" />
                <FaLinkedin size={22} className="hidden group-hover/in:block" />
              </a>
              <a
                href="#"
                onClick={(e) => e.stopPropagation()}
                className="flex h-[44px] w-[44px] items-center justify-center rounded-xl border border-gray-100 bg-white text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#05051a] hover:text-white"
              >
                <FaGithub size={18} />
              </a>
            </div>

            <Link
              to="/contact"
              onClick={(e) => e.stopPropagation()}
              className="flex h-[44px] items-center gap-[9px] rounded-xl bg-[#05051a] px-[20px] text-[15px] font-bold uppercase tracking-wide text-white transition-all duration-300 hover:bg-[#1c1c45]"
            >
              <FiMail size={18} />
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const TalentRow = ({ items, onOpen }) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-[47px] lg:gap-y-0"
    >
      {items.map((m, c) => (
        <TalentCard key={m.name} m={m} col={c} seen={seen} onOpen={onOpen} />
      ))}
    </div>
  );
};

const CoreTalent = () => {
  const headRef = useRef(null);
  const [seen, setSeen] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const el = headRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full bg-[#fafbfd] pb-[72px] pt-[56px] lg:pb-[100px] lg:pt-[70px]">
      <div
        ref={headRef}
        className={`mx-auto flex flex-col items-center px-5 text-center transition-all duration-700 ${
          seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="flex items-center">
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
          <LuSparkles size={18} className="ml-[14px] text-amber-500" />
          <span className="ml-[8px] mr-[14px] text-[13px] font-bold tracking-[0.3em] text-[#0a0a23]">
            CORE TALENT
          </span>
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
        </div>

        <h2 className="mt-[18px] text-[32px] font-bold leading-[1.1] tracking-tight text-[#05051a] sm:text-[44px] lg:text-[56px]">
          Our Engineering & Creative Force
        </h2>

        <p className="mt-[20px] max-w-[720px] text-[16px] leading-[26px] text-slate-500 sm:text-[20px] sm:leading-[31px]">
          Meet the specialists, engineers, and designers who craft, scale, and deliver digital
          solutions.
        </p>
      </div>

      <div className="mx-auto mt-12 flex w-full max-w-[1494px] flex-col gap-y-10 px-5 sm:px-8 lg:mt-[80px] lg:gap-y-[55px]">
        {rows.map((items, r) => (
          <TalentRow key={r} items={items} onOpen={setSelected} />
        ))}
      </div>

      {selected && <TalentModal m={selected} onClose={() => setSelected(null)} />}
    </section>
  );
};

export default CoreTalent;