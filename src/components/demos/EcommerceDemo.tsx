import { useState } from 'react';
import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';

type ProductCategory = 'All' | 'Lighting' | 'Ceramic' | 'Textiles';

interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  price: number;
  note: string;
  kind: 'lamp' | 'vessel' | 'throw' | 'mug';
}

const PRODUCTS: Product[] = [
  {
    id: 'kuro-lamp',
    name: 'Dome Desk Lamp',
    category: 'Lighting',
    price: 145,
    note: 'Matte spun steel · Warm 2700K LED',
    kind: 'lamp',
  },
  {
    id: 'kuro-vessel',
    name: 'Hand-Thrown Pour Vessel',
    category: 'Ceramic',
    price: 68,
    note: 'Speckled stoneware · 600ml',
    kind: 'vessel',
  },
  {
    id: 'kuro-mug',
    name: 'Fluted Morning Tumbler',
    category: 'Ceramic',
    price: 34,
    note: 'Raw rim finish · Set of 2',
    kind: 'mug',
  },
  {
    id: 'kuro-throw',
    name: 'Woven Linen Throw',
    category: 'Textiles',
    price: 112,
    note: 'Washed Belgian flax · Oat',
    kind: 'throw',
  },
];

function ObjectArt({ kind }: { kind: Product['kind'] }) {
  return (
    <svg viewBox="0 0 220 170" className="w-full h-full" aria-hidden="true">
      <rect width="220" height="170" fill="#E8E5DD" />
      <ellipse cx="110" cy="138" rx="52" ry="8" fill="#1C1C1C" opacity="0.08" />
      {kind === 'lamp' && (
        <g>
          <rect x="86" y="128" width="48" height="8" fill="#1C1C1C" />
          <rect x="107" y="72" width="6" height="58" fill="#333333" />
          <path d="M62 74 C62 36, 158 36, 158 74 Z" fill="#1C1C1C" />
          <ellipse cx="110" cy="74" rx="48" ry="6" fill="#7A4E36" opacity="0.85" />
        </g>
      )}
      {kind === 'vessel' && (
        <g>
          <path d="M88 52 L132 52 L144 132 L76 132 Z" fill="#D7CFC2" stroke="#1C1C1C" strokeWidth="1.2" />
          <path d="M134 68 C156 68, 156 106, 141 112" fill="none" stroke="#1C1C1C" strokeWidth="3" />
          <path d="M88 52 L70 46 L86 64" fill="#D7CFC2" stroke="#1C1C1C" strokeWidth="1.2" />
        </g>
      )}
      {kind === 'mug' && (
        <g>
          <rect x="64" y="72" width="40" height="62" rx="4" fill="#7A4E36" />
          <rect x="116" y="84" width="40" height="50" rx="4" fill="#C9BFB0" stroke="#1C1C1C" strokeWidth="1" />
          <ellipse cx="84" cy="72" rx="20" ry="4" fill="#E8E5DD" stroke="#1C1C1C" strokeWidth="0.8" />
        </g>
      )}
      {kind === 'throw' && (
        <g>
          <rect x="52" y="64" width="116" height="24" rx="2" fill="#D4CBBF" stroke="#1C1C1C" strokeWidth="1" />
          <rect x="58" y="86" width="104" height="24" rx="2" fill="#C2B5A3" stroke="#1C1C1C" strokeWidth="1" />
          <rect x="64" y="108" width="92" height="22" rx="2" fill="#7A4E36" opacity="0.85" />
        </g>
      )}
    </svg>
  );
}

export function EcommerceDemo() {
  const [category, setCategory] = useState<ProductCategory>('All');
  const [cart, setCart] = useState<Record<string, number>>({ 'kuro-vessel': 1 });

  const items = PRODUCTS.filter((p) => (category === 'All' ? true : p.category === category));

  const add = (id: string) => setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  const decrement = (id: string) =>
    setCart((prev) => {
      const next = (prev[id] || 0) - 1;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  const remove = (id: string) =>
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });

  const cartEntries = Object.entries(cart)
    .map(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === id);
      return product ? { product, qty } : null;
    })
    .filter((entry): entry is { product: Product; qty: number } => entry !== null);

  const totalItems = cartEntries.reduce((s, e) => s + e.qty, 0);
  const totalPrice = cartEntries.reduce((s, e) => s + e.product.price * e.qty, 0);

  return (
    <div className="min-h-full bg-[#F4F3EF] text-[#1C1C1C] font-[family-name:var(--font-body)]">
      <header className="border-b border-[#DDD9D0] px-6 sm:px-10 py-5 flex items-center justify-between">
        <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight uppercase">
          Kuro Studio Goods
        </span>
        <span className="inline-flex items-center gap-2 text-[13px] font-medium tabular-nums">
          <ShoppingCart className="h-4 w-4 text-[#7A4E36]" />
          {totalItems} {totalItems === 1 ? 'item' : 'items'} · ${totalPrice}
        </span>
      </header>

      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Catalog */}
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-2">
            <p className="text-[12px] uppercase tracking-[0.16em] text-[#7A4E36]">
              Small-Batch Everyday Objects
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight">
              Functional pieces built to live on your table.
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'Lighting', 'Ceramic', 'Textiles'] as ProductCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#1C1C1C] text-[#F4F3EF]'
                    : 'bg-[#E8E5DD] text-[#4E4C46] hover:text-[#1C1C1C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {items.map((product) => (
              <article
                key={product.id}
                className="bg-white border border-[#DDD9D0] flex flex-col"
              >
                <div className="aspect-[11/8.5] overflow-hidden border-b border-[#E8E5DD]">
                  <ObjectArt kind={product.kind} />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="text-[15px] font-semibold">{product.name}</h2>
                      <span className="text-[14px] font-medium tabular-nums">
                        ${product.price}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-[#66635B]">{product.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => add(product.id)}
                    className="w-full bg-[#1C1C1C] py-2.5 text-[12.5px] font-medium text-[#F4F3EF] hover:bg-[#7A4E36] transition-colors cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Live Cart Panel */}
        <aside className="lg:col-span-4">
          <div className="border border-[#DDD9D0] bg-white p-6 space-y-5 sticky top-6">
            <h2 className="text-[13px] uppercase tracking-[0.14em] font-semibold text-[#1C1C1C]">
              Shopping Bag
            </h2>

            {cartEntries.length === 0 ? (
              <p className="text-[13.5px] text-[#66635B] py-4">
                Add any object from the catalog to test live totals.
              </p>
            ) : (
              <div className="divide-y divide-[#E8E5DD]">
                {cartEntries.map(({ product, qty }) => (
                  <div key={product.id} className="py-3.5 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[14px] font-medium">{product.name}</p>
                      <p className="text-[12.5px] text-[#66635B] tabular-nums">
                        ${product.price} each
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => decrement(product.id)}
                          aria-label={`Remove one ${product.name}`}
                          className="h-7 w-7 border border-[#DDD9D0] flex items-center justify-center hover:border-[#1C1C1C] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-[13px] w-5 text-center tabular-nums">{qty}</span>
                        <button
                          type="button"
                          onClick={() => add(product.id)}
                          aria-label={`Add one ${product.name}`}
                          className="h-7 w-7 border border-[#DDD9D0] flex items-center justify-center hover:border-[#1C1C1C] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="text-[14px] font-medium tabular-nums">
                        ${product.price * qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => remove(product.id)}
                        aria-label={`Delete ${product.name} from bag`}
                        className="text-[#8B867C] hover:text-[#7A4E36] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-[#DDD9D0] pt-4 space-y-2 text-[14px]">
              <div className="flex justify-between">
                <span className="text-[#66635B]">Subtotal</span>
                <span className="font-semibold tabular-nums">${totalPrice}</span>
              </div>
              <p className="text-[12px] text-[#66635B]">
                Concept storefront — checkout is intentionally disabled.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
