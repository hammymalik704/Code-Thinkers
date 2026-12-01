import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { FaLinkedinIn, FaTwitter, FaGithub, FaRegEnvelope } from "react-icons/fa";
import { LuSparkles, LuMapPin, LuAward } from "react-icons/lu";

const AUTOPLAY_MS = 6000;

const socialIcons = {
  linkedin: FaLinkedinIn,
  twitter: FaTwitter,
  github: FaGithub,
  mail: FaRegEnvelope,
};

const leaders = [
  {
    name: "Mr. Waseem",
    role: "CEO & Founder",
    country: "United States",
    exp: "15+ Years Exp",
    photo: "/images/Waseem Malik COO.webp",
    text: "Visionary leader with 15+ years of experience in tech innovation. Leads cross functional teams to deliver scalable products and drives the company strategy with a focus on sustainable growth and technical excellence.",
    skills: ["React", "Next.js", "Node.js", "AWS", "Leadership"],
    milestones: ["Tech Innovator Award 2023", "Forbes 30 Under 30"],
    socials: ["linkedin", "twitter", "github", "mail"],
  },
  {
    name: "Mr. Sam",
    role: "Managing Director",
    country: "Manchester, UK",
    exp: "18+ Years Exp",
    photo: "/images/Sarmad_Director.webp",
    text: "Experienced Managing Director with a proven track record of corporate growth. Oversees business operations, partnerships and delivery, ensuring teams meet strategic goals while maintaining high client satisfaction.",
    skills: ["Executive Leadership", "Strategic Planning", "P&L Management", "Operations"],
    milestones: ["PhD in AI", "Google Developer Expert"],
    socials: ["linkedin", "github", "mail"],
  },
  {
    name: "Mr. Faheem",
    role: "COO & Co-Founder",
    country: "UK",
    exp: "9+ Years Exp",
    photo: "/images/Faheem Bilal_COO.webp",
    text: "Operations expert ensuring seamless execution of complex projects. Specializes in process optimization, resource planning and scaling delivery for enterprise clients.",
    skills: ["System Designs", "DevOps", "Kubernetes","Team Management","Agile"],
    milestones: ["Operational Excellence Award"],
    socials: ["linkedin", "mail"],
  },
  {
    name: "Nova",
    role: "HR Manager",
    country: "UK",
    exp: "8+ Years Exp",
    photo: "/images/hr.webp",
    text: "People-focused HR professional supporting recruitment, employee relations, and workplace culture. Drives talent programs, employee engagement initiatives and learning & development for a global workforce.",
    skills: ["Recruitment", "Employee Relations", "Onboarding", "Policy Development", "Talent Management"],
    milestones: ["People Operations Excellence", "Employee Engagement Award"],
    socials: ["linkedin", "mail"],
  },
  {
    name: "Mr. Shakeel",
    role: "General Manager",
    country: "UAE",
    exp: "10+ Years Exp",
    photo: "/images/MShakeel.webp",
    text: "Strategic leader driving operational excellence and customer satisfaction across regions. Aligns teams to deliver high quality services while improving operational efficiency.",
    skills: ["Strategic Planning", "Operations", "Leadership", "Agile", "Business Development"],
    milestones: ["GM of the Year 2022", "Customer Excellence Award"],
    socials: ["linkedin", "mail"],
  },
];

const SIZE = 642;
const R = SIZE / 2;

const spot = (i) => {
  const a = ((72 * i) * Math.PI) / 180;
  return { x: R + R * Math.sin(a), y: R - R * Math.cos(a) };
};

const Photo = ({ leader, className }) => {
  const [failed, setFailed] = useState(false);
  const initials = leader.name
    .replace("Mr. ", "")
    .split(" ")
    .map((n) => n[0])
    .join("");

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#1c1c45] to-[#05051a] font-bold text-white ${className}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={leader.photo}
      alt={leader.name}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
};

const LeaderModal = ({ leader, onClose }) => {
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
                <Photo leader={leader} className="h-full w-full object-top text-[52px]" />
              </div>
            </div>
            <span className="absolute bottom-[6px] right-[4px] h-[24px] w-[24px] rounded-full border-[3px] border-white bg-amber-500 shadow-md" />
          </div>

          <div className="flex-1">
            <h3 className="text-[28px] font-bold leading-tight tracking-tight text-[#05051a] sm:text-[38px]">
              {leader.name}
            </h3>
            <p className="mt-[6px] text-[16px] font-bold uppercase tracking-[0.1em] text-slate-500">
              {leader.role}
            </p>
            <p className="mt-[8px] text-[17px] text-slate-400">{leader.country}</p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 text-slate-500 transition-all duration-300 hover:rotate-90 hover:text-[#05051a] sm:static sm:self-center"
          >
            <FiX size={30} strokeWidth={1.2} />
          </button>
        </div>

        <p className="mt-[22px] text-[17px] leading-[29px] text-slate-700">{leader.text}</p>

        <div className="mt-[18px] flex flex-wrap gap-[9px]">
          {leader.skills.map((s) => (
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
          {leader.socials.map((s) => {
            const Icon = socialIcons[s];

            return (
              <a
                key={s}
                href="#"
                className="flex h-[37px] w-[37px] items-center justify-center rounded-lg bg-[#f1f3f7] text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#05051a] hover:text-white"
              >
                <Icon size={17} />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const Leadership = () => {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const [settled, setSettled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    const t = setTimeout(() => setSettled(true), 2000);
    return () => clearTimeout(t);
  }, [seen]);

  const next = () => setIndex((i) => (i + 1) % leaders.length);
  const paused = hovered || !inView || !settled || open;
  const l = leaders[index];

  return (
    <section
      ref={ref}
      className="w-full bg-gradient-to-b from-white to-[#f8f9fc] pb-[64px] pt-[50px] lg:pb-[90px] lg:pt-[60px]"
    >
      <div
        className={`mx-auto flex flex-col items-center px-5 text-center transition-all duration-700 ${
          seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="flex items-center">
          <span className="hidden h-px w-[45px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
          <LuSparkles size={16} className="ml-[14px] text-amber-500" />
          <span className="ml-[8px] mr-[14px] text-[12px] font-bold tracking-[0.3em] text-[#0a0a23]">
            EXECUTIVE LEADERSHIP
          </span>
          <span className="hidden h-px w-[45px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
        </div>

        <h2 className="mt-[16px] text-[32px] font-bold leading-[1.1] tracking-tight text-[#0a0a23] sm:text-[44px] lg:text-[58px]">
          The Minds Behind <span className="text-amber-500">Innovation</span>
        </h2>

        <p className="mt-[20px] max-w-[664px] text-[16px] leading-[28px] text-slate-500 sm:text-[19px] sm:leading-[32px]">
          A collective of passionate experts dedicated to transforming complex challenges into
          seamless digital experiences.
        </p>
      </div>

      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="mx-auto mt-14 flex w-full max-w-[1469px] flex-col items-center gap-10 px-5 sm:px-8 min-[83.75rem]:mt-[110px] min-[83.75rem]:flex-row min-[83.75rem]:gap-[89px]"
      >
        <div
          style={{ width: `calc(${SIZE}px * var(--s))`, height: `calc(${SIZE}px * var(--s))` }}
          className="relative shrink-0 [--s:0.42] min-[23.75rem]:[--s:0.5] sm:[--s:0.85] md:[--s:1]"
        >
        <div
          style={{ width: SIZE, height: SIZE }}
          className="absolute left-0 top-0 origin-top-left scale-[var(--s)]"
        >
          <div
            className={`absolute inset-0 rounded-full border border-gray-200/70 transition-all duration-1000 ease-out ${
              seen ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`}
          />
          <div
            className={`absolute inset-[79px] rounded-full border border-gray-200/60 transition-all delay-100 duration-1000 ease-out ${
              seen ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`}
          />
          <div
            className={`absolute inset-[160px] rounded-full border border-gray-100 transition-all delay-200 duration-1000 ease-out ${
              seen ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`}
          />
          <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-[40%] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.18)_0%,transparent_70%)]" />

          {leaders.map((p, i) => {
            const { x, y } = spot(i);
            const active = i === index;

            return (
              <button
                key={p.name + i}
                onClick={() => {
                  setIndex(i);
                  setOpen(true);
                }}
                aria-label={p.name}
                style={{
                  left: seen ? x : R,
                  top: seen ? y : R,
                  transitionDelay: settled ? "0ms" : `${500 + i * 130}ms`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-white shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 ${
                  seen ? "opacity-100" : "scale-[0.3] opacity-0"
                } ${
                  active
                    ? "h-[86px] w-[86px] border-[3px] border-amber-500"
                    : "h-[66px] w-[66px] border-[3px] border-white"
                }`}
              >
                <Photo leader={p} className="h-full w-full text-[18px]" />
              </button>
            );
          })}

          <div
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all delay-300 duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              seen ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`}
          >
            <button
              key={index}
              onClick={() => setOpen(true)}
              aria-label={`Open ${l.name}`}
              className="block animate-[storyfade_0.6s_ease-out_both] cursor-pointer rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-600 p-[4px] shadow-[0_30px_70px_rgba(245,158,11,0.35)] transition-transform duration-500 hover:scale-[1.03]"
            >
              <span className="block rounded-full border-[4px] border-white">
                <Photo leader={l} className="h-[236px] w-[236px] rounded-full text-[64px]" />
              </span>
            </button>
          </div>
        </div>
        </div>

        <div
          className={`w-full max-w-[674px] shrink-0 transition-all delay-[1000ms] duration-[900ms] ease-out min-[83.75rem]:w-[674px] ${
            seen ? "translate-x-0 opacity-100" : "translate-x-16 opacity-0"
          }`}
        >
          <div className="relative overflow-hidden rounded-[36px] bg-[#fdfcfa] shadow-[0_30px_80px_rgba(10,10,35,0.08)]">
            <div className="absolute inset-x-0 top-0 h-[4px] bg-amber-500/10">
              <div
                key={index}
                onAnimationEnd={next}
                style={{
                  animationDuration: `${AUTOPLAY_MS}ms`,
                  animationPlayState: paused ? "paused" : "running",
                }}
                className="h-full w-full origin-left animate-[storybar_6s_linear_forwards] bg-gradient-to-r from-amber-900 via-amber-600 to-amber-500"
              />
            </div>

            <div
              key={index}
              className="animate-[storyfade_0.6s_ease-out_both] px-6 pb-8 pt-8 sm:px-[53px] sm:pb-[50px] sm:pt-[55px]"
            >
              <span className="block h-[5px] w-[107px] rounded-full bg-amber-500" />

              <h3 className="mt-[22px] text-[34px] font-bold leading-none tracking-tight text-[#05051a] sm:text-[50px]">
                {l.name}
              </h3>

              <div className="mt-[22px] flex flex-wrap items-center gap-x-[22px] gap-y-[12px]">
                <span className="flex h-[42px] items-center rounded-full bg-[#05051a] px-[20px] text-[14px] font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#05051a]/25">
                  {l.role}
                </span>
                <span className="flex items-center gap-[8px] text-[16px] font-bold uppercase tracking-wide text-slate-500">
                  <LuMapPin size={17} className="text-amber-500" />
                  {l.country}
                </span>
                <span className="flex items-center gap-[10px] text-[16px] font-bold uppercase tracking-wide text-slate-500">
                  <span className="h-[8px] w-[8px] rounded-full bg-amber-500" />
                  {l.exp}
                </span>
              </div>

              <p className="mt-[24px] text-[16px] leading-[28px] text-slate-500 sm:text-[20px] sm:leading-[36px]">{l.text}</p>

              <p className="mt-[30px] flex items-center gap-[8px] text-[14px] font-bold uppercase tracking-[0.15em] text-slate-400">
                <LuAward size={15} className="text-amber-500" />
                Leadership Expertise
              </p>
              <div className="mt-[14px] flex flex-wrap gap-[14px]">
                {l.skills.map((s) => (
                  <span
                    key={s}
                    className="flex h-[42px] items-center rounded-xl border border-gray-100 bg-[#f6f8fb] px-[18px] text-[16px] font-semibold text-[#0a0a23] transition-colors duration-300 hover:bg-amber-50"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <p className="mt-[28px] flex items-center gap-[8px] text-[14px] font-bold uppercase tracking-[0.15em] text-slate-400">
                <LuAward size={15} className="text-amber-500" />
                Key Milestones
              </p>
              <div className="mt-[14px] flex flex-wrap gap-[14px]">
                {l.milestones.map((m) => (
                  <span
                    key={m}
                    className="flex h-[42px] items-center gap-[8px] rounded-full border border-gray-100 bg-white px-[16px] text-[16px] font-semibold text-[#0a0a23] shadow-sm"
                  >
                    <span className="text-[17px]">🏆</span>
                    {m}
                  </span>
                ))}
              </div>

              <div className="mt-[34px] flex gap-[14px] border-t border-gray-100 pt-[26px]">
                {l.socials.map((s) => {
                  const Icon = socialIcons[s];

                  return (
                    <a
                      key={s}
                      href="#"
                      className="flex h-[47px] w-[47px] items-center justify-center rounded-xl bg-[#f1f3f7] text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:bg-[#05051a] hover:text-white"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-[8px] lg:mt-[50px]">
            {leaders.map((p, i) => (
              <button
                key={p.name + i}
                onClick={() => setIndex(i)}
                aria-label={`Show ${p.name}`}
                className={`h-[10px] rounded-full transition-all duration-500 ${
                  i === index ? "w-[55px] bg-[#05051a]" : "w-[10px] bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {open && <LeaderModal leader={l} onClose={() => setOpen(false)} />}
    </section>
  );
};

export default Leadership;