import { useEffect, useState } from 'react';
import { ArrowUpRight, Monitor, Smartphone, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/studioData';
import { RestaurantDemo } from './demos/RestaurantDemo';
import { FashionDemo } from './demos/FashionDemo';
import { TechDemo } from './demos/TechDemo';
import { WellnessDemo } from './demos/WellnessDemo';
import { ServicesDemo } from './demos/ServicesDemo';
import { EcommerceDemo } from './demos/EcommerceDemo';

function ProjectThumbnail({ project }: { project: PortfolioProject }) {
  switch (project.id) {
    case 'restaurant':
      return (
        <div className="h-full w-full bg-[#FAF6F0] text-[#261812] p-5 sm:p-6 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between text-[10px] tracking-[0.14em] uppercase text-[#6D5647] border-b border-[#E5DACB] pb-2.5">
            <span className="font-[family-name:var(--font-serif-editorial)] text-[14px] font-semibold tracking-normal normal-case text-[#261812]">
              Sable &amp; Hearth
            </span>
            <span className="text-[#9C4A33]">Menu · Reserve</span>
          </div>
          <div className="grid grid-cols-12 gap-3 items-center py-3">
            <div className="col-span-7 space-y-2">
              <p className="font-[family-name:var(--font-serif-editorial)] text-[22px] sm:text-[25px] leading-[1.05] font-medium">
                Seasonal plates shaped by oak flame.
              </p>
              <span className="inline-block bg-[#9C4A33] text-[#FAF6F0] text-[9px] tracking-[0.1em] uppercase px-2.5 py-1">
                Book Table
              </span>
            </div>
            <div className="col-span-5 bg-[#261812] p-2.5 aspect-square flex items-center justify-center">
              <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
                <circle cx="40" cy="40" r="28" fill="#F1E9DD" />
                <path d="M26 42 Q40 24 56 38 Q46 56 28 48 Z" fill="#9C4A33" />
                <circle cx="34" cy="36" r="3" fill="#4E5A3F" />
              </svg>
            </div>
          </div>
          <div className="flex items-center justify-between text-[9.5px] text-[#7D6656] border-t border-[#E5DACB] pt-2">
            <span>Wood-Fired Kitchen</span>
            <span>Wed – Sun · Evening</span>
          </div>
        </div>
      );

    case 'fashion':
      return (
        <div className="h-full w-full bg-[#F7F5F2] text-[#141414] p-5 sm:p-6 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-[#DED9D1] pb-2.5">
            <span className="font-[family-name:var(--font-serif-editorial)] text-[14px] tracking-[0.16em] uppercase">
              Maison Kova
            </span>
            <span className="text-[9.5px] uppercase tracking-[0.12em] text-[#6F675F]">Bag (1)</span>
          </div>
          <div className="grid grid-cols-12 gap-4 items-center py-2">
            <div className="col-span-7 space-y-2">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#76716B]">Autumn / Winter</p>
              <p className="font-[family-name:var(--font-serif-editorial)] text-[26px] leading-[0.98]">
                Quiet form, tailored.
              </p>
              <p className="text-[10px] text-[#5C5650] border-b border-[#141414] inline-block pb-0.5">
                View Lookbook
              </p>
            </div>
            <div className="col-span-5 bg-[#ECE8E2] border border-[#DED9D1] aspect-[4/5] flex items-center justify-center p-2">
              <svg viewBox="0 0 80 100" className="w-full h-full" aria-hidden="true">
                <path
                  d="M26 16 L54 16 L64 40 L56 44 L52 34 L56 88 L24 88 L28 34 L24 44 L16 40 Z"
                  fill="#D4CCC0"
                  stroke="#141414"
                  strokeWidth="1.2"
                />
                <line x1="40" y1="16" x2="40" y2="88" stroke="#141414" strokeWidth="0.9" />
              </svg>
            </div>
          </div>
          <div className="flex justify-between text-[9.5px] text-[#6F675F] border-t border-[#DED9D1] pt-2">
            <span>Outerwear · Tailoring</span>
            <span>Small-Batch Cuts</span>
          </div>
        </div>
      );

    case 'tech':
      return (
        <div className="h-full w-full bg-[#0B1220] text-[#F1F5F9] p-5 sm:p-6 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2.5">
            <span className="font-[family-name:var(--font-display)] text-[13px] font-bold tracking-tight">
              Relaystack
            </span>
            <span className="bg-[#3B82F6] text-white text-[9px] font-medium px-2 py-0.5">
              Estimate Plan
            </span>
          </div>
          <div className="grid grid-cols-12 gap-3 items-center py-2">
            <div className="col-span-7 space-y-2">
              <p className="font-[family-name:var(--font-mono-tech)] text-[8.5px] uppercase tracking-[0.12em] text-[#60A5FA]">
                Event Routing
              </p>
              <p className="font-[family-name:var(--font-display)] text-[19px] font-bold leading-[1.12]">
                Move events cleanly across systems.
              </p>
            </div>
            <div className="col-span-5 border border-[#1E293B] bg-[#121C30] p-2.5 font-[family-name:var(--font-mono-tech)] text-[8px] leading-relaxed text-[#94A3B8]">
              <p className="text-[#60A5FA]">route(&quot;paid&quot;)</p>
              <p className="pl-2">.to(&quot;eu-west&quot;)</p>
              <p className="pl-2">.retry(4)</p>
            </div>
          </div>
          <div className="flex justify-between text-[9px] font-[family-name:var(--font-mono-tech)] text-[#64748B] border-t border-[#1E293B] pt-2">
            <span>Sync · Observe · Alert</span>
            <span>Annual / Monthly</span>
          </div>
        </div>
      );

    case 'wellness':
      return (
        <div className="h-full w-full bg-[#F2F4F0] text-[#1E241E] p-5 sm:p-6 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-[#D9E0D4] pb-2.5">
            <span className="font-[family-name:var(--font-serif-soft)] text-[14px] font-medium">
              Solis Botanica
            </span>
            <span className="bg-[#4F6552] text-[#F2F4F0] text-[9px] px-2 py-0.5">Reserve</span>
          </div>
          <div className="grid grid-cols-12 gap-3 items-center py-2">
            <div className="col-span-7 space-y-2">
              <p className="text-[9px] uppercase tracking-[0.14em] text-[#4F6552]">
                Skin &amp; Body Sanctuary
              </p>
              <p className="font-[family-name:var(--font-serif-soft)] text-[20px] leading-[1.12]">
                Calm rituals &amp; natural oils.
              </p>
            </div>
            <div className="col-span-5 bg-[#E3E8DF] border border-[#D2DACD] aspect-square flex items-center justify-center p-2">
              <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
                <circle cx="40" cy="40" r="24" fill="#F2F4F0" />
                <line x1="40" y1="60" x2="40" y2="22" stroke="#4F6552" strokeWidth="1.2" />
                <path d="M40 50 C28 44 26 34 30 29 C36 32 39 42 40 50 Z" fill="#4F6552" opacity="0.7" />
                <path d="M40 42 C52 36 54 26 50 22 C44 25 41 34 40 42 Z" fill="#4F6552" opacity="0.45" />
              </svg>
            </div>
          </div>
          <div className="flex justify-between text-[9.5px] text-[#4E574F] border-t border-[#D9E0D4] pt-2">
            <span>Facial · Body · Holistic</span>
            <span>Time Slots</span>
          </div>
        </div>
      );

    case 'services':
      return (
        <div className="h-full w-full bg-[#FCFCFA] text-[#112238] flex flex-col justify-between select-none overflow-hidden">
          <div className="bg-[#112238] text-[#FCFCFA] px-5 sm:px-6 pt-4 pb-5 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-[#243B59] pb-2">
              <span className="font-[family-name:var(--font-serif-editorial)] text-[14px] font-semibold">
                Harlow &amp; Reid
              </span>
              <span className="text-[8.5px] uppercase tracking-[0.14em] text-[#D0B47E]">
                Advisory
              </span>
            </div>
            <div className="space-y-1.5 pt-3">
              <p className="text-[8.5px] uppercase tracking-[0.16em] text-[#D0B47E]">
                Corporate &amp; Tax Counsel
              </p>
              <p className="font-[family-name:var(--font-serif-editorial)] text-[21px] leading-[1.08]">
                Measured counsel for complex decisions.
              </p>
            </div>
          </div>
          <div className="px-5 sm:px-6 py-3 bg-[#F0F1EE] flex items-center justify-between text-[9.5px] text-[#112238]">
            <span>Corporate · Tax · Estate</span>
            <span className="text-[#9A7D49] font-medium">Briefings</span>
          </div>
        </div>
      );

    case 'ecommerce':
      return (
        <div className="h-full w-full bg-[#F4F3EF] text-[#1C1C1C] p-5 sm:p-6 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-[#DDD9D0] pb-2.5">
            <span className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-tight">
              Kuro Studio Goods
            </span>
            <span className="text-[9.5px] text-[#7A4E36] font-medium">Bag · $68</span>
          </div>
          <div className="grid grid-cols-2 gap-3 py-3">
            <div className="bg-white border border-[#DDD9D0] p-2.5 flex flex-col items-center">
              <svg viewBox="0 0 80 54" className="w-full h-11" aria-hidden="true">
                <rect x="28" y="42" width="24" height="5" fill="#1C1C1C" />
                <rect x="38" y="22" width="4" height="20" fill="#333" />
                <path d="M18 24 C18 8, 62 8, 62 24 Z" fill="#1C1C1C" />
              </svg>
              <span className="mt-1.5 text-[9px] font-medium">Dome Lamp · $145</span>
            </div>
            <div className="bg-white border border-[#DDD9D0] p-2.5 flex flex-col items-center">
              <svg viewBox="0 0 80 54" className="w-full h-11" aria-hidden="true">
                <path d="M30 14 L50 14 L56 44 L24 44 Z" fill="#D7CFC2" stroke="#1C1C1C" strokeWidth="1" />
                <path d="M51 20 C62 20, 62 36, 54 38" fill="none" stroke="#1C1C1C" strokeWidth="1.5" />
              </svg>
              <span className="mt-1.5 text-[9px] font-medium">Pour Vessel · $68</span>
            </div>
          </div>
          <div className="flex justify-between text-[9.5px] text-[#66635B] border-t border-[#DDD9D0] pt-2">
            <span>Lighting · Ceramic · Textiles</span>
            <span>Live Bag</span>
          </div>
        </div>
      );
  }
}

function renderDemoContent(id: PortfolioProject['id']) {
  switch (id) {
    case 'restaurant':
      return <RestaurantDemo />;
    case 'fashion':
      return <FashionDemo />;
    case 'tech':
      return <TechDemo />;
    case 'wellness':
      return <WellnessDemo />;
    case 'services':
      return <ServicesDemo />;
    case 'ecommerce':
      return <EcommerceDemo />;
  }
}

export function PortfolioSection() {
  const [filter, setFilter] = useState<PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  const filteredProjects = PORTFOLIO_PROJECTS.filter((project) =>
    filter === 'All' ? true : project.category === filter
  );

  return (
    <section
      id="work"
      className="scroll-mt-16 bg-[#080808] border-b border-[#292929] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3">
            <p className="text-[13px] font-medium tracking-[0.14em] uppercase text-[#A0A0A0]">
              Portfolio · Interactive Concept Demonstrations
            </p>
            <h2
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-white leading-[1.05]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              SELECTED WORK
            </h2>
          </div>

          <p className="max-w-[44ch] text-[14.5px] leading-[1.6] text-[#A0A0A0]">
            Six fictional concept websites across distinct industries — each with its own visual
            identity and interactive features. These are design demonstrations, not client work.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 pb-10 mb-10 border-b border-[#292929]"
          role="tablist"
          aria-label="Filter concept projects by industry"
        >
          {PORTFOLIO_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={filter === category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 text-[13px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                filter === category
                  ? 'border-white bg-white text-[#080808]'
                  : 'border-[#292929] bg-[#111111] text-[#A0A0A0] hover:border-white hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col border border-[#292929] bg-[#171717] transition-colors duration-200 hover:border-[#666666]"
            >
              {/* Distinct Website Preview Window */}
              <button
                type="button"
                onClick={() => {
                  setViewportMode('desktop');
                  setActiveProject(project);
                }}
                aria-label={`Open interactive concept demo for ${project.name}`}
                className="relative block w-full aspect-[16/11] overflow-hidden border-b border-[#292929] text-left cursor-pointer"
              >
                <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                  <ProjectThumbnail project={project} />
                </div>
              </button>

              {/* Card Details */}
              <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#A0A0A0]">
                    <span>{project.industryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Concept Demonstration</span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-[21px] font-semibold tracking-tight text-white">
                    {project.name}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#A0A0A0]">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#292929]">
                  <span className="text-[12px] text-[#A0A0A0] truncate">
                    {project.highlights}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setViewportMode('desktop');
                      setActiveProject(project);
                    }}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white hover:text-[#A0A0A0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>View Website</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-Screen Interactive Demo Viewer Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.name} interactive concept demonstration`}
          className="fixed inset-0 z-[70] flex flex-col bg-[#080808] animate-fade-in"
        >
          {/* Preview Chrome Bar */}
          <div className="h-14 shrink-0 border-b border-[#292929] bg-[#111111] px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-[family-name:var(--font-display)] text-[14px] font-semibold text-white truncate">
                {activeProject.name}
              </span>
              <span className="hidden sm:inline text-[#292929]" aria-hidden="true">
                |
              </span>
              <span className="hidden sm:inline text-[12.5px] text-[#A0A0A0] whitespace-nowrap">
                {activeProject.industryLabel} · Fictional Concept Demo
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Viewport Mode Toggle (desktop screens) */}
              <div className="hidden md:flex items-center border border-[#292929] bg-[#080808] p-0.5">
                <button
                  type="button"
                  onClick={() => setViewportMode('desktop')}
                  aria-pressed={viewportMode === 'desktop'}
                  aria-label="Desktop preview width"
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] transition-colors cursor-pointer ${
                    viewportMode === 'desktop'
                      ? 'bg-white text-[#080808] font-medium'
                      : 'text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewportMode('mobile')}
                  aria-pressed={viewportMode === 'mobile'}
                  aria-label="Mobile preview width"
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] transition-colors cursor-pointer ${
                    viewportMode === 'mobile'
                      ? 'bg-white text-[#080808] font-medium'
                      : 'text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mobile</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close concept website preview"
                className="inline-flex h-9 items-center gap-1.5 border border-[#292929] bg-[#171717] px-3 text-[12.5px] font-medium text-white hover:border-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Scrollable Interactive Concept Canvas */}
          <div className="flex-1 overflow-y-auto bg-[#080808] flex justify-center">
            <div
              className={`w-full transition-all duration-300 ${
                viewportMode === 'mobile'
                  ? 'max-w-[400px] my-6 border border-[#292929] shadow-2xl overflow-y-auto max-h-[calc(100svh-6rem)]'
                  : 'min-h-full'
              }`}
            >
              {renderDemoContent(activeProject.id)}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
