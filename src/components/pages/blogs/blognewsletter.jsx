import { useState } from "react";

const BlogNewsletter = () => {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = () => {
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    setDone(true);
    setEmail("");
  };

  return (
    <section className="w-full bg-[#fafbfd] px-5 pb-16 pt-12 sm:px-8 lg:pb-[100px] lg:pt-[80px]">
      <div className="mx-auto flex min-h-[440px] w-full max-w-[1270px] flex-col items-center justify-center rounded-[32px] bg-[#05051a] px-6 py-12 text-center lg:rounded-[52px] shadow-[0_30px_70px_rgba(5,5,26,0.3)]">
        <h2 className="text-[32px] font-bold leading-[40px] tracking-tight text-white sm:text-[44px] sm:leading-[52px] lg:text-[56px] lg:leading-[65px]">
          Stay Ahead of the Curve
        </h2>
        <p className="mt-[20px] max-w-[700px] text-[16px] leading-[26px] text-gray-300 sm:text-[20px] sm:leading-[31px]">
          Join 12,000+ tech leaders receiving our latest insights, case studies, and engineering
          strategies directly to their inbox.
        </p>

        <div className="mt-7 flex w-full max-w-[571px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-[18px] lg:mt-[34px]">
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setDone(false);
            }}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Enter your work email"
            className="h-[56px] w-full rounded-2xl border border-white/10 bg-[#1b1a38] px-5 text-[18px] sm:h-[64px] sm:w-[402px] sm:px-[28px] text-white outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-amber-500 focus:shadow-[0_0_0_3px_rgba(245,158,11,0.22)]"
          />
          <button
            onClick={submit}
            className="h-[56px] w-full rounded-2xl bg-amber-500 sm:h-[64px] sm:w-[151px] text-[20px] font-bold text-[#05051a] shadow-[0_10px_25px_rgba(245,158,11,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400"
          >
            {done ? "Subscribed ✓" : "Subscribe"}
          </button>
        </div>

        <p className="mt-5 text-[15px] text-gray-500 sm:mt-[26px]">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
};

export default BlogNewsletter;