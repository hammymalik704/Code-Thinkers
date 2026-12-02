import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiCheck } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { LuSparkles, LuQuote, LuBuilding2, LuShieldCheck } from "react-icons/lu";

// Paste any image link in `avatar` (full https:// URL, or a path like "/images/me.webp")
const testimonials = [
  {
    name: "Michael Chen",
    role: "Lead Architect",
    company: "CloudNative",
    tag: "Serverless Cloud Migration",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    quote:
      "Their expertise in Kubernetes and AWS serverless architecture helped us reduce our cloud spend by 35% while improving system reliability and deployment times.",
  },
  {
    name: "Sarah Jenkins",
    role: "Head of Digital",
    company: "RetailEdge",
    tag: "Headless E-Commerce",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    quote:
      "The headless Shopify Plus storefront they built for us is lightning fast. Our conversion rates jumped 22% in the first month post launch. Absolute professionals.",
  },
  {
    name: "David Vance",
    role: "Chief Technology Officer",
    company: "FinTech ScaleUp",
    tag: "Payment Microservices",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    quote:
      "Code's Thinker delivered our payment processing microservices three weeks ahead of schedule. The code quality, architectural decisions, and communication were exceptional.",
  },
  {
    name: "Elena Rostova",
    role: "VP of Engineering",
    company: "HealthTech Systems",
    tag: "HIPAA SaaS Platform",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    quote:
      "From UX wireframes to deployment, Code's Thinker executed our HIPAA-compliant SaaS platform flawlessly. Their attention to security and scalability was highly impressive.",
  },
];

const stats = [
  { icon: FaStar, value: "4.9/5", label: "CLIENT SATISFACTION" },
  { icon: LuBuilding2, value: "50+", label: "ENTERPRISE PRODUCTS DELIVERED" },
  { icon: LuShieldCheck, value: "98%", label: "CLIENT RETENTION RATE" },
];

const Avatar = ({ name, src }) => {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="relative h-[49px] w-[49px] shrink-0">
      {failed || !src ? (
        <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-white bg-[#0c0b2a] text-[16px] font-bold text-white shadow-md">
          {initials}
        </div>
      ) : (
        <img
          src={src}
          alt={name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full rounded-full border-2 border-white object-cover shadow-md"
        />
      )}
      <span className="absolute -bottom-[2px] -right-[2px] flex h-[17px] w-[17px] items-center justify-center rounded-full border-2 border-white bg-green-500 text-white">
        <FiCheck size={9} strokeWidth={4} />
      </span>
    </div>
  );
};

const Testimonials = () => {
  const n = testimonials.length;
  const slides = [...testimonials, ...testimonials];

  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  const next = () => {
    setAnimate(true);
    setIndex((i) => i + 1);
  };

  const prev = () => {
    if (index === 0) {
      setAnimate(false);
      setIndex(n);
      setTimeout(() => {
        setAnimate(true);
        setIndex(n - 1);
      }, 30);
    } else {
      setAnimate(true);
      setIndex(index - 1);
    }
  };

  const handleEnd = (e) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    if (index >= n) {
      setAnimate(false);
      setIndex(index - n);
      setTimeout(() => setAnimate(true), 30);
    }
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="w-full bg-[#fafbfd] bg-[linear-gradient(rgba(10,10,35,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(10,10,35,0.035)_1px,transparent_1px)] bg-[size:43px_43px] pb-[54px] pt-[50px] lg:pt-[64px]">
      <div className="mx-auto w-full max-w-[1424px] px-5 sm:px-8">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center">
              <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
              <LuSparkles size={18} className="ml-[19px] text-amber-500" />
              <span className="ml-[9px] mr-[21px] text-[13px] font-semibold tracking-[0.25em] text-[#0a0a23]">
                CLIENT SUCCESS STORIES
              </span>
              <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
            </div>

            <h2 className="mt-5 text-[32px] font-bold leading-[40px] tracking-tight text-[#0a0a23] sm:text-[42px] sm:leading-[52px] lg:text-[50px] lg:leading-[63px]">
              Trusted by tech leaders &
              <br />
              engineering{" "}
              <span className="bg-gradient-to-r from-[#4b3a56] via-[#b8742f] to-amber-500 bg-clip-text text-transparent">
                teams
              </span>
            </h2>

            <p className="mt-4 max-w-[700px] text-[16px] leading-[28px] text-gray-600 sm:text-[19.5px] sm:leading-[33px]">
              Here is how we partner with CTOs, founders, and product teams to deliver high-impact
              software solutions.
            </p>
          </div>

          <div className="flex gap-[14px]">
            <button
              onClick={prev}
              className="flex h-[55px] w-[55px] items-center justify-center rounded-2xl border border-gray-200 bg-white text-[#0a0a23] shadow-[0_6px_18px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <FiChevronLeft size={22} />
            </button>
            <button
              onClick={next}
              className="flex h-[55px] w-[55px] items-center justify-center rounded-2xl border border-gray-200 bg-white text-[#0a0a23] shadow-[0_6px_18px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <FiChevronRight size={22} />
            </button>
          </div>
        </div>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="-my-5 mt-8 overflow-hidden py-5 lg:mt-[52px]"
        >
          <div
            onTransitionEnd={handleEnd}
            style={{
              "--i": index,
              transform: "translateX(calc(var(--i) * -1 * (100% + 33px) / var(--pv)))",
            }}
            className={`flex gap-[33px] [--pv:1] md:[--pv:2] lg:[--pv:3] ${animate ? "transition-transform duration-700 ease-in-out" : ""}`}
          >
            {slides.map((t, i) => (
              <div
                key={`${t.name}-${i}`}
                className="flex min-h-[372px] shrink-0 basis-full xl:h-[372px] flex-col rounded-[26px] border border-gray-100 bg-white px-6 pb-[26px] pt-[30px] sm:px-8 sm:pb-[30px] sm:pt-[38px] md:basis-[calc((100%-33px)/2)] lg:basis-[calc((100%-66px)/3)] shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-shadow duration-500 hover:shadow-[0_20px_44px_rgba(0,0,0,0.1)]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-1">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <FaStar key={s} size={17} className="text-amber-500" />
                    ))}
                  </div>
                  <LuQuote size={38} strokeWidth={1.5} className="-mt-2 text-gray-300" />
                </div>

                <span className="mt-[22px] flex h-[28px] w-fit items-center gap-[7px] rounded-lg bg-[#f3f4f8] px-3 text-[14px] font-semibold text-[#1e2140]">
                  <LuBuilding2 size={14} className="text-amber-500" />
                  {t.tag}
                </span>

                <p className="mt-[19px] text-[17px] leading-[27px] text-gray-600">{`"${t.quote}"`}</p>

                <div className="mt-auto flex items-center gap-[15px] border-t border-gray-100 pt-[22px]">
                  <Avatar name={t.name} src={t.avatar} />
                  <div>
                    <p className="text-[18px] font-bold leading-tight text-[#0a0a23]">{t.name}</p>
                    <p className="mt-0.5 text-[14.5px] text-gray-500">
                      {t.role} · <span className="font-semibold text-[#0a0a23]">{t.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-[19px] lg:mt-[56px]">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => {
                setAnimate(true);
                setIndex(i);
              }}
              className={`h-2 rounded-full transition-all duration-500 ${
                index % n === i ? "w-[27px] bg-amber-500" : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        <div className="mt-12 flex flex-col rounded-[26px] border border-gray-100 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)] lg:mt-[72px] lg:h-[135px] lg:flex-row">
          {stats.map((stat, i) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className={`relative flex flex-1 flex-col items-center justify-center px-4 py-6 text-center lg:py-0 ${
                  i < stats.length - 1
                    ? "border-b border-gray-100 lg:border-b-0 lg:after:absolute lg:after:right-0 lg:after:top-1/2 lg:after:h-[63px] lg:after:w-px lg:after:-translate-y-1/2 lg:after:bg-gray-200 lg:after:content-['']"
                    : ""
                }`}
              >
                <p className="text-[40px] font-bold leading-none text-[#0a0a23]">{stat.value}</p>
                <p className="mt-[14px] flex items-center justify-center gap-2 text-[13px] font-semibold tracking-[0.08em] text-gray-600 sm:text-[15px]">
                  <Icon size={17} className="text-amber-500" />
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;