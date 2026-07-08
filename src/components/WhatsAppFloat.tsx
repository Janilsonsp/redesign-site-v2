import { MessageCircle } from "lucide-react";

const WhatsAppFloat = () => {
  const whatsappLink =
    "https://wa.me/5511985109056?text=Olá! Gostaria de mais informações sobre os produtos da C3 Surgical Market.";

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco no WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" aria-hidden="true" />
      <span className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-2xl transition-transform group-hover:scale-110">
        <MessageCircle className="w-7 h-7 md:w-8 md:h-8" fill="currentColor" strokeWidth={0} />
      </span>
    </a>
  );
};

export default WhatsAppFloat;
