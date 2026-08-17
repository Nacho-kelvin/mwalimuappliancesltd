import { WhatsAppIcon } from "./Icons";
import { BRAND } from "@/lib/constants";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Mwalimu Appliances, I'd like to request a service quote."
  );
  return (
    <a
      href={`https://wa.me/${BRAND.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-glass transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-gold sm:bottom-8 sm:right-8"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-40" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}
