import { useState } from 'react';
import { Check } from 'lucide-react';

type RitualCategory = 'Facial' | 'Body' | 'Holistic';

const TREATMENTS: Array<{
  id: string;
  category: RitualCategory;
  name: string;
  duration: string;
  price: number;
  summary: string;
}> = [
  {
    id: 'fac-1',
    category: 'Facial',
    name: 'Mineral Calm Facial',
    duration: '60 min',
    price: 95,
    summary: 'Soothing botanical cleanse, cool jade drainage, and oat-ceramide barrier mask.',
  },
  {
    id: 'fac-2',
    category: 'Facial',
    name: 'Luminous Sculpt Ritual',
    duration: '75 min',
    price: 120,
    summary: 'Slow buccal release and herbal steam infusion to restore tone and radiance.',
  },
  {
    id: 'bod-1',
    category: 'Body',
    name: 'Warm Basalt & Cedar Oil',
    duration: '75 min',
    price: 115,
    summary: 'Steady restorative pressure using heated river stone and cedarwood essence.',
  },
  {
    id: 'hol-1',
    category: 'Holistic',
    name: 'Quiet Breath & Scalp Therapy',
    duration: '50 min',
    price: 80,
    summary: 'Aromatherapy scalp work paired with guided nervous-system decompression.',
  },
];

const SLOTS = ['09:30', '11:00', '13:30', '15:15', '17:00'];

export function WellnessDemo() {
  const [cat, setCat] = useState<RitualCategory>('Facial');
  const [selectedTreatmentId, setSelectedTreatmentId] = useState('fac-1');
  const [selectedSlot, setSelectedSlot] = useState('11:00');
  const [confirmed, setConfirmed] = useState(false);

  const filtered = TREATMENTS.filter((t) => t.category === cat);
  const selectedTreatment =
    TREATMENTS.find((t) => t.id === selectedTreatmentId) || TREATMENTS[0];

  return (
    <div className="min-h-full bg-[#F2F4F0] text-[#1E241E] font-[family-name:var(--font-body)]">
      <header className="border-b border-[#D9E0D4] px-6 sm:px-10 py-5 flex items-center justify-between">
        <span className="font-[family-name:var(--font-serif-soft)] text-xl sm:text-2xl font-medium tracking-tight text-[#1E241E]">
          Solis Botanica
        </span>
        <a
          href="#solis-book"
          className="bg-[#4F6552] px-4 py-2 text-[12.5px] font-medium text-[#F2F4F0] hover:bg-[#3F5242] transition-colors whitespace-nowrap"
        >
          Reserve Ritual
        </a>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 sm:px-10 py-14 sm:py-20 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7 space-y-5">
          <p className="text-[12px] tracking-[0.16em] uppercase text-[#4F6552]">
            Botanical Skin &amp; Body Sanctuary
          </p>
          <h1 className="font-[family-name:var(--font-serif-soft)] text-4xl sm:text-5xl font-normal leading-[1.1] text-[#1E241E]">
            Unrushed care shaped around calm rituals and natural oils.
          </h1>
          <p className="max-w-md text-[15px] leading-relaxed text-[#4E574F]">
            Quiet treatment suites designed for restorative facials, slow bodywork, and intentional
            rest.
          </p>
        </div>

        <div className="md:col-span-5">
          <svg
            viewBox="0 0 320 260"
            className="w-full h-auto border border-[#D4DCD0] bg-[#E3E8DF]"
            aria-label="Botanical leaf line artwork"
          >
            <rect width="320" height="260" fill="#E3E8DF" />
            <circle cx="160" cy="130" r="88" fill="#F2F4F0" />
            <path
              d="M160 198 C160 130, 160 90, 160 64"
              stroke="#4F6552"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M160 170 C130 156, 118 134, 126 116 C144 122, 156 144, 160 170 Z"
              fill="#4F6552"
              opacity="0.72"
            />
            <path
              d="M160 144 C190 130, 202 108, 194 90 C176 96, 164 118, 160 144 Z"
              fill="#4F6552"
              opacity="0.5"
            />
            <path
              d="M160 112 C136 102, 128 84, 134 72 C148 76, 158 92, 160 112 Z"
              fill="#4F6552"
              opacity="0.4"
            />
          </svg>
        </div>
      </section>

      {/* Treatment Menu + Interactive Slot Picker */}
      <section id="solis-book" className="bg-[#E3E8DF] border-t border-[#D2DACD] py-16">
        <div className="mx-auto max-w-5xl px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap gap-2">
              {(['Facial', 'Body', 'Holistic'] as RitualCategory[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setCat(item);
                    setConfirmed(false);
                  }}
                  className={`px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    cat === item
                      ? 'bg-[#4F6552] text-[#F2F4F0]'
                      : 'bg-[#F2F4F0] text-[#4E574F] hover:text-[#1E241E]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filtered.map((item) => {
                const active = selectedTreatmentId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedTreatmentId(item.id);
                      setConfirmed(false);
                    }}
                    className={`w-full text-left p-5 border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#4F6552] bg-[#F2F4F0]'
                        : 'border-[#CFD7CA] bg-[#ECF0EA] hover:border-[#4F6552]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-[family-name:var(--font-serif-soft)] text-xl font-medium text-[#1E241E]">
                        {item.name}
                      </h3>
                      <span className="text-[14px] font-medium tabular-nums">
                        ${item.price}
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px] text-[#4F6552]">{item.duration}</p>
                    <p className="mt-2 text-[13.5px] text-[#4E574F] leading-relaxed">
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#F2F4F0] border border-[#CFD7CA] p-6 sm:p-7 space-y-6">
              <div>
                <p className="text-[11.5px] uppercase tracking-[0.14em] text-[#4F6552]">
                  Selected Ritual
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-serif-soft)] text-2xl font-medium">
                  {selectedTreatment.name}
                </h3>
                <p className="mt-1 text-[13.5px] text-[#4E574F] tabular-nums">
                  {selectedTreatment.duration} · ${selectedTreatment.price}
                </p>
              </div>

              <div>
                <p className="text-[12px] font-medium text-[#1E241E] mb-3">
                  Choose an appointment time
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setSelectedSlot(slot);
                        setConfirmed(false);
                      }}
                      className={`py-2 text-[13px] border tabular-nums transition-colors cursor-pointer ${
                        selectedSlot === slot
                          ? 'border-[#4F6552] bg-[#4F6552] text-[#F2F4F0]'
                          : 'border-[#C8D1C2] text-[#3E473F] hover:border-[#4F6552]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {!confirmed ? (
                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="w-full bg-[#1E241E] py-3 text-[13px] font-medium text-[#F2F4F0] hover:bg-[#4F6552] transition-colors cursor-pointer"
                >
                  Preview Appointment Summary
                </button>
              ) : (
                <div className="border border-[#4F6552] bg-[#E8EFE6] p-4 flex items-start gap-3">
                  <Check className="h-4 w-4 text-[#4F6552] mt-0.5 shrink-0" />
                  <div className="text-[13px] space-y-1">
                    <p className="font-medium text-[#1E241E]">
                      {selectedTreatment.name} at {selectedSlot}
                    </p>
                    <p className="text-[#4E574F]">
                      Concept preview only — no real booking submitted.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
