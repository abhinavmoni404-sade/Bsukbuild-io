import { Link } from 'react-router-dom';
import { ArrowUp, Instagram, Mail } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { AGENCY_CONTACT, getWhatsAppUrl } from '../data/agencyData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const { siteContent } = useContent();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-[#D5E6F9]">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              aria-label="BsukMedia Home"
              className="inline-flex items-center"
            >
              <img
                src="/bsukmedia-logo.png"
                alt="BsukMedia"
                width={945}
                height={153}
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </Link>
            <p className="mt-2 text-xs font-semibold tracking-wider text-[#1677DF]">
              {siteContent.brandTagline}
            </p>
            <p className="mt-4 text-sm text-[#334E6F] leading-relaxed max-w-md">
              Helping ambitious businesses strengthen their digital presence through creative
              marketing, strategic content and meaningful brand communication.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#0A1E38] mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#334E6F]">
              <li><Link to="/" className="hover:text-[#1677DF] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#1677DF] transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-[#1677DF] transition-colors">Services</Link></li>
              <li><Link to="/pricing" className="hover:text-[#1677DF] transition-colors">Pricing</Link></li>
              <li><Link to="/contact" className="hover:text-[#1677DF] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#0A1E38] mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#334E6F]">
              <li><Link to="/process" className="hover:text-[#1677DF] transition-colors">Our Process</Link></li>
              <li><Link to="/industries" className="hover:text-[#1677DF] transition-colors">Industries</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#1677DF] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#1677DF] transition-colors">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#0A1E38] mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-[#334E6F]">
              <li>
                <a
                  href={`mailto:${siteContent.contactEmail}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#1677DF] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#1677DF] shrink-0" aria-hidden="true" />
                  <span>{siteContent.contactEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#1677DF] transition-colors tabular-nums"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#1677DF] shrink-0" />
                  <span>{siteContent.contactWhatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteContent.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#1677DF] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#1677DF] shrink-0" aria-hidden="true" />
                  <span>Instagram — {AGENCY_CONTACT.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#E8F2FC] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5A7494]">
          <p>&copy; 2026 BsukMedia. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#1677DF] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#1677DF] transition-colors">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-semibold text-[#1677DF] hover:text-[#0F5EB5] transition-colors"
            >
              Back to Top
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
