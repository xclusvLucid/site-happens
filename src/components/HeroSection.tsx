import { ArrowDown, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeroSectionProps {
  onStartProject: () => void;
}

export function HeroSection({ onStartProject }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#080808] pt-28 pb-10 sm:pt-36 sm:pb-14 border-b border-[#292929] overflow-hidden"
    >
      {/* Subtle architectural hairline backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(41, 41, 41, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(41, 41, 41, 0.25) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          {/* Headline & Copy */}
          <div className="lg:col-span-9 space-y-7 sm:space-y-9">
            <p className="animate-reveal text-[13px] font-medium tracking-[0.14em] uppercase text-[#A0A0A0]">
              Site Happens · Independent Web Design Studio
            </p>

            <h1
              className="animate-reveal font-[family-name:var(--font-display)] font-bold tracking-[-0.035em] text-white leading-[1.03]"
              style={{
                fontSize: 'clamp(2.4rem, 5.4vw, 4.95rem)',
                textWrap: 'balance',
              }}
            >
              WE BUILD DIGITAL EXPERIENCES THAT MATTER.
            </h1>

            <p className="animate-reveal-delay-1 max-w-[62ch] text-[17px] sm:text-[19px] leading-[1.6] text-[#A0A0A0]">
              Thoughtfully designed websites. Built to make businesses stand out, connect with
              people and grow online.
            </p>

            <div className="animate-reveal-delay-2 flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2.5 bg-white px-7 py-4 text-[14px] font-semibold text-[#080808] transition-colors duration-200 hover:bg-[#e5e5e5] whitespace-nowrap"
              >
                Explore Our Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center justify-center gap-2.5 border border-[#292929] bg-[#111111] px-7 py-4 text-[14px] font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-[#171717] whitespace-nowrap cursor-pointer"
              >
                Start a Project
              </button>
            </div>
          </div>

          {/* Monogram Architectural Anchor */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-end justify-end pb-2 animate-reveal-delay-2">
            <div className="w-full max-w-[260px] border border-[#292929] bg-[#111111] p-7">
              <div className="flex items-center justify-center py-6 border-b border-[#292929]">
                <BrandLogo height={44} variant="light" />
              </div>
              <div className="pt-5 flex flex-col gap-1 text-[12.5px] text-[#A0A0A0]">
                <span className="text-white font-medium">Crafted for clarity</span>
                <span>Responsive · Minimal · Purposeful</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Rule */}
      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10 pt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#A0A0A0]">
        <div className="flex items-center gap-3 flex-wrap">
          <span>Custom Websites</span>
          <span aria-hidden="true" className="text-[#292929]">
            ·
          </span>
          <span>Landing Pages</span>
          <span aria-hidden="true" className="text-[#292929]">
            ·
          </span>
          <span>E-commerce</span>
        </div>

        <a
          href="#showreel"
          className="inline-flex items-center gap-2 text-white hover:text-[#A0A0A0] transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          <span>Watch Studio Film</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
