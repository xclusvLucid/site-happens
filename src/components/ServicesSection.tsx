import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';

interface ServicesSectionProps {
  onSelectService: (websiteType: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-16 bg-[#111111] border-b border-[#292929] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[13px] font-medium tracking-[0.14em] uppercase text-[#A0A0A0]">
              Capabilities
            </p>
            <h2
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-white leading-[1.06]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              SERVICES
            </h2>
          </div>

          <p className="max-w-[42ch] text-[15px] leading-[1.6] text-[#A0A0A0]">
            Focused web design and development services tailored to help your business present
            itself clearly and convert interest into action.
          </p>
        </div>

        {/* Hairline Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#292929]">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="group border-r border-b border-[#292929] bg-[#111111] p-7 sm:p-8 flex flex-col justify-between gap-8 transition-colors duration-200 hover:bg-[#171717]"
            >
              <div className="space-y-4">
                <span className="block text-[12.5px] font-medium tracking-[0.08em] text-[#A0A0A0] tabular-nums">
                  {service.number}.
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-[21px] font-semibold tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#A0A0A0]">
                  {service.description}
                </p>
              </div>

              <div className="space-y-4 pt-5 border-t border-[#292929]">
                <p className="text-[12.5px] text-[#A0A0A0]">{service.idealFor}</p>
                <button
                  type="button"
                  onClick={() => onSelectService(service.formValue)}
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-white group-hover:translate-x-0.5 transition-transform cursor-pointer"
                >
                  <span>Enquire about this</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
