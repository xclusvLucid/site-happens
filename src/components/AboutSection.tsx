import { STUDIO_PRINCIPLES } from '../data/studioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-[#080808] border-b border-[#292929] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Headline */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[13px] font-medium tracking-[0.14em] uppercase text-[#A0A0A0]">
              About Site Happens
            </p>
            <h2
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-white leading-[1.06]"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
                textWrap: 'balance',
              }}
            >
              GOOD DESIGN ISN&apos;T JUST ABOUT LOOKING GOOD.
            </h2>
          </div>

          {/* Concise Studio Copy */}
          <div className="lg:col-span-6 space-y-5 text-[16px] sm:text-[17px] leading-[1.7] text-[#A0A0A0]">
            <p>
              A website is often the first real impression a business makes. Site Happens focuses
              on building thoughtful, functional, and visually distinctive websites that help
              businesses establish a strong, dependable presence online.
            </p>
            <p>
              We pair clean typography, deliberate structure, and responsive engineering so your
              site feels confident on every device — guiding visitors naturally from curiosity to
              enquiry without unnecessary clutter.
            </p>
          </div>
        </div>

        {/* Working Principles */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-[#292929] grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {STUDIO_PRINCIPLES.map((principle) => (
            <div key={principle.number} className="space-y-3">
              <span className="block text-[12.5px] font-medium text-[#A0A0A0] tabular-nums">
                {principle.number}.
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-[19px] font-semibold text-white">
                {principle.title}
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-[#A0A0A0]">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
