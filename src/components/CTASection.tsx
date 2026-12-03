import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/company';

interface CTASectionProps {
  headline?: string;
  description?: string;
  productContext?: string;
}

export function CTASection({
  headline = 'Looking for the Right Printing Solution?',
  description = 'Tell us about your business requirements. Our team can help you explore suitable printing equipment and supplies.',
  productContext,
}: CTASectionProps) {
  const whatsappMessage = productContext
    ? `Hello Digital Global, I would like a quotation and consultation regarding ${productContext}.`
    : undefined;

  return (
    <section className="bg-[#0F172A] text-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {headline}
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">{description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to={
                productContext
                  ? `/contact?product=${encodeURIComponent(productContext)}`
                  : '/contact'
              }
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A] focus-visible:ring-white"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-transparent border border-slate-600 hover:border-slate-400 hover:bg-slate-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A] focus-visible:ring-white"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
