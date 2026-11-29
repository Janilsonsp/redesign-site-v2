import { Link } from "react-router-dom";
import { FileText, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/site";

const MobileCTABar = () => (
  <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 px-3 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur md:hidden">
    <div className="grid grid-cols-2 gap-2">
      <Link
        to="/#orcamento"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-navy-950 text-sm font-semibold text-white"
      >
        <FileText className="h-4 w-4" aria-hidden="true" />
        Orçamento
      </Link>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#25D366] text-sm font-semibold text-white"
      >
        <MessageCircle className="h-4 w-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  </div>
);

export default MobileCTABar;
