import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/site";

const WhatsAppFloat = () => (
  <a
    href={whatsappLink()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Falar com um especialista pelo WhatsApp"
    className="group fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lift transition-transform hover:scale-[1.02] md:inline-flex"
  >
    <MessageCircle className="h-5 w-5" fill="currentColor" strokeWidth={0} aria-hidden="true" />
    <span className="hidden sm:inline">Fale com um especialista</span>
    <span className="sr-only sm:hidden">WhatsApp</span>
  </a>
);

export default WhatsAppFloat;
