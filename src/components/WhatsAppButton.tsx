import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/company';

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with Digital Global on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-medium shadow-lg border border-slate-700 hover:bg-[#0066CC] hover:border-[#0066CC] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0066CC]"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">WhatsApp Enquiry</span>
    </a>
  );
}
