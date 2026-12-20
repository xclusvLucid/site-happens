import { useState } from 'react';
import { ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

const PRACTICES = [
  {
    id: 'corporate',
    title: 'Corporate & Commercial Law',
    summary:
      'Practical counsel across entity structuring, shareholder agreements, commercial leases, and cross-border joint ventures.',
    deliverables: [
      'Contract drafting & executive review',
      'Board governance frameworks',
      'Mergers, acquisitions & due diligence',
    ],
  },
  {
    id: 'tax',
    title: 'Tax & Regulatory Strategy',
    summary:
      'Clear compliance planning for multi-jurisdiction groups, helping leadership navigate evolving statutory obligations with certainty.',
    deliverables: [
      'Regional tax structuring opinions',
      'Regulatory filing audits',
      'Dispute representation & mediation',
    ],
  },
  {
    id: 'estate',
    title: 'Private Wealth & Continuity',
    summary:
      'Long-horizon succession frameworks built to preserve family enterprises, property portfolios, and philanthropic trusts.',
    deliverables: [
      'Trust & foundation administration',
      'Business succession planning',
      'Confidential estate advisory',
    ],
  },
];

export function ServicesDemo() {
  const [openId, setOpenId] = useState<string>('corporate');
  const [requested, setRequested] = useState(false);

  return (
    <div className="min-h-full bg-[#FCFCFA] text-[#112238] font-[family-name:var(--font-body)]">
      <header className="border-b border-[#DCE0E5] px-6 sm:px-10 py-5 flex items-center justify-between gap-4">
        <span className="font-[family-name:var(--font-serif-editorial)] text-2xl sm:text-3xl font-semibold tracking-tight text-[#112238]">
          Harlow &amp; Reid
        </span>
        <span className="hidden sm:inline text-[12px] tracking-[0.12em] uppercase text-[#9A7D49]">
          Advisory &amp; Legal Counsel
        </span>
        <a
          href="#harlow-consult"
          className="border border-[#112238] px-4 py-2 text-[12.5px] font-medium text-[#112238] hover:bg-[#112238] hover:text-white transition-colors whitespace-nowrap"
        >
          Schedule Briefing
        </a>
      </header>

      {/* Hero */}
      <section className="bg-[#112238] text-[#FCFCFA] px-6 sm:px-10 py-16 sm:py-22">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-8 space-y-5">
            <p className="text-[12px] uppercase tracking-[0.18em] text-[#D0B47E]">
              Disciplined Counsel for Complex Decisions
            </p>
            <h1 className="font-[family-name:var(--font-serif-editorial)] text-4xl sm:text-6xl font-medium leading-[1.06]">
              Measured advisory across corporate, tax, and private estate matters.
            </h1>
            <p className="max-w-xl text-[15.5px] leading-relaxed text-[#CBD5E1]">
              Direct senior-partner involvement, plain-language documentation, and calm execution
              from initial review through closing.
            </p>
          </div>
          <div className="md:col-span-4 border border-[#243B59] p-6 space-y-3 bg-[#152942]">
            <ShieldCheck className="h-6 w-6 text-[#D0B47E]" />
            <p className="font-[family-name:var(--font-serif-editorial)] text-xl font-medium">
              Confidential First Review
            </p>
            <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
              Every prospective instruction begins with a private scoping conversation and clear
              fee framework.
            </p>
          </div>
        </div>
      </section>

      {/* Expandable Practice Areas */}
      <section className="mx-auto max-w-5xl px-6 sm:px-10 py-16">
        <div className="mb-10">
          <p className="text-[12px] uppercase tracking-[0.16em] text-[#9A7D49]">Practice Areas</p>
          <h2 className="mt-2 font-[family-name:var(--font-serif-editorial)] text-3xl sm:text-4xl font-semibold text-[#112238]">
            Areas of Focus
          </h2>
        </div>

        <div className="divide-y divide-[#DCE0E5] border-y border-[#DCE0E5]">
          {PRACTICES.map((practice) => {
            const isOpen = openId === practice.id;
            return (
              <div key={practice.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : practice.id)}
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-[family-name:var(--font-serif-editorial)] text-2xl sm:text-3xl font-medium text-[#112238] group-hover:text-[#9A7D49] transition-colors">
                    {practice.title}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-[#9A7D49] shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-[#64748B] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="pb-7 grid grid-cols-1 md:grid-cols-12 gap-6">
                    <p className="md:col-span-7 text-[15px] leading-relaxed text-[#475569]">
                      {practice.summary}
                    </p>
                    <ul className="md:col-span-5 space-y-2 text-[13.5px] text-[#112238]">
                      {practice.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#9A7D49]">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Consultation Request */}
      <section id="harlow-consult" className="bg-[#F0F1EE] border-t border-[#DCE0E5] py-14 px-6 sm:px-10">
        <div className="mx-auto max-w-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="font-[family-name:var(--font-serif-editorial)] text-2xl sm:text-3xl font-semibold">
              Request an Initial Consultation
            </h3>
            <p className="text-[13.5px] text-[#475569]">
              Concept demonstration — fictional advisory practice.
            </p>
          </div>
          {!requested ? (
            <button
              type="button"
              onClick={() => setRequested(true)}
              className="bg-[#112238] px-6 py-3 text-[13px] font-medium text-white hover:bg-[#9A7D49] transition-colors whitespace-nowrap cursor-pointer"
            >
              Preview Request Sent
            </button>
          ) : (
            <p className="text-[13.5px] font-medium text-[#112238]">
              Preview recorded — no real enquiry dispatched.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
