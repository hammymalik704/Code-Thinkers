import { LuSparkles, LuUsers, LuGift, LuTrendingUp } from "react-icons/lu";

const benefits = [
  {
    icon: LuSparkles,
    color: "text-orange-500",
    title: "Flexible & Remote",
    text: "Work on-site or from home. We care about outcomes, not micro-managing schedules.",
  },
  {
    icon: LuUsers,
    color: "text-blue-500",
    title: "Learning Budgets",
    text: "Annual stipends for courses, tech books, conferences, and career growth tracks.",
  },
  {
    icon: LuGift,
    color: "text-purple-500",
    title: "Premium Benefits",
    text: "Top health insurance cover, annual bonuses, gym allowances, and team retreats.",
  },
  {
    icon: LuTrendingUp,
    color: "text-emerald-500",
    title: "Cutting-Edge Tech",
    text: "Work with modern tech stacks, AI automation pipelines, and high performance setups.",
  },
];

const CareersWhyJoin = () => {
  return (
    <section className="w-full bg-white px-5 py-[80px] sm:px-8 lg:px-[100px] lg:py-[110px]">
      <div className="mx-auto max-w-[1500px]">
        <div className="mx-auto max-w-[900px] text-center">
          <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-amber-500 sm:text-[17px]">
            Life at Code's Thinker
          </p>
          <h2 className="mt-[18px] text-[32px] font-bold leading-tight text-[#0a0a23] sm:text-[44px] lg:text-[48px]">
            Why Join Our Team?
          </h2>
          <p className="mt-[22px] text-[16px] leading-[28px] text-slate-500 sm:text-[19px] sm:leading-[34px] xl:text-[22px]">
            We prioritize developer happiness, learning, and operational
            excellence to help everyone perform at their absolute best.
          </p>
        </div>

        <div className="mt-[56px] grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:mt-[70px] lg:grid-cols-4 lg:gap-[26px]">
          {benefits.map(({ icon: Icon, color, title, text }) => (
            <div
              key={title}
              className="group rounded-[28px] border border-gray-100 bg-[#fafbfd] p-[28px] transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)] sm:p-[30px]"
            >
              <span
                className={`flex h-[62px] w-[62px] items-center justify-center rounded-2xl bg-white shadow-[0_6px_20px_rgba(15,23,42,0.08)] ${color}`}
              >
                <Icon className="h-[28px] w-[28px]" />
              </span>
              <h3 className="mt-[34px] text-[21px] font-bold text-[#0a0a23] sm:text-[23px]">
                {title}
              </h3>
              <p className="mt-[14px] text-[15px] leading-[28px] text-slate-500 sm:text-[16px]">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareersWhyJoin;