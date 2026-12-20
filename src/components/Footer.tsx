import { NAV_LINKS, SOCIAL_LINKS, STUDIO_CONFIG } from '../data/studioData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const configuredSocials = SOCIAL_LINKS.filter((item) => item.url.trim().length > 0);

  return (
    <footer className="bg-[#080808] text-white pt-16 pb-12">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#292929]">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 text-white"
              aria-label="Back to top"
            >
              <BrandLogo height={24} variant="light" />
              <span className="font-[family-name:var(--font-display)] text-[17px] font-semibold tracking-tight">
                {STUDIO_CONFIG.name}
              </span>
            </a>
            <p className="max-w-xs text-[14px] leading-[1.65] text-[#A0A0A0]">
              Thoughtfully designed websites built to make businesses stand out, connect with
              people, and grow online.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#A0A0A0]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white hover:text-[#A0A0A0] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#A0A0A0]">
              Contact
            </h3>
            <div className="space-y-2.5 text-[14px]">
              <p>
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="text-white hover:text-[#A0A0A0] transition-colors break-all"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${STUDIO_CONFIG.phoneHref}`}
                  className="text-white hover:text-[#A0A0A0] transition-colors tabular-nums"
                >
                  {STUDIO_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A0A0A0] hover:text-white transition-colors"
                >
                  WhatsApp Direct
                </a>
              </p>
            </div>

            {/* Configurable Social Links */}
            <div className="pt-2">
              {configuredSocials.length > 0 ? (
                <div className="flex flex-wrap gap-5 text-[13.5px]">
                  {configuredSocials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A0A0A0] hover:text-white transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-[12.5px] text-[#666666]">
                  Social channels: {SOCIAL_LINKS.map((s) => s.label).join(' · ')} (configure URLs
                  in studioData.ts)
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-[#A0A0A0]">
          <p>© {currentYear} Site Happens. All rights reserved.</p>
          <p>Web Design Studio</p>
        </div>
      </div>
    </footer>
  );
}
