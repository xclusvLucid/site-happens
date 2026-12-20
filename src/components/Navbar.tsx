import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONFIG } from '../data/studioData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onStartProject: () => void;
}

export function Navbar({ onStartProject }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleMobileNav = () => setMenuOpen(false);

  const handleStartClick = () => {
    setMenuOpen(false);
    onStartProject();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#292929]'
          : 'bg-[#080808]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Brand Zone */}
        <a
          href="#home"
          onClick={handleMobileNav}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 text-white focus-visible:outline-offset-4"
          aria-label="Site Happens home"
        >
          <BrandLogo height={20} variant="light" />
          <span className="font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-tight text-white">
            {STUDIO_CONFIG.name}
          </span>
        </a>

        {/* Desktop Nav Zone */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-[13.5px] font-medium text-[#A0A0A0]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="studio-link-underline whitespace-nowrap shrink-0 hover:text-white transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary Action Zone */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={handleStartClick}
            className="whitespace-nowrap shrink-0 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#080808] transition-colors duration-200 hover:bg-[#e5e5e5] cursor-pointer"
          >
            Start a Project
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center border border-[#292929] bg-[#111111] text-white transition-colors hover:border-white cursor-pointer"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-[#080808] border-t border-[#292929] px-6 py-8 flex flex-col justify-between overflow-y-auto animate-fade-in"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#292929]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNav}
                className="py-5 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-white transition-colors hover:text-[#A0A0A0]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-8 space-y-5 border-t border-[#292929]">
            <button
              type="button"
              onClick={handleStartClick}
              className="w-full bg-white px-6 py-4 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#e5e5e5] cursor-pointer"
            >
              Start a Project
            </button>
            <div className="flex flex-col gap-2 text-sm text-[#A0A0A0]">
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="hover:text-white transition-colors break-all"
              >
                {STUDIO_CONFIG.email}
              </a>
              <a
                href={`tel:${STUDIO_CONFIG.phoneHref}`}
                className="hover:text-white transition-colors tabular-nums"
              >
                {STUDIO_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
