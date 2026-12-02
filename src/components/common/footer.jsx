import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const services = [
  { label: "Software Development", to: "/services/software" },
  { label: "Web Development", to: "/services/web" },
  { label: "Mobile Apps", to: "/services/mobile" },
  { label: "Cyber Security", to: "/services/cyber-security" },
  { label: "UI/UX Design", to: "/services/ui-ux" },
];

const quickLinks = [
  { label: "About Us", to: "/about" },
  { label: "Our Team", to: "/team" },
  { label: "Latest Blogs", to: "/blogs" },
  { label: "Careers (We're Hiring!)", to: "/apply/careers" },
  { label: "Apply for Internship", to: "/apply/internship" },
  { label: "Contact Us", to: "/contact" },
];

const socials = [
  { icon: FaFacebookF, href: "https://facebook.com" },
  { icon: FaInstagram, href: "https://instagram.com" },
  { icon: FaLinkedinIn, href: "https://linkedin.com" },
];

const Heading = ({ children }) => {
  return (
    <h4 className="flex items-center gap-[11px] text-[18px] font-bold uppercase tracking-wide text-white">
      <span className="h-2 w-2 rounded-full bg-amber-500" />
      {children}
    </h4>
  );
};

const IconBox = ({ children }) => {
  return (
    <div className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-amber-500">
      {children}
    </div>
  );
};

const FooterLinks = ({ items }) => {
  return (
    <div className="mt-[28px] flex flex-col gap-[19px]">
      {items.map((item) => (
        <Link
          key={item.label}
          to={item.to}
          className="block w-fit text-[17px] leading-6 text-white/75 transition-all duration-300 hover:translate-x-1 hover:text-amber-500"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="w-full bg-[#050520] pt-[56px] lg:pt-[75px]">
      <div className="mx-auto w-full max-w-[1424px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-x-[44px] gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          <div>
            <Link to="/">
              <img src="/images/logo-white.webp" alt="Codes Thinker" className="w-[131px]" />
            </Link>

            <div className="relative ml-[18px] mt-[30px] max-w-[420px] lg:mt-[37px] lg:max-w-[275px]">
              <span className="absolute -left-[31px] top-[2px] h-[71px] w-1 rounded-full bg-amber-500" />
              <p className="text-[17px] leading-[31px] text-white/80">
                <span className="font-bold text-white">CodesThinker</span> is a leading software
                development company delivering innovative digital solutions that help businesses
                grow, scale, and succeed through cutting edge technology and expert development.
              </p>
            </div>

            <div className="mt-9 flex gap-[14px]">
              {socials.map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-[44px] w-[44px] items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-amber-500 hover:text-[#050520]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <Heading>Services</Heading>
            <FooterLinks items={services} />
          </div>

          <div>
            <Heading>Quick Links</Heading>
            <FooterLinks items={quickLinks} />
          </div>

          <div>
            <Heading>Contact Info</Heading>

            <div className="mt-[27px] flex flex-col">
              <div className="flex items-center gap-[13px]">
                <IconBox>
                  <FaPhoneAlt size={14} />
                </IconBox>
                <a
                  href="tel:+447470103120"
                  className="text-[17px] text-white transition-colors duration-300 hover:text-amber-500"
                >
                  +44 7470 103120
                </a>
              </div>

              <div className="mt-[19px] flex items-center gap-[13px]">
                <IconBox>
                  <FaEnvelope size={14} />
                </IconBox>
                <a
                  href="mailto:info@codesthinker.com"
                  className="text-[17px] text-white transition-colors duration-300 hover:text-amber-500"
                >
                  info@codesthinker.com
                </a>
              </div>

              <div className="mt-[25px] flex items-start gap-[13px]">
                <IconBox>
                  <FaMapMarkerAlt size={14} />
                </IconBox>
                <div>
                  <p className="text-[15px] font-semibold uppercase tracking-wide text-white/55">
                    Regional Office
                  </p>
                  <p className="mt-1 text-[16px] text-white/85">United Kingdom</p>
                </div>
              </div>

              <div className="mt-[25px] flex items-start gap-[13px]">
                <IconBox>
                  <FaMapMarkerAlt size={14} />
                </IconBox>
                <div>
                  <p className="text-[15px] font-semibold uppercase tracking-wide text-white/55">
                    Global Delivery Center
                  </p>
                  <p className="mt-1 text-[16px] leading-[22px] text-white/85">
                    Hassan Manzil Basement Goheer Town Bahawalpur
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-[48px] flex flex-col items-center gap-3 border-t border-white/10 pb-7 pt-6 text-center lg:mt-[63px] lg:flex-row lg:justify-between lg:text-left">
          <p className="text-[16px] text-white/45">
            © {new Date().getFullYear()} CodesThinker. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-[27px] gap-y-2 text-[16px] text-white/45">
            <Link to="/" className="transition-colors duration-300 hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/" className="transition-colors duration-300 hover:text-white">
              Terms of Service
            </Link>
            <Link to="/contact" className="transition-colors duration-300 hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;