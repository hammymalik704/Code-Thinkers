import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

const items = [
  { icon: FaPhoneAlt, label: "Phone", value: "+44 7470 103120", href: "tel:+447470103120" },
  { icon: FaEnvelope, label: "Email", value: "info@codesthinker.com", href: "mailto:info@codesthinker.com" },
  { icon: FaMapMarkerAlt, label: "Location", value: "United Kingdom" },
  { icon: FaMapMarkerAlt, label: "Location", value: "Bhawalpur (Global Center)" },
];

const socials = [
  { icon: FaFacebook, name: "Facebook", url: "#" },
  { icon: FaInstagram, name: "Instagram", url: "#" },
  { icon: FaLinkedin, name: "LinkedIn", url: "https://www.linkedin.com/company/codesthinker/" },
];

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-[19px] text-[19px] text-[#0a0a23] shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-amber-400 focus:shadow-[0_0_0_3px_rgba(245,158,11,0.18)]";

const labelClass = "mb-[5px] block text-[17px] font-medium leading-[24px] text-[#0a0a23]";

const empty = { name: "", company: "", phone: "", email: "", subject: "", message: "" };

const ContactInfo = () => {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
    setError("");
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError("Please enter your name and message.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSent(true);
    setForm(empty);
  };

  return (
    <>
      <section className="relative z-10 -mt-[110px] w-full px-5 pb-12 sm:-mt-[150px] sm:px-8 lg:-mt-[188px] lg:pb-[72px]">
        <div className="mx-auto flex w-full max-w-[1216px] flex-col animate-[pop_0.6s_ease-out_both] lg:flex-row overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_rgba(10,10,35,0.12)]">
          <div className="w-full shrink-0 px-6 pb-10 pt-10 sm:px-[54px] sm:pb-[54px] sm:pt-[52px] lg:w-[420px] min-[90rem]:w-[507px]">
            <h2 className="text-[30px] font-bold leading-[38px] tracking-tight text-[#0a0a23] sm:text-[38px] sm:leading-[45px]">
              Get in touch
            </h2>
            <p className="mt-[20px] max-w-[390px] text-[18px] leading-[27px] text-slate-600">
              Reach out to us for any inquiries or to discuss how we can help your business grow.
            </p>

            <div className="mt-[36px] space-y-[10px]">
              {items.map(({ icon: Icon, label, value, href }, i) => {
                const Tag = href ? "a" : "div";
                return (
                  <Tag
                    key={i}
                    href={href}
                    className="group -mx-[18px] flex items-center gap-[23px] rounded-2xl px-[18px] py-[19px] transition-colors duration-300 hover:bg-[#fdf3e3]"
                  >
                    <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#fdf3e3] text-amber-500 shadow-[0_4px_14px_rgba(245,158,11,0.15)] transition-all duration-300 group-hover:bg-amber-500 group-hover:text-white">
                      <Icon size={21} />
                    </span>
                    <div>
                      <p className="text-[22px] font-bold leading-[31px] text-[#0a0a23] transition-colors duration-300 group-hover:text-amber-500">
                        {label}
                      </p>
                      <p className="text-[17px] leading-[26px] text-slate-600">{value}</p>
                    </div>
                  </Tag>
                );
              })}
            </div>

            <h3 className="mt-10 text-[21px] sm:mt-[60px] font-bold leading-[30px] text-[#0a0a23]">
              Follow our social media
            </h3>
            <div className="mt-[22px] flex items-center gap-[18px]">
              {socials.map(({ icon: Icon, name, url }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="flex h-[45px] w-[45px] items-center justify-center rounded-full bg-[#05051a] text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-110 hover:bg-amber-500 hover:text-[#05051a] hover:shadow-[0_8px_20px_rgba(245,158,11,0.4)]"
                >
                  <Icon size={22} />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={submit} className="flex-1 bg-[#f8f9fc] px-6 pb-10 pt-10 sm:px-[54px] sm:pb-[84px] sm:pt-[52px]">
            <h2 className="text-[30px] font-bold leading-[38px] tracking-tight text-[#0a0a23] sm:text-[38px] sm:leading-[45px]">
              Send us a message
            </h2>

            <div className="mt-[32px] grid grid-cols-1 gap-x-[27px] gap-y-[22px] sm:grid-cols-2 sm:gap-y-[27px]">
              <div>
                <label className={labelClass}>Name</label>
                <input name="name" value={form.name} onChange={change} placeholder="Name" autoComplete="name" className={`${inputClass} h-[55px]`} />
              </div>
              <div>
                <label className={labelClass}>Company</label>
                <input name="company" value={form.company} onChange={change} placeholder="Company" autoComplete="organization" className={`${inputClass} h-[55px]`} />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input name="phone" value={form.phone} onChange={change} placeholder="Phone" autoComplete="tel" className={`${inputClass} h-[55px]`} />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input name="email" value={form.email} onChange={change} placeholder="Email" autoComplete="email" className={`${inputClass} h-[55px]`} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Subject</label>
                <input name="subject" value={form.subject} onChange={change} placeholder="Subject" className={`${inputClass} h-[55px]`} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={change}
                  placeholder="Message"
                  className={`${inputClass} h-[135px] resize-none py-[17px]`}
                />
              </div>
            </div>

            {error && <p className="mt-[14px] text-[15px] font-medium text-red-500">{error}</p>}
            {sent && (
              <p className="mt-[14px] text-[15px] font-medium text-emerald-600">
                Thank you! Your message has been sent. We will get back to you soon.
              </p>
            )}

            <button
              type="submit"
              className="mt-[34px] h-[58px] w-full rounded-2xl bg-amber-500 text-[21px] font-bold text-white shadow-[0_10px_25px_rgba(245,158,11,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-600 hover:shadow-[0_16px_32px_rgba(245,158,11,0.4)]"
            >
              {sent ? "Message Sent ✓" : "Send Message"}
            </button>
          </form>
        </div>
      </section>

      <section className="w-full">
        <iframe
          title="Codes Thinker location"
          src="https://www.google.com/maps?q=United+Kingdom&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[320px] w-full border-0 sm:h-[429px]"
        />
      </section>
    </>
  );
};

export default ContactInfo;