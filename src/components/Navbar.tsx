import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-16 bg-white border-b transition-colors duration-200 ${
          scrolled || mobileOpen ? 'border-[#D5E6F9]' : 'border-[#E8F2FC]'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-8">
          <Link
            to="/"
            aria-label="BsukMedia Home"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1677DF]"
          >
            <img
              src="/bsukmedia-logo.png"
              alt="BsukMedia"
              width={945}
              height={153}
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1677DF] ${
                    active
                      ? 'text-[#1677DF] border-[#1677DF]'
                      : 'text-[#334E6F] border-transparent hover:text-[#1677DF]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#1677DF] text-white text-xs font-semibold tracking-wide rounded-lg hover:bg-[#0F5EB5] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677DF]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D5E6F9] text-[#0A1E38] hover:border-[#1677DF] hover:text-[#1677DF] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 z-40 lg:hidden bg-white border-b border-[#D5E6F9]">
          <nav aria-label="Mobile navigation" className="px-6 py-5 flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`py-3 px-3 rounded-lg text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#F3F8FE] text-[#1677DF]'
                      : 'text-[#0A1E38] hover:bg-[#F7FAFE] hover:text-[#1677DF]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4 mt-2 border-t border-[#E8F2FC]">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#1677DF] text-white text-sm font-semibold rounded-lg hover:bg-[#0F5EB5] transition-colors"
              >
                Let&apos;s Talk
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
