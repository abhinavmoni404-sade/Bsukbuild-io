import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getWhatsAppUrl } from '../data/agencyData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FinalCtaBand() {
  return (
    <section className="bg-[#1677DF] text-white py-20 lg:py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight leading-[1.12]">
          Let&apos;s make your brand the next big thing.
        </h2>
        <p className="mt-5 text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
          Your business has a story. Let&apos;s make sure the digital world sees it.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-[#1677DF] text-sm font-bold rounded-lg hover:bg-[#F3F8FE] transition-colors whitespace-nowrap"
          >
            Start Your Project
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-transparent text-white text-sm font-semibold rounded-lg border border-white/50 hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
