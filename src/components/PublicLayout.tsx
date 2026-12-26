import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getWhatsAppUrl } from '../data/agencyData';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { WhatsAppIcon } from './WhatsAppIcon';

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A1E38]">
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with BsukMedia on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#1677DF] text-white border-2 border-white shadow-lg flex items-center justify-center hover:bg-[#0F5EB5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677DF]"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
