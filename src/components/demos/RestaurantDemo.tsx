import { useState } from 'react';
import { CalendarDays, Check, Clock, MapPin, Users } from 'lucide-react';

type MenuTab = 'Starters' | 'Wood-Fired' | 'Cellar';

const MENU_ITEMS: Record<
  MenuTab,
  Array<{ name: string; desc: string; price: string; tag?: string }>
> = {
  Starters: [
    {
      name: 'Charred Flatbread & Cultured Butter',
      desc: 'Sourdough baked directly on stone hearth, smoked sea salt, wild thyme honey.',
      price: '$9',
      tag: 'Vegetarian',
    },
    {
      name: 'Roasted Heirloom Beets',
      desc: 'Whipped goat curd, crushed pistachio, blood orange reduction, dill oil.',
      price: '$14',
      tag: 'Gluten-Free',
    },
    {
      name: 'Seared Yellowfin Crudo',
      desc: 'Pickled green chilli, fennel pollen, cold-pressed olive oil, sea lettuce.',
      price: '$19',
      tag: 'Gluten-Free',
    },
    {
      name: 'Smoked Bone Marrow',
      desc: 'Parsley shallot salad, grilled country levain, caper jus.',
      price: '$17',
    },
  ],
  'Wood-Fired': [
    {
      name: 'Ember-Roasted Sea Bass',
      desc: 'Braised leek heart, saffron shellfish broth, crispy coastal herbs.',
      price: '$34',
      tag: 'Gluten-Free',
    },
    {
      name: 'Dry-Aged Ribeye for Two',
      desc: 'Oak-grilled 650g cut, charred baby gem, black peppercorn butter.',
      price: '$78',
      tag: 'Gluten-Free',
    },
    {
      name: 'Wild Mushroom Agnolotti',
      desc: 'Brown butter emulsion, aged pecorino, toasted hazelnut, crisp sage.',
      price: '$26',
      tag: 'Vegetarian',
    },
    {
      name: 'Coal-Baked Cauliflower Steak',
      desc: 'Spiced tahini purée, pomegranate seeds, pine nut gremolata.',
      price: '$24',
      tag: 'Vegetarian',
    },
  ],
  Cellar: [
    {
      name: 'Chenin Blanc, Swartland 2023',
      desc: 'Mineral-driven with notes of white peach, wet stone, and almond blossom.',
      price: '$14 / $58',
    },
    {
      name: 'Pinot Noir, Hemel-en-Aarde 2022',
      desc: 'Bright red cherry, dried rose petal, delicate cedar spice.',
      price: '$16 / $68',
    },
    {
      name: 'Roasted Fig Old Fashioned',
      desc: 'Small-batch bourbon, charred fig reduction, orange peel bitters.',
      price: '$15',
    },
    {
      name: 'Botanical Citrus Spritz',
      desc: 'Zero-proof bitter orange, rosemary tonic, grapefruit wheel.',
      price: '$10',
      tag: 'Vegetarian',
    },
  ],
};

export function RestaurantDemo() {
  const [activeTab, setActiveTab] = useState<MenuTab>('Wood-Fired');
  const [dietaryFilter, setDietaryFilter] = useState<'All' | 'Vegetarian' | 'Gluten-Free'>('All');
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState('2026-12-26');
  const [time, setTime] = useState('19:30');
  const [guestName, setGuestName] = useState('');
  const [reserved, setReserved] = useState(false);

  const items = MENU_ITEMS[activeTab].filter((item) =>
    dietaryFilter === 'All' ? true : item.tag === dietaryFilter
  );

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    setReserved(true);
  };

  return (
    <div className="min-h-full bg-[#FAF6F0] text-[#261812] font-[family-name:var(--font-body)]">
      {/* Header */}
      <header className="border-b border-[#E5DACB] px-6 sm:px-10 py-5 flex items-center justify-between gap-4">
        <span className="font-[family-name:var(--font-serif-editorial)] text-2xl sm:text-3xl font-semibold tracking-tight text-[#261812]">
          Sable &amp; Hearth
        </span>
        <nav className="hidden sm:flex items-center gap-7 text-[13px] tracking-[0.06em] uppercase text-[#6D5647]">
          <a href="#sable-menu" className="hover:text-[#9C4A33] transition-colors">
            Menu
          </a>
          <a href="#sable-philosophy" className="hover:text-[#9C4A33] transition-colors">
            Kitchen
          </a>
          <a href="#sable-reserve" className="hover:text-[#9C4A33] transition-colors">
            Reserve
          </a>
        </nav>
        <a
          href="#sable-reserve"
          className="bg-[#9C4A33] px-4 py-2 text-[12px] font-medium tracking-[0.06em] uppercase text-[#FAF6F0] hover:bg-[#823C28] transition-colors whitespace-nowrap"
        >
          Book a Table
        </a>
      </header>

      {/* Hero Split */}
      <section className="mx-auto max-w-6xl px-6 sm:px-10 py-14 sm:py-20 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-6 space-y-6">
          <p className="text-[12px] tracking-[0.18em] uppercase text-[#9C4A33]">
            Open Fire Dining · Evening Service
          </p>
          <h1 className="font-[family-name:var(--font-serif-editorial)] text-5xl sm:text-6xl font-medium leading-[1.03] tracking-tight text-[#261812]">
            Seasonal plates shaped by oak flame and patience.
          </h1>
          <p className="max-w-md text-[15px] leading-relaxed text-[#624D40]">
            A neighbourhood dining room built around a single stone hearth, local harvests, and an
            unhurried evening menu designed to be shared.
          </p>
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <a
              href="#sable-menu"
              className="border-b border-[#261812] pb-1 text-[13px] font-medium uppercase tracking-[0.1em] text-[#261812] hover:text-[#9C4A33] hover:border-[#9C4A33] transition-colors"
            >
              Explore Evening Menu
            </a>
            <span className="text-[13px] text-[#7D6656]">Wed – Sun · 17:30 to 23:00</span>
          </div>
        </div>

        {/* Art-directed culinary illustration */}
        <div className="md:col-span-6 bg-[#261812] p-8 sm:p-10 text-[#FAF6F0] relative overflow-hidden">
          <svg
            viewBox="0 0 420 300"
            className="w-full h-auto"
            role="img"
            aria-label="Abstract architectural hearth and plated dish composition"
          >
            <rect width="420" height="300" fill="#261812" />
            <circle cx="210" cy="150" r="108" fill="none" stroke="#9C4A33" strokeWidth="1" opacity="0.55" />
            <circle cx="210" cy="150" r="84" fill="#F1E9DD" />
            <circle cx="210" cy="150" r="64" fill="none" stroke="#C9B9A6" strokeWidth="1" />
            <path d="M168 152 Q205 110 250 144 Q225 182 178 170 Z" fill="#9C4A33" opacity="0.88" />
            <circle cx="192" cy="138" r="7" fill="#4E5A3F" />
            <circle cx="222" cy="162" r="5" fill="#4E5A3F" />
            <circle cx="235" cy="132" r="4" fill="#261812" />
            <path d="M40 258 L380 258" stroke="#624D40" strokeWidth="1" />
            <text
              x="210"
              y="282"
              textAnchor="middle"
              fill="#D6C5B1"
              fontSize="11"
              letterSpacing="3"
              fontFamily="Georgia, serif"
            >
              HEARTH NO. 04 · AUTUMN MENU
            </text>
          </svg>
        </div>
      </section>

      {/* Interactive Menu */}
      <section id="sable-menu" className="bg-[#F1E9DD] border-y border-[#E0D3C1] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#9C4A33]">The Menu</p>
              <h2 className="mt-2 font-[family-name:var(--font-serif-editorial)] text-4xl font-semibold text-[#261812]">
                Tonight&apos;s Selection
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
              {(['Starters', 'Wood-Fired', 'Cellar'] as MenuTab[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    activeTab === tab
                      ? 'bg-[#261812] text-[#FAF6F0]'
                      : 'bg-[#FAF6F0] text-[#5C4638] hover:text-[#261812]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 pb-6 border-b border-[#D8C8B4] text-[13px]">
            <span className="text-[#7D6656]">Filter:</span>
            {(['All', 'Vegetarian', 'Gluten-Free'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setDietaryFilter(option)}
                className={`transition-colors cursor-pointer ${
                  dietaryFilter === option
                    ? 'text-[#9C4A33] font-semibold underline underline-offset-4'
                    : 'text-[#6D5647] hover:text-[#261812]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="divide-y divide-[#D8C8B4]">
            {items.length > 0 ? (
              items.map((item) => (
                <div
                  key={item.name}
                  className="py-6 flex items-start justify-between gap-6"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <h3 className="font-[family-name:var(--font-serif-editorial)] text-2xl font-semibold text-[#261812]">
                        {item.name}
                      </h3>
                      {item.tag && (
                        <span className="text-[12px] italic text-[#4E5A3F]">{item.tag}</span>
                      )}
                    </div>
                    <p className="max-w-xl text-[14px] text-[#624D40] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <span className="text-[15px] font-medium text-[#261812] tabular-nums shrink-0 pt-1">
                    {item.price}
                  </span>
                </div>
              ))
            ) : (
              <p className="py-8 text-[14px] text-[#6D5647]">
                No dishes match this dietary filter in {activeTab}. Try another category or view
                all dishes.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Kitchen Note */}
      <section id="sable-philosophy" className="mx-auto max-w-5xl px-6 sm:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-[#E5DACB] pb-14">
          <div>
            <MapPin className="h-4 w-4 text-[#9C4A33] mb-3" />
            <h3 className="font-[family-name:var(--font-serif-editorial)] text-2xl font-semibold">
              The Dining Room
            </h3>
            <p className="mt-2 text-[14px] text-[#624D40]">
              14 Olive Row, Concept Quarter. Intimate 42-seat room with open hearth counter.
            </p>
          </div>
          <div>
            <Clock className="h-4 w-4 text-[#9C4A33] mb-3" />
            <h3 className="font-[family-name:var(--font-serif-editorial)] text-2xl font-semibold">
              Service Hours
            </h3>
            <p className="mt-2 text-[14px] text-[#624D40]">
              Wednesday to Sunday, 17:30 – 23:00. Sunday long lunch from 12:00.
            </p>
          </div>
          <div>
            <Users className="h-4 w-4 text-[#9C4A33] mb-3" />
            <h3 className="font-[family-name:var(--font-serif-editorial)] text-2xl font-semibold">
              Private Tables
            </h3>
            <p className="mt-2 text-[14px] text-[#624D40]">
              Set feasting menus available for groups of 8 to 14 guests by advance request.
            </p>
          </div>
        </div>
      </section>

      {/* Reservation Interactive Section */}
      <section id="sable-reserve" className="mx-auto max-w-3xl px-6 sm:px-10 pb-20">
        <div className="border border-[#D8C8B4] bg-white p-7 sm:p-10">
          <div className="text-center mb-8">
            <CalendarDays className="h-5 w-5 text-[#9C4A33] mx-auto mb-2" />
            <h2 className="font-[family-name:var(--font-serif-editorial)] text-3xl sm:text-4xl font-semibold">
              Reserve a Table
            </h2>
            <p className="mt-2 text-[14px] text-[#6D5647]">
              Interactive concept preview — no real booking is created.
            </p>
          </div>

          {!reserved ? (
            <form onSubmit={handleReserve} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block text-[12px] uppercase tracking-[0.08em] text-[#6D5647]">
                  Guests
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-1.5 w-full border border-[#D8C8B4] bg-[#FAF6F0] px-3 py-2.5 text-[14px] text-[#261812]"
                  >
                    {['1', '2', '3', '4', '5', '6', '8'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-[12px] uppercase tracking-[0.08em] text-[#6D5647]">
                  Date
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 w-full border border-[#D8C8B4] bg-[#FAF6F0] px-3 py-2.5 text-[14px] text-[#261812]"
                  />
                </label>

                <label className="block text-[12px] uppercase tracking-[0.08em] text-[#6D5647]">
                  Time
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="mt-1.5 w-full border border-[#D8C8B4] bg-[#FAF6F0] px-3 py-2.5 text-[14px] text-[#261812]"
                  >
                    {['17:30', '18:30', '19:30', '20:30', '21:15'].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block text-[12px] uppercase tracking-[0.08em] text-[#6D5647]">
                Name for the reservation
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full border border-[#D8C8B4] bg-[#FAF6F0] px-3.5 py-2.5 text-[14px] text-[#261812]"
                />
              </label>

              <button
                type="submit"
                className="w-full bg-[#261812] py-3.5 text-[13px] font-medium tracking-[0.1em] uppercase text-[#FAF6F0] hover:bg-[#9C4A33] transition-colors cursor-pointer"
              >
                Preview Reservation Confirmation
              </button>
            </form>
          ) : (
            <div className="bg-[#FAF6F0] border border-[#D8C8B4] p-6 text-center space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center bg-[#4E5A3F] text-white">
                <Check className="h-5 w-5" />
              </span>
              <h3 className="font-[family-name:var(--font-serif-editorial)] text-2xl font-semibold">
                Table held for {guestName || 'Guest'}
              </h3>
              <p className="text-[14px] text-[#624D40]">
                {guests} guests · {date} at {time}
              </p>
              <p className="text-[12px] text-[#7D6656]">
                Demonstration only — no real restaurant booking was sent.
              </p>
              <button
                type="button"
                onClick={() => setReserved(false)}
                className="mt-2 border border-[#261812] px-4 py-2 text-[12px] uppercase tracking-[0.08em] text-[#261812] hover:bg-[#261812] hover:text-white transition-colors cursor-pointer"
              >
                Adjust Details
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
