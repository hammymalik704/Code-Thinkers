import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/92XXXXXXXXXX"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 right-4 z-40 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg lg:bottom-6 lg:right-6 lg:h-[70px] lg:w-[70px]"
    >
      <FaWhatsapp className="h-[32px] w-[32px] lg:h-[40px] lg:w-[40px]" />
    </a>
  );
};

export default WhatsAppButton;