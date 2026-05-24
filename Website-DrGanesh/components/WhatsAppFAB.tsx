import { MessageCircle } from "lucide-react";

export default function WhatsAppFAB() {
  const WHATSAPP_NUMBER = "919036088114";
  const DEFAULT_MESSAGE = "Hello Dr. Ganesh, I have a query regarding a consultation.";
  const encodedMessage = encodeURIComponent(DEFAULT_MESSAGE);

  return (
    <a
      href="tel:9835968333"
      className="fixed bottom-6 right-6 z-50 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-xl shadow-emerald-600/30 hover:shadow-emerald-600/50 transition-all hover:-translate-y-1 flex items-center justify-center group"
      aria-label="Call Now"
    >
      <MessageCircle className="w-8 h-8" /> {/* Keeping the icon but changing the function as requested for 'catchy' phone access */}
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap pl-0 group-hover:pl-3 group-hover:pr-2 font-medium">
        Call 9835968333
      </span>
    </a>
  );
}
