import { useState, useEffect, useRef } from "react";
import { FiFileText, FiAward, FiBookOpen } from "react-icons/fi";
import { LuGraduationCap } from "react-icons/lu";

const positions = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Mobile App Developer",
  "UI/UX Designer",
  "Graphic Designer",
  "Digital Marketing",
  "Data Analyst",
  "Quality Assurance",
];

const badges = [
  { icon: FiAward, label: "TOP RATED" },
  { icon: LuGraduationCap, label: "HANDS-ON TRAINING" },
  { icon: LuGraduationCap, label: "500+ ALUMNI" },
];

const labelClass =
  "mb-[10px] block text-[13px] font-bold uppercase tracking-[0.04em] text-slate-700 sm:text-[14px]";
const fieldClass =
  "h-[54px] w-full rounded-2xl border border-gray-200 bg-white px-[20px] text-[16px] text-[#0a0a23] outline-none transition-colors duration-300 placeholder:text-slate-400 focus:border-amber-500 sm:h-[58px] sm:px-[24px] sm:text-[17px]";

const InternshipForm = () => {
  const [zoomed, setZoomed] = useState(false);
  const [sent, setSent] = useState(false);
  const [fileName, setFileName] = useState("");
  const [fileError, setFileError] = useState("");
  const imageRef = useRef(null);
  const fileRef = useRef(null);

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

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    setFileError("");
    if (!file) {
      setFileName("");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError("File is too large. Maximum size is 5MB.");
      setFileName("");
      e.target.value = "";
      return;
    }
    setFileName(file.name);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fileName) {
      setFileError("Please upload your resume.");
      return;
    }
    // TODO: connect EmailJS or your API here
    setSent(true);
  };

  return (
    <section
      id="internship-form"
      className="w-full bg-gradient-to-b from-white to-[#eef0f6] px-5 py-[70px] sm:px-8 lg:px-10 lg:py-[100px]"
    >
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-[40px] lg:grid-cols-[1.45fr_1fr] lg:gap-[56px]">
        {/* Form card */}
        <div className="rounded-[28px] border border-gray-100 bg-white p-[24px] shadow-[0_20px_60px_rgba(15,23,42,0.06)] sm:rounded-[40px] sm:p-[40px]">
          <span className="inline-flex items-center gap-[10px] rounded-full bg-amber-50 px-[16px] py-[8px] text-[12px] font-bold tracking-[0.08em] text-amber-600 sm:text-[13px]">
            <span className="h-[8px] w-[8px] rounded-full bg-amber-500" />
            SUMMER 2026 PROGRAM
          </span>

          <h2 className="mt-[28px] text-[34px] font-bold leading-tight text-[#0a0a23] sm:text-[44px]">
            Shape Your Future
          </h2>
          <p className="mt-[12px] text-[16px] text-slate-500 sm:text-[18px]">
            Join our internship program and kickstart your career.
          </p>

          {sent ? (
            <div className="mt-[40px] rounded-2xl bg-amber-50 p-[28px] text-[17px] font-semibold text-[#0a0a23]">
              Thank you! Your application has been received. Our team will contact you soon.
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
                  <label className={labelClass}>Position *</label>
                  <select required defaultValue={positions[0]} className={fieldClass}>
                    {positions.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Resume *</label>
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="flex h-[200px] w-full flex-col items-center justify-center rounded-[28px] border-2 border-dashed border-gray-200 bg-[#f8f9fc] px-4 text-center transition-colors duration-300 hover:border-amber-500 sm:h-[250px]"
                >
                  <FiFileText className="h-[48px] w-[48px] text-[#0a0a23]" strokeWidth={1.2} />
                  <span className="mt-[18px] text-[17px] font-semibold text-[#0a0a23] sm:text-[18px]">
                    {fileName || "Upload your resume"}
                  </span>
                  <span className="mt-[6px] text-[14px] text-slate-400 sm:text-[15px]">
                    PDF, DOCX, DOC (Max 5MB)
                  </span>
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFile}
                  className="hidden"
                />
                {fileError && (
                  <p className="mt-[10px] text-[14px] font-semibold text-red-500">{fileError}</p>
                )}
              </div>

              <button
                type="submit"
                className="h-[58px] w-full rounded-2xl bg-[#0a0a23] text-[18px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#15153a] hover:shadow-[0_14px_30px_rgba(10,10,35,0.3)]"
              >
                Apply for Internship →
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
              src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"
              alt="Team collaborating around a table"
              className={`h-full w-full object-cover transition-transform duration-[2200ms] ease-out ${
                zoomed ? "scale-100" : "scale-[1.3]"
              }`}
            />
            <span className="absolute bottom-[22px] left-[22px] inline-flex items-center gap-[12px] rounded-2xl bg-white px-[22px] py-[14px] text-[16px] font-semibold text-[#0a0a23] shadow-lg sm:bottom-[28px] sm:left-[28px] sm:text-[18px]">
              <span className="h-[14px] w-[14px] rounded-full bg-amber-500" />
              June 2026 Cohort
            </span>
          </div>

          <div className="mt-[28px] grid grid-cols-1 gap-[20px] sm:grid-cols-2 sm:gap-[26px]">
            <div className="rounded-[24px] bg-white p-[26px] shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
              <p className="text-[19px] font-bold text-[#0a0a23]">Culture Video</p>
              <p className="mt-[6px] text-[16px] text-slate-500">See our office life</p>
            </div>
            <div className="rounded-[24px] bg-white p-[26px] shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
              <p className="text-[19px] font-bold text-[#0a0a23]">Intern Stories</p>
              <p className="mt-[6px] text-[16px] text-slate-500">Success journeys</p>
            </div>
          </div>

          <div className="mt-[28px] grid grid-cols-3 gap-[10px] rounded-[24px] bg-white px-[20px] py-[30px] shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
            {badges.map(({ icon: Icon, label }, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <Icon className="h-[30px] w-[30px] text-amber-500" />
                <p className="mt-[10px] text-[11px] font-bold text-[#0a0a23] sm:text-[14px]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternshipForm;