import { Link } from "react-router-dom";

const ShopifyHero = () => {
  return (
    <section className="relative h-[85svh] min-h-[620px] w-full overflow-hidden bg-[#070720] lg:h-[80svh]">
      <img
        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#070720]/90 via-[#070720]/65 to-[#070720]/35 sm:from-[#070720]/80 sm:via-[#070720]/50 sm:to-[#070720]/20" />
      <div className="absolute inset-x-0 bottom-0 h-[160px] bg-gradient-to-t from-[#0a0a2e]/90 to-transparent sm:h-[240px]" />

      <div className="relative z-10 flex h-full items-center px-5 pb-[40px] pt-[90px] sm:px-10 sm:pb-0 sm:pt-[20px] lg:px-16 xl:px-[143px]">
        <div className="w-full max-w-[1300px]">
          <div className="flex animate-[storyfade_0.7s_ease-out_both] items-center">
            <span className="h-px w-[28px] bg-white sm:w-[35px]" />
            <span className="ml-[12px] text-[12px] font-bold tracking-[0.3em] text-white/90 sm:ml-[18px] sm:text-[15px] sm:tracking-[0.4em]">
              E-COMMERCE
            </span>
          </div>

          <h1
            style={{ animationDelay: "100ms" }}
            className="mt-[20px] max-w-[1200px] animate-[storyfade_0.7s_ease-out_both] text-[34px] font-bold leading-[40px] tracking-tight text-white sm:mt-[30px] sm:text-[46px] sm:leading-[54px] lg:text-[54px] lg:leading-[62px] xl:text-[60px] xl:leading-[67px]"
          >
            High-Converting Shopify Stores Built to Scale
          </h1>

          <p
            style={{ animationDelay: "200ms" }}
            className="mt-[18px] max-w-[780px] animate-[storyfade_0.7s_ease-out_both] text-[16px] leading-[27px] text-white/90 sm:mt-[26px] sm:text-[19px] sm:leading-[32px] xl:mt-[30px] xl:text-[22px] xl:leading-[36px]"
          >
            We build high performance Shopify stores that blend premium design and clean Liquid/Hydrogen development to deliver frictionless shopping experiences and boost your sales.
          </p>

          <div
            style={{ animationDelay: "300ms" }}
            className="mt-[26px] flex animate-[storyfade_0.7s_ease-out_both] flex-col gap-[14px] sm:mt-[32px] sm:flex-row sm:items-center sm:gap-[24px]"
          >
            <Link
              to="/apply/get-services"
              className="flex h-[48px] w-full items-center justify-center rounded-2xl bg-amber-500 px-[24px] text-[16px] font-bold text-[#0a0a23] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-[0_14px_34px_rgba(245,158,11,0.4)] sm:h-[56px] sm:w-auto sm:px-[35px] sm:text-[19px]"
            >
              Launch Your Store
            </Link>
            <Link
              to="/projects"
              className="flex h-[48px] w-full items-center justify-center rounded-2xl border-2 border-white/25 bg-white/[0.04] px-[24px] text-[16px] font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/10 sm:h-[56px] sm:w-auto sm:px-[35px] sm:text-[19px]"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopifyHero;