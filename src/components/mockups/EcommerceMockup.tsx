import { useMemo, useState } from 'react';
import { FileText, Heart, Search, ShoppingBag, X } from 'lucide-react';

const MOCK_ITEMS = [
  { id: 'p1', name: 'Sample Desk Lamp', category: 'Home', price: 'Demo Item' },
  { id: 'p2', name: 'Sample Canvas Tote', category: 'Accessories', price: 'Demo Item' },
  { id: 'p3', name: 'Sample Ceramic Mug', category: 'Home', price: 'Demo Item' },
  { id: 'p4', name: 'Sample Leather Sleeve', category: 'Accessories', price: 'Demo Item' },
];

const CATEGORIES = ['All', 'Home', 'Accessories'];

export function EcommerceMockup() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [wishlist, setWishlist] = useState<string[]>(['p2']);
  const [cart, setCart] = useState<string[]>(['p1']);
  const [showReceipt, setShowReceipt] = useState(false);

  const filtered = useMemo(() => {
    return MOCK_ITEMS.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const matchQuery = item.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchCat && matchQuery;
    });
  }, [category, query]);

  const cartItems = useMemo(() => {
    return MOCK_ITEMS.filter((item) => cart.includes(item.id));
  }, [cart]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleCart = (id: string) => {
    setCart((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="relative rounded-[20px] overflow-hidden border border-pink/20 bg-surface-deep shadow-[0_24px_60px_-20px_rgba(8,3,7,0.85)]">
      {/* Storefront Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-pink/14 bg-burgundy-elevated/90">
        <span className="text-xs font-medium text-champagne/85">
          Storefront UI Concept
        </span>
        <div className="flex items-center gap-3 text-[11px] text-champagne/75">
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Heart className="w-3.5 h-3.5 text-pink" aria-hidden="true" />
            {wishlist.length}
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <ShoppingBag className="w-3.5 h-3.5 text-pink" aria-hidden="true" />
            {cart.length}
          </span>
          <span className="text-pink/75">Illustrative Preview</span>
        </div>
      </div>

      {/* Interactive Search & Category Filter */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-3.5 h-3.5 text-champagne/45 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sample products..."
              aria-label="Search illustrative products"
              className="w-full rounded-xl bg-burgundy border border-pink/16 pl-9 pr-3 py-2 text-xs text-champagne placeholder:text-champagne/40 focus:border-pink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-pink"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-2 rounded-xl text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink ${
                  category === cat
                    ? 'bg-rose/85 text-[#FFF6EE] border border-pink/30'
                    : 'bg-wine/28 text-champagne/68 border border-transparent hover:text-champagne'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.length > 0 ? (
            filtered.map((item) => {
              const liked = wishlist.includes(item.id);
              const inCart = cart.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-xl p-3.5 bg-wine/24 border border-pink/12 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] text-pink/78">{item.category}</p>
                      <p className="text-xs font-medium text-champagne mt-0.5">
                        {item.name}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item.id)}
                      aria-label={`Toggle wishlist for ${item.name}`}
                      className="p-1.5 rounded-lg hover:bg-rose/25 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          liked
                            ? 'text-pink fill-pink'
                            : 'text-champagne/45'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-champagne/52">{item.price}</span>
                    <button
                      type="button"
                      onClick={() => toggleCart(item.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink ${
                        inCart
                          ? 'bg-rose/85 text-[#FFF6EE]'
                          : 'bg-burgundy/80 text-champagne/75 hover:text-champagne'
                      }`}
                    >
                      {inCart ? 'In cart' : 'Add to cart'}
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="sm:col-span-2 text-xs text-champagne/55 py-6 text-center">
              No sample items match your filter.
            </p>
          )}
        </div>

        {/* Dynamic PDF Receipt Module Control */}
        <div className="pt-3 border-t border-pink/12 flex flex-wrap items-center justify-between gap-3 text-[11px] text-champagne/62">
          <button
            type="button"
            onClick={() => setShowReceipt((prev) => !prev)}
            aria-expanded={showReceipt}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 bg-rose/35 border border-pink/28 text-champagne font-medium hover:bg-rose/55 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink"
          >
            <FileText className="w-3.5 h-3.5 text-pink" aria-hidden="true" />
            <span>{showReceipt ? 'Hide Receipt' : 'Preview Receipt (jsPDF)'}</span>
          </button>
          <span>GSAP UI transitions</span>
        </div>
      </div>

      {/* Illustrative jsPDF Receipt Preview Overlay */}
      {showReceipt && (
        <div
          role="region"
          aria-label="Illustrative jsPDF receipt preview"
          className="absolute inset-0 bg-surface-deep/85 backdrop-blur-md p-4 sm:p-5 flex items-center justify-center"
        >
          <div className="w-full max-w-sm rounded-2xl border border-pink/28 bg-burgundy-elevated/95 shadow-[0_24px_60px_-18px_rgba(8,3,7,0.9)] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-pink/14">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-pink" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-champagne">Receipt Preview</p>
                  <p className="text-[10px] text-pink/75">
                    Illustrative jsPDF layout
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowReceipt(false)}
                aria-label="Close receipt preview"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-champagne/75 hover:text-champagne hover:bg-wine/50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div className="p-4 space-y-3">
              {cartItems.length > 0 ? (
                <ul className="space-y-2">
                  {cartItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 text-xs border-b border-pink/10 pb-2 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <p className="text-champagne font-medium">{item.name}</p>
                        <p className="text-[10px] text-champagne/55">{item.category}</p>
                      </div>
                      <span className="text-[11px] text-pink/80">{item.price}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-champagne/65 py-4 text-center">
                  Your sample cart is empty. Add an item to preview it on the receipt.
                </p>
              )}

              <div className="pt-2.5 border-t border-pink/16 flex items-center justify-between text-[11px] text-champagne/75">
                <span>Selected items</span>
                <span className="tabular-nums font-medium text-pink">
                  {cartItems.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
