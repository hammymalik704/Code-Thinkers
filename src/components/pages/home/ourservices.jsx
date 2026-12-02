import { useState } from "react";
import { Link } from "react-router-dom";
import {
  SiAndroid,
  SiAngular,
  SiDart,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiFirefox,
  SiFirefoxbrowser,
  SiFlutter,
  SiGithub,
  SiGooglechrome,
  SiGooglecloud,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiKeras,
  SiKotlin,
  SiKubernetes,
  SiLaravel,
  SiLinux,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiSwift,
  SiTensorflow,
  SiTerraform,
  SiTypescript,
  SiVuedotjs,
  SiWebpack,
} from "react-icons/si";
import { FiCheckCircle } from "react-icons/fi";
import {
  LuSparkles,
  LuCode,
  LuSmartphone,
  LuCloud,
  LuLayers,
  LuDatabase,
  LuBrain,
  LuArrowRight,
  LuBriefcase,
  LuTrendingUp,
  LuClock,
} from "react-icons/lu";

const tabs = ["All", "Web", "Mobile", "DevOps", "Data", "AI"];

const services = [
  {
    category: "Web",
    icon: LuCode,
    title: "Web Development",
    text: "Modern, scalable web applications built with cutting-edge technologies for exceptional user experiences.",
    steps: ["Requirement Gathering & Planning", "Design & Development", "Testing & Optimization"],
    techs: [
      ["SiNodedotjs", "#539E43"],
      ["SiDjango", "#0C4B33"],
      ["SiLaravel", "#FF2D20"],
      ["SiReact", "#61DAFB"],
      ["SiNextdotjs", "#000000"],
      ["SiVuedotjs", "#4FC08D"],
      ["SiAngular", "#DD0031"],
      ["SiTypescript", "#3178C6"],
    ],
  },
  {
    category: "Mobile",
    icon: LuSmartphone,
    title: "Mobile App Development",
    text: "Native and cross platform mobile experiences that deliver exceptional performance and user engagement.",
    steps: ["Conceptualization & Design", "Development", "Testing & Optimization"],
    techs: [
      ["SiFirebase", "#FFCA28"],
      ["SiDart", "#0175C2"],
      ["SiFlutter", "#02569B"],
      ["SiReact", "#61DAFB"],
      ["SiAndroid", "#3DDC84"],
      ["SiKotlin", "#7F52FF"],
      ["SiSwift", "#F05138"],
    ],
  },
  {
    category: "DevOps",
    icon: LuCloud,
    title: "DevOps Services",
    text: "Automated, efficient, and scalable infrastructure solutions for modern application deployment.",
    steps: ["CI/CD Pipelines Setup", "Infrastructure as Code (IaC)", "Monitoring & Alerting"],
    techs: [
      ["SiTerraform", "#7B42BC"],
      ["SiJenkins", "#D24939"],
      ["SiGithub", "#181717"],
      ["SiLinux", "#000000"],
      ["SiDocker", "#2496ED"],
      ["SiKubernetes", "#326CE5"],
    ],
  },
  {
    category: "DevOps",
    icon: LuCloud,
    title: "Cloud Architecture",
    text: "Scalable, secure, and cost-optimized cloud solutions for modern enterprises.",
    steps: ["Cloud Strategy", "Architecture Design", "Migration & Optimization"],
    techs: [
      ["SiKubernetes", "#326CE5"],
      ["SiTerraform", "#7B42BC"],
      ["SiDocker", "#2496ED"],
      ["SiGooglecloud", "#4285F4"],
    ],
  },
  {
    category: "Web",
    icon: LuLayers,
    title: "Browser Extensions",
    text: "Powerful browser extensions that enhance productivity and streamline workflows.",
    steps: ["Requirement Analysis", "Development", "Testing & Publishing"],
    techs: [
      ["SiGooglechrome", "#4285F4"],
      ["SiFirefoxbrowser|SiFirefox", "#FF7139"],
      ["SiJavascript", "#F7DF1E"],
      ["SiTypescript", "#3178C6"],
      ["SiWebpack", "#8DD6F9"],
      ["SiHtml5", "#E34F26"],
    ],
  },
  {
    category: "Data",
    icon: LuDatabase,
    title: "Data Science",
    text: "Transform raw data into actionable insights with advanced analytics and machine learning.",
    steps: ["Data Collection", "Data Preprocessing", "Model Training & Deployment"],
    techs: [
      ["SiPython", "#3776AB"],
      ["SiPandas", "#150458"],
      ["SiNumpy", "#013243"],
      ["SiPytorch", "#EE4C2C"],
      ["SiTensorflow", "#FF6F00"],
      ["SiScikitlearn", "#F7931E"],
      ["SiPostgresql", "#4169E1"],
    ],
  },
  {
    category: "AI",
    icon: LuBrain,
    title: "Generative AI",
    text: "Cutting-edge AI solutions that automate creativity and enhance decision-making.",
    steps: ["Model Fine-tuning", "Prompt Engineering", "Custom LLM Development"],
    techs: [
      ["SiPytorch", "#EE4C2C"],
      ["SiTensorflow", "#FF6F00"],
      ["SiKeras", "#D00000"],
      ["SiFastapi", "#009688"],
      ["SiPython", "#3776AB"],
    ],
  },
];

const stats = [
  { icon: LuBriefcase, value: "500+", label: "PROJECTS COMPLETED" },
  { icon: LuTrendingUp, value: "98%", label: "CLIENT SATISFACTION" },
  { icon: LuLayers, value: "12+", label: "INDUSTRIES SERVED" },
  { icon: LuClock, value: "24/7", label: "SUPPORT AVAILABLE" },
];

const siIcons = {
  SiAndroid,
  SiAngular,
  SiDart,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiFirefox,
  SiFirefoxbrowser,
  SiFlutter,
  SiGithub,
  SiGooglechrome,
  SiGooglecloud,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiKeras,
  SiKotlin,
  SiKubernetes,
  SiLaravel,
  SiLinux,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiSwift,
  SiTensorflow,
  SiTerraform,
  SiTypescript,
  SiVuedotjs,
  SiWebpack,
};

const resolve = (name) =>
  name
    .split("|")
    .map((n) => siIcons[n])
    .find(Boolean);

const TechRow = ({ techs }) => {
  const icons = techs
    .map(([name, color]) => ({ Icon: resolve(name), color }))
    .filter((t) => t.Icon);

  if (icons.length === 0) return null;

  const half = Array.from({ length: Math.ceil(8 / icons.length) }).flatMap(() => icons);

  return (
    <div className="overflow-hidden">
      <div className="flex w-max animate-[marquee_22s_linear_infinite] hover:[animation-play-state:paused]">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 gap-[22px] pr-[22px]">
            {half.map(({ Icon, color }, i) => (
              <Icon
                key={i}
                size={28}
                color={color}
                className="shrink-0 cursor-pointer transition-transform duration-300 hover:scale-125"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const OurServices = () => {
  const [filter, setFilter] = useState("All");

  const visible = filter === "All" ? services : services.filter((s) => s.category === filter);

  return (
    <section className="relative w-full overflow-hidden bg-[#f9fafb] pb-12 pt-14 lg:pb-[53px] lg:pt-[72px]">
      <div className="pointer-events-none absolute -left-[120px] top-[360px] h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-[140px] top-[300px] h-[460px] w-[460px] rounded-full bg-indigo-400/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1424px] px-5 sm:px-8">
        <div className="flex items-center justify-center">
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-r from-transparent to-amber-500" />
          <LuSparkles size={18} className="ml-[19px] text-amber-500" />
          <span className="ml-[9px] mr-[21px] text-[13px] font-semibold tracking-[0.25em] text-[#0a0a23]">
            OUR SERVICES
          </span>
          <span className="hidden h-px w-[50px] sm:block bg-gradient-to-l from-transparent to-amber-500" />
        </div>

        <h2 className="mt-[26px] text-center text-[32px] font-bold leading-tight text-[#0a0a23] sm:text-[40px] lg:text-[48px]">
          Turning <span className="text-amber-500">Vision</span> into Reality
        </h2>

        <p className="mx-auto mt-5 max-w-[700px] text-center text-[16px] leading-[1.6] text-gray-600 sm:text-[19.5px] lg:mt-[30px]">
          Delivering innovative technology solutions that drive business growth and digital
          transformation
        </p>

        <div className="mt-10 flex justify-center lg:mt-[68px]">
          <div className="flex max-w-full items-center overflow-x-auto rounded-full border border-gray-100 bg-white px-[8px] py-[6px] shadow-[0_8px_30px_rgba(0,0,0,0.06)] [scrollbar-width:none] sm:px-[14px] sm:py-[7px] [&::-webkit-scrollbar]:hidden">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`h-[42px] shrink-0 rounded-full px-5 text-[15px] font-medium transition-all duration-300 sm:h-[49px] sm:px-8 sm:text-[19px] ${
                  filter === tab
                    ? "bg-[#0a0a23] text-white"
                    : "text-[#0a0a23] hover:bg-[#f4f5f7]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-[72px] lg:grid-cols-3 lg:gap-[36px]">
          {visible.map((service, i) => {
            const Icon = service.icon;

            return (
              <div
                key={`${filter}-${service.title}`}
                style={{ animationDelay: `${i * 90}ms` }}
                className="group relative flex animate-[pop_0.5s_ease-out_both] flex-col overflow-hidden rounded-[28px] bg-white px-5 pb-[28px] pt-[28px] shadow-[0_6px_30px_rgba(0,0,0,0.05)] sm:px-[27px] sm:pt-[32px] transition-shadow duration-500 hover:shadow-[0_30px_50px_rgba(0,0,0,0.12)]"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#0a0a23] transition-transform duration-500 group-hover:scale-x-100" />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#ffffff_0%,#fdf1e7_50%,#f6ebe3_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative flex flex-1 flex-col">
                  <div className="flex h-[71px] w-[71px] items-center justify-center rounded-[20px] bg-[#0c0b2a]">
                    <Icon size={34} className="text-white" />
                  </div>

                  <h3 className="mt-5 text-[26px] font-bold leading-tight text-[#0a0a23] lg:text-[30px]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.6] text-gray-500">{service.text}</p>

                  <div className="mt-6 flex flex-col gap-[11px]">
                    {service.steps.map((step) => (
                      <div
                        key={step}
                        className="flex items-center gap-[14px] text-[17px] font-medium leading-snug text-[#0a0a23]"
                      >
                        <FiCheckCircle size={20} className="shrink-0" />
                        {step}
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-[34px]">
                    <div className="border-t border-gray-200/70 pt-[22px]">
                      <p className="text-[12px] font-semibold tracking-[0.18em] text-gray-500">
                        TECHNOLOGIES WE USE
                      </p>
                      <div className="mt-4">
                        <TechRow techs={service.techs} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center lg:mt-[54px]">
          <Link
            to="/services"
            className="flex h-[49px] items-center gap-3 rounded-[18px] bg-[#05051a] px-[26px] text-[19px] font-semibold text-white transition-colors duration-300 hover:bg-[#1c1c45]"
          >
            More Services
            <LuArrowRight size={20} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 overflow-hidden rounded-[28px] bg-[#0c0b2a] shadow-[0_24px_50px_rgba(12,11,42,0.25)] lg:mt-[71px] lg:flex">
          {stats.map((stat, i) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className={`group relative flex flex-1 cursor-pointer flex-col items-center border-white/10 px-2 py-[28px] text-center transition-colors duration-500 hover:bg-white/[0.03] lg:py-[34px] ${
                  i % 2 === 1 ? "border-l" : ""
                } ${i > 1 ? "border-t" : ""} ${i > 0 ? "lg:border-l" : ""} lg:border-t-0`}
              >
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-amber-500 transition-transform duration-500 group-hover:scale-x-100" />
                <Icon
                  size={26}
                  className="text-white/70 transition-all duration-500 group-hover:text-amber-500 group-hover:drop-shadow-[0_0_14px_rgba(245,158,11,0.6)]"
                />
                <p className="mt-4 text-[38px] font-bold leading-none text-white">{stat.value}</p>
                <p className="mt-3 text-[11px] font-semibold tracking-[0.12em] text-white/50 transition-colors duration-500 group-hover:text-white sm:text-[13px] sm:tracking-[0.18em]">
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

export default OurServices;