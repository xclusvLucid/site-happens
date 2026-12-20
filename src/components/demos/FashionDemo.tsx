import { useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';

type CollectionTab = 'All' | 'Outerwear' | 'Tailoring' | 'Essentials';

interface Garment {
  id: string;
  name: string;
  category: Exclude<CollectionTab, 'All'>;
  price: number;
  fabric: string;
  swatch: string;
  silhouette: 'coat' | 'blazer' | 'knit' | 'trouser';
}

const GARMENTS: Garment[] = [
  {
    id: 'coat-01',
    name: 'No. 04 Belted Trench',
    category: 'Outerwear',
    price: 380,
    fabric: 'Brushed cotton twill · Stone',
    swatch: '#D4CCC0',
    silhouette: 'coat',
  },
  {
    id: 'blazer-01',
    name: 'Double-Faced Wool Jacket',
    category: 'Tailoring',
    price: 295,
    fabric: 'Merino blend · Charcoal',
    swatch: '#302F2D',
    silhouette: 'blazer',
  },
  {
    id: 'knit-01',
    name: 'Ribbed Funnel Knit',
    category: 'Essentials',
    price: 160,
    fabric: 'Fine alpaca wool · Espresso',
    swatch: '#5E4B3E',
    silhouette: 'knit',
  },
  {
    id: 'trouser-01',
    name: 'Pleated Wide Trouser',
    category: 'Tailoring',
    price: 210,
    fabric: 'Fluid tropical wool · Bone',
    swatch: '#E5DFD5',
    silhouette: 'trouser',
  },
];

function GarmentIllustration({ silhouette, color }: { silhouette: Garment['silhouette']; color: string }) {
  return (
    <svg viewBox="0 0 220 260" className="w-full h-full" aria-hidden="true">
      <rect width="220" height="260" fill="#ECE8E2" />
      {silhouette === 'coat' && (
        <g fill={color} stroke="#141414" strokeWidth="1.2">
          <path d="M84 44 L136 44 L158 96 L142 104 L136 86 L144 218 L76 218 L84 86 L78 104 L62 96 Z" />
          <line x1="110" y1="44" x2="110" y2="218" stroke="#141414" strokeWidth="1" />
          <rect x="82" y="128" width="56" height="8" fill="#141414" opacity="0.18" />
        </g>
      )}
      {silhouette === 'blazer' && (
        <g fill={color} stroke="#141414" strokeWidth="1.2">
          <path d="M82 54 L138 54 L164 114 L144 122 L134 94 L136 196 L84 196 L86 94 L76 122 L56 114 Z" />
          <path d="M98 54 L110 104 L122 54" fill="none" stroke="#FAF8F5" strokeWidth="1.2" />
          <circle cx="110" cy="140" r="2.5" fill="#FAF8F5" />
          <circle cx="110" cy="156" r="2.5" fill="#FAF8F5" />
        </g>
      )}
      {silhouette === 'knit' && (
        <g fill={color} stroke="#141414" strokeWidth="1.2">
          <path d="M92 50 L128 50 L128 66 L158 94 L150 182 L134 182 L132 110 L132 204 L88 204 L88 110 L86 182 L70 182 L62 94 L92 66 Z" />
          <line x1="88" y1="192" x2="132" y2="192" stroke="#FAF8F5" strokeWidth="1" opacity="0.5" />
        </g>
      )}
      {silhouette === 'trouser' && (
        <g fill={color} stroke="#141414" strokeWidth="1.2">
          <path d="M78 46 L142 46 L148 214 L114 214 L110 116 L106 214 L72 214 Z" />
          <line x1="78" y1="60" x2="142" y2="60" stroke="#141414" strokeWidth="1" />
          <line x1="94" y1="60" x2="90" y2="214" stroke="#141414" strokeWidth="0.7" opacity="0.35" />
          <line x1="126" y1="60" x2="130" y2="214" stroke="#141414" strokeWidth="0.7" opacity="0.35" />
        </g>
      )}
    </svg>
  );
}

export function FashionDemo() {
  const [collection, setCollection] = useState<CollectionTab>('All');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<Array<{ id: string; size: string; qty: number }>>([
    { id: 'coat-01', size: 'M', qty: 1 },
  ]);

  const visibleGarments = GARMENTS.filter((g) =>
    collection === 'All' ? true : g.category === collection
  );

  const addToBag = (id: string) => {
    const size = selectedSizes[id] || 'M';
    setBag((prev) => {
      const idx = prev.findIndex((i) => i.id === id && i.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { id, size, qty: 1 }];
    });
    setBagOpen(true);
  };

  const updateQty = (id: string, size: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const totalCount = bag.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = bag.reduce((sum, i) => {
    const g = GARMENTS.find((item) => item.id === i.id);
    return sum + (g ? g.price * i.qty : 0);
  }, 0);

  return (
    <div className="min-h-full bg-[#F7F5F2] text-[#141414] font-[family-name:var(--font-body)] relative">
      {/* Header */}
      <header className="border-b border-[#DED9D1] px-6 sm:px-10 py-5 flex items-center justify-between gap-4">
        <span className="font-[family-name:var(--font-serif-editorial)] text-2xl sm:text-3xl tracking-[0.14em] uppercase font-medium">
          Maison Kova
        </span>
        <button
          type="button"
          onClick={() => setBagOpen(true)}
          className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#141414] hover:text-[#6F675F] transition-colors cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Bag ({totalCount})</span>
        </button>
      </header>

      {/* Editorial Hero */}
      <section className="mx-auto max-w-6xl px-6 sm:px-10 py-14 sm:py-20 grid grid-cols-1 md:grid-cols-12 gap-10 items-end border-b border-[#DED9D1]">
        <div className="md:col-span-7 space-y-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#6F675F]">
            Autumn / Winter Lookbook
          </p>
          <h1 className="font-[family-name:var(--font-serif-editorial)] text-5xl sm:text-7xl font-normal leading-[0.98] tracking-tight text-[#141414]">
            Quiet form, tailored for movement.
          </h1>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#5C5650]">
            Structured outerwear and natural fibres released in small, numbered seasonal runs.
          </p>
        </div>
        <div className="md:col-span-5 flex md:justify-end">
          <div className="w-full max-w-xs aspect-[4/5] overflow-hidden border border-[#DED9D1]">
            <GarmentIllustration silhouette="coat" color="#D4CCC0" />
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="mx-auto max-w-6xl px-6 sm:px-10 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <h2 className="text-[12px] uppercase tracking-[0.2em] text-[#6F675F]">
            Current Collection
          </h2>
          <div className="flex flex-wrap gap-5 text-[13px]">
            {(['All', 'Outerwear', 'Tailoring', 'Essentials'] as CollectionTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setCollection(tab)}
                className={`pb-1 transition-colors cursor-pointer ${
                  collection === tab
                    ? 'border-b border-[#141414] text-[#141414] font-medium'
                    : 'text-[#76716B] hover:text-[#141414]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {visibleGarments.map((item) => {
            const activeSize = selectedSizes[item.id] || 'M';
            return (
              <article key={item.id} className="flex flex-col">
                <div className="aspect-[11/13] overflow-hidden border border-[#E2DDD6] bg-[#ECE8E2]">
                  <GarmentIllustration silhouette={item.silhouette} color={item.swatch} />
                </div>
                <div className="pt-4 space-y-1 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-medium text-[#141414]">{item.name}</h3>
                    <span className="text-[14px] text-[#141414] tabular-nums">${item.price}</span>
                  </div>
                  <p className="text-[12.5px] text-[#6F675F]">{item.fabric}</p>
                </div>

                <div className="pt-4 space-y-3">
                  <div className="flex items-center gap-2">
                    {['S', 'M', 'L'].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSizes((prev) => ({ ...prev, [item.id]: sz }))}
                        className={`h-8 w-8 text-[11px] border transition-colors cursor-pointer ${
                          activeSize === sz
                            ? 'border-[#141414] bg-[#141414] text-[#F7F5F2]'
                            : 'border-[#CFC9C0] text-[#5C5650] hover:border-[#141414]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => addToBag(item.id)}
                    className="w-full border border-[#141414] py-2.5 text-[11.5px] uppercase tracking-[0.14em] text-[#141414] hover:bg-[#141414] hover:text-[#F7F5F2] transition-colors cursor-pointer"
                  >
                    Add to Bag
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bag Drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
          <div className="w-full max-w-sm bg-[#F7F5F2] text-[#141414] h-full flex flex-col border-l border-[#DED9D1]">
            <div className="px-6 py-5 border-b border-[#DED9D1] flex items-center justify-between">
              <h3 className="text-[12px] uppercase tracking-[0.18em] font-medium">
                Garment Bag ({totalCount})
              </h3>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close garment bag"
                className="p-1 text-[#5C5650] hover:text-[#141414] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#DED9D1]">
              {bag.length === 0 ? (
                <p className="py-8 text-[14px] text-[#6F675F]">Your bag is currently empty.</p>
              ) : (
                bag.map((entry) => {
                  const g = GARMENTS.find((x) => x.id === entry.id);
                  if (!g) return null;
                  return (
                    <div key={`${entry.id}-${entry.size}`} className="py-4 flex justify-between gap-4">
                      <div>
                        <p className="text-[14px] font-medium">{g.name}</p>
                        <p className="text-[12px] text-[#6F675F] mt-0.5">
                          Size {entry.size} · ${g.price}
                        </p>
                        <div className="flex items-center gap-3 mt-3">
                          <button
                            type="button"
                            onClick={() => updateQty(entry.id, entry.size, -1)}
                            aria-label="Decrease quantity"
                            className="h-7 w-7 border border-[#CFC9C0] flex items-center justify-center hover:border-[#141414] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-[13px] tabular-nums">{entry.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(entry.id, entry.size, 1)}
                            aria-label="Increase quantity"
                            className="h-7 w-7 border border-[#CFC9C0] flex items-center justify-center hover:border-[#141414] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <span className="text-[14px] tabular-nums">
                        ${g.price * entry.qty}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            <div className="p-6 border-t border-[#DED9D1] space-y-3">
              <div className="flex justify-between text-[14px]">
                <span className="text-[#6F675F]">Subtotal</span>
                <span className="font-semibold tabular-nums">${subtotal}</span>
              </div>
              <p className="text-[11.5px] text-[#6F675F]">
                Concept demonstration only — checkout is disabled.
              </p>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="w-full bg-[#141414] py-3 text-[12px] uppercase tracking-[0.14em] text-[#F7F5F2] cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
