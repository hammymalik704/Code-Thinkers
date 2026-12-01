import { useEffect, useState } from "react";

const ContactHero = () => {
  const [ready, setReady] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  const anim = ready ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0";

  return (
    <section className="relative h-[460px] w-full overflow-hidden bg-gradient-to-br from-[#1e3a8a] to-[#0c0b2a] sm:h-[560px] lg:h-[660px]">
      {!imgFailed && (
        <img
          src="https://img.magnific.com/free-photo/portrait-asian-girl-works-cafe-uses-laptop-sits-outdoors-street-digital-nomad_1258-189137.jpg?t=st=1779271721~exp=1779275321~hmac=0414f66be79b44de3b4d1f10d999dbddb842f84853f44cc5451ebfe852905373&w=1480"
          alt="Contact Codes Thinker"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      )}
      <div className="absolute inset-0 bg-[#26357f]/85" />
      <div className="absolute inset-x-0 top-0 h-[160px] bg-gradient-to-b from-[#0c0b2a]/40 to-transparent" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-5 pb-10 text-center lg:pb-0">
        <h1
          style={{ transitionDelay: "0ms" }}
          className={`text-[36px] font-bold leading-[44px] tracking-tight text-white transition-all duration-700 ease-out sm:text-[46px] sm:leading-[54px] lg:text-[56px] lg:leading-[64px] ${anim}`}
        >
          Contact us
        </h1>
        <p
          style={{ transitionDelay: "180ms" }}
          className={`mt-[16px] max-w-[560px] text-[16px] leading-[26px] text-white transition-all duration-700 ease-out sm:text-[19px] sm:leading-[29px] lg:max-w-none lg:text-[21px] lg:leading-[31px] ${anim}`}
        >
          We are ready to provide the right solution according to your needs.
        </p>
      </div>

      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="absolute -bottom-px left-0 z-10 h-[60px] w-full lg:h-[110px]"
      >
        <path d="M0 38 Q720 120 1440 38 L1440 110 L0 110 Z" fill="#fafbfd" />
      </svg>
    </section>
  );
};

export default ContactHero;