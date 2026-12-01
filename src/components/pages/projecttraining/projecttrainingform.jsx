import { useState, useEffect, useRef } from "react";

const services = [
  "Software Development",
  "Web Development",
  "Mobile App Development",
  "WordPress Development",
  "Shopify Development",
  "eBay Integration",
  "Blockchain Development",
  "AI/ML & Gaming",
  "Data Analytics",
  "UI/UX Design",
  "Digital Marketing",
  "Graphic Design",
  "Cyber Security",
  "IT Support",
];

const budgets = ["Under $1,000", "$1,000 - $5,000", "$5,000 - $15,000", "$15,000 - $50,000", "$50,000+"];
const timelines = ["ASAP", "1 - 3 months", "3 - 6 months", "6+ months", "Flexible"];

const labelClass =
  "mb-[10px] block text-[13px] font-bold uppercase tracking-[0.04em] text-slate-700 sm:text-[14px]";
const fieldClass =
  "h-[54px] w-full rounded-2xl border border-gray-200 bg-white px-[20px] text-[16px] text-[#0a0a23] outline-none transition-colors duration-300 placeholder:text-slate-400 focus:border-amber-500 sm:h-[58px] sm:px-[24px] sm:text-[17px]";

const ProjectTrainingForm = () => {
  const [zoomed, setZoomed] = useState(false);
  const [sent, setSent] = useState(false);
  const imageRef = useRef(null);

  // image starts zoomed in and zooms out when it scrolls into view
  useEffect(() => {
    const el = imageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setZoomed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect EmailJS or your API here
    setSent(true);
  };

  return (
    <section
      id="training-form"
      className="w-full bg-gradient-to-b from-white to-[#eef0f6] px-5 py-[70px] sm:px-8 lg:px-10 lg:py-[100px]"
    >
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-[40px] lg:grid-cols-[1.45fr_1fr] lg:gap-[56px]">
        {/* Form card */}
        <div className="rounded-[28px] border border-gray-100 bg-white p-[24px] shadow-[0_20px_60px_rgba(15,23,42,0.06)] sm:rounded-[40px] sm:p-[40px]">
          <span className="inline-flex items-center gap-[10px] rounded-full bg-amber-50 px-[16px] py-[8px] text-[12px] font-bold tracking-[0.08em] text-amber-600 sm:text-[13px]">
            <span className="h-[8px] w-[8px] rounded-full bg-amber-500" />
            SERVICE INQUIRY
          </span>

          <h2 className="mt-[28px] text-[34px] font-bold leading-tight text-[#0a0a23] sm:text-[44px]">
            Get Our Services
          </h2>
          <p className="mt-[12px] text-[16px] text-slate-500 sm:text-[18px]">
            Let us know how we can help your business grow.
          </p>

          {sent ? (
            <div className="mt-[40px] rounded-2xl bg-amber-50 p-[28px] text-[17px] font-semibold text-[#0a0a23]">
              Thank you! Your request has been received. Our team will contact you soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-[36px] space-y-[24px]">
              <div>
                <label className={labelClass}>Full Name *</label>
                <input required type="text" placeholder="Alex Johnson" className={fieldClass} />
              </div>

              <div>
                <label className={labelClass}>Email Address *</label>
                <input required type="email" placeholder="you@company.com" className={fieldClass} />
              </div>

              <div className="grid grid-cols-1 gap-[24px] sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Phone Number *</label>
                  <input required type="tel" placeholder="+1 (555) 000-0000" className={fieldClass} />
                </div>
                <div>
                  <label className={labelClass}>Company *</label>
                  <input required type="text" placeholder="Your Company Name" className={fieldClass} />
                </div>
              </div>

              <div>
                <label className={labelClass}>Service Interested In *</label>
                <select required defaultValue={services[0]} className={fieldClass}>
                  {services.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-[24px] sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Budget Range</label>
                  <select defaultValue="" className={fieldClass}>
                    <option value="" disabled>
                      Select budget range
                    </option>
                    {budgets.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Timeline</label>
                  <select defaultValue="" className={fieldClass}>
                    <option value="" disabled>
                      Select timeline
                    </option>
                    {timelines.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Project Details *</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Briefly describe your project requirements, goals, and any specific features you need..."
                  className="w-full resize-none rounded-2xl border border-gray-200 bg-white px-[20px] py-[18px] text-[16px] text-[#0a0a23] outline-none transition-colors duration-300 placeholder:text-slate-400 focus:border-amber-500 sm:px-[24px] sm:text-[17px]"
                />
              </div>

              <button
                type="submit"
                className="h-[58px] w-full rounded-2xl bg-[#1b2538] text-[18px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#0a0a23] hover:shadow-[0_14px_30px_rgba(10,10,35,0.3)]"
              >
                Submit Request →
              </button>
            </form>
          )}
        </div>

        {/* Right column */}
        <div>
          <div
            ref={imageRef}
            className="relative aspect-[1.45/1] w-full overflow-hidden rounded-[28px] bg-[#1b2030] shadow-[0_30px_70px_rgba(15,23,42,0.25)] sm:rounded-[34px]"
          >
            <img
              src="https://images.pexels.com/photos/8133870/pexels-photo-8133870.jpeg"
              alt="Team reviewing a project on a laptop"
              className={`h-full w-full object-cover transition-transform duration-[2200ms] ease-out ${
                zoomed ? "scale-100" : "scale-[1.3]"
              }`}
            />
            <span className="absolute bottom-[22px] left-[22px] inline-flex items-center gap-[12px] rounded-2xl bg-white px-[22px] py-[14px] text-[16px] font-semibold text-[#0a0a23] shadow-lg sm:bottom-[28px] sm:left-[28px] sm:text-[18px]">
              <span className="h-[14px] w-[14px] rounded-full bg-amber-500" />
              Service Inquiry
            </span>
          </div>

          <div className="mt-[28px] grid grid-cols-1 gap-[20px] sm:grid-cols-2 sm:gap-[26px]">
            <div className="rounded-[24px] bg-white p-[26px] shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
              <p className="text-[19px] font-bold text-[#0a0a23]">Our Process</p>
              <p className="mt-[6px] text-[16px] text-slate-500">How we work</p>
            </div>
            <div className="rounded-[24px] bg-white p-[26px] shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
              <p className="text-[19px] font-bold text-[#0a0a23]">Success Stories</p>
              <p className="mt-[6px] text-[16px] text-slate-500">Client results</p>
            </div>
          </div>

          <div className="mt-[28px] flex items-center justify-between rounded-[24px] bg-white px-[26px] py-[36px] text-[13px] font-bold text-[#0a0a23] shadow-[0_10px_40px_rgba(15,23,42,0.06)] sm:text-[14px]">
            <span>QUALITY</span>
            <span>RELIABILITY</span>
            <span>INNOVATION</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectTrainingForm;