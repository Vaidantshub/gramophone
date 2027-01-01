"use client";

import { useMemo, useState } from "react";
import { Menu, Minus, Plus, Search, ShoppingBag, Trash2, X } from "lucide-react";
import { COLLECTIONS, FEATURED_RECORDS, NAV_LINKS, type RecordItem } from "@/lib/catalog";

export interface CartEntry {
  item: RecordItem;
  qty: number;
}

export default function Navbar({
  cart,
  cartOpen,
  onCartOpenChange,
  onUpdateQty,
  onRemove,
  onAddToCart,
}: {
  cart: CartEntry[];
  cartOpen: boolean;
  onCartOpenChange: (open: boolean) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onAddToCart: (item: RecordItem) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const totalCount = cart.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = cart.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { records: FEATURED_RECORDS.slice(0, 3), collections: [] };
    return {
      records: FEATURED_RECORDS.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.artist.toLowerCase().includes(q) ||
          r.format.toLowerCase().includes(q) ||
          r.catalogueNo.toLowerCase().includes(q)
      ),
      collections: COLLECTIONS.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-brass/70 bg-cream">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          {/* Official shop logo */}
          <a
            href="#top"
            className="flex shrink-0 items-center py-1"
            aria-label="New Gramophone House — Home"
          >
            <img
              src="/images/ngh-logo.png"
              alt="New Gramophone House"
              width={127}
              height={107}
              className="h-14 w-auto object-contain contrast-[1.12] saturate-[1.35] sm:h-[60px]"
            />
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs tracking-[0.14em] text-vinyl uppercase transition-colors hover:text-maroon"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v);
                setMenuOpen(false);
              }}
              aria-label={searchOpen ? "Close search" : "Search catalogue"}
              aria-expanded={searchOpen}
              className="flex h-10 w-10 items-center justify-center border border-transparent text-vinyl transition-colors hover:border-brass/60 hover:bg-cream-dark"
            >
              {searchOpen ? (
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Search className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onCartOpenChange(true);
                setMenuOpen(false);
              }}
              aria-label={`Open demo cart (${totalCount} items)`}
              className="relative flex h-10 w-10 items-center justify-center border border-brass/70 bg-cream text-vinyl transition-colors hover:bg-cream-dark"
            >
              <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
              {totalCount > 0 && (
                <span className="tabular-nums absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center bg-maroon px-1 text-[10px] font-medium text-cream">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMenuOpen((v) => !v);
                setSearchOpen(false);
              }}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center border border-transparent text-vinyl transition-colors hover:border-brass/60 hover:bg-cream-dark lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Client-side demo search panel */}
        {searchOpen && (
          <div className="border-t border-brass/60 bg-cream px-5 py-5 sm:px-8">
            <div className="mx-auto max-w-2xl">
              <label htmlFor="ngh-search" className="sr-only">
                Search placeholder catalogue
              </label>
              <div className="flex items-center border border-brass bg-cream-dark/50 px-3">
                <Search className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <input
                  id="ngh-search"
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search records, artists, catalogue no..."
                  className="w-full bg-transparent px-3 py-3 text-sm text-vinyl placeholder:text-ink-muted/70 focus:outline-none"
                />
              </div>

              <div className="mt-4 space-y-2">
                {searchResults.records.map((rec) => (
                  <div
                    key={rec.id}
                    className="flex items-center justify-between gap-3 border-b border-brass/30 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-display text-base text-vinyl">
                        {rec.title}
                      </p>
                      <p className="text-xs text-ink-muted">
                        {rec.format} · ₹{rec.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(rec);
                        setSearchOpen(false);
                        onCartOpenChange(true);
                      }}
                      className="shrink-0 border border-brass px-3 py-1.5 text-[10px] tracking-[0.14em] text-vinyl uppercase hover:bg-maroon hover:text-cream"
                    >
                      Add
                    </button>
                  </div>
                ))}
                {searchResults.collections.map((col) => (
                  <a
                    key={col.id}
                    href={col.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between border-b border-brass/30 py-2 text-sm text-vinyl hover:text-maroon"
                  >
                    <span>{col.title}</span>
                    <span className="text-xs text-ink-muted">{col.subtitle}</span>
                  </a>
                ))}
                {searchResults.records.length === 0 &&
                  searchResults.collections.length === 0 && (
                    <p className="py-2 text-sm text-ink-muted">
                      No matching placeholder items found.
                    </p>
                  )}
                <p className="pt-1 text-[11px] text-ink-muted">
                  Demo catalogue only — search runs locally in your browser.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Mobile menu drawer */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-brass/60 bg-cream px-5 py-4 lg:hidden"
          >
            <ul className="divide-y divide-brass/30">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3.5 text-sm tracking-[0.16em] text-vinyl uppercase hover:text-maroon"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#visit"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex min-h-[44px] w-full items-center justify-center border border-maroon bg-maroon text-xs tracking-[0.16em] text-cream uppercase"
            >
              Visit the shop
            </a>
          </nav>
        )}
      </header>

      {/* Demo Cart slide-over drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-vinyl/55"
          role="dialog"
          aria-modal="true"
          aria-label="Demo shopping bag"
          onClick={() => onCartOpenChange(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col border-l border-brass bg-cream p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-brass/60 pb-4">
              <div>
                <h2 className="font-display text-2xl text-vinyl">Your Bag</h2>
                <p className="text-[11px] tracking-[0.12em] text-maroon uppercase">
                  Demo only — no real payment
                </p>
              </div>
              <button
                type="button"
                onClick={() => onCartOpenChange(false)}
                aria-label="Close bag"
                className="flex h-10 w-10 items-center justify-center border border-brass/70 text-vinyl hover:bg-cream-dark"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-5">
              {cart.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-display text-xl text-vinyl">
                    Your listening stack is empty
                  </p>
                  <p className="mt-2 text-sm text-ink-muted">
                    Add a placeholder record to preview the bag experience.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-brass/40">
                  {cart.map(({ item, qty }) => (
                    <li key={item.id} className="flex gap-4 py-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        width={64}
                        height={64}
                        className="h-16 w-16 shrink-0 border border-brass object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-lg text-vinyl">
                          {item.title}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {item.format} · ₹{item.price.toLocaleString("en-IN")}
                        </p>
                        <div className="mt-2.5 flex items-center gap-3">
                          <div className="inline-flex items-center border border-brass/70">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.title}`}
                              onClick={() => onUpdateQty(item.id, -1)}
                              className="flex h-7 w-7 items-center justify-center hover:bg-cream-dark"
                            >
                              <Minus className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <span className="tabular-nums min-w-[24px] text-center text-xs">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.title}`}
                              onClick={() => onUpdateQty(item.id, 1)}
                              className="flex h-7 w-7 items-center justify-center hover:bg-cream-dark"
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${item.title}`}
                            onClick={() => onRemove(item.id)}
                            className="text-ink-muted hover:text-maroon"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-brass/60 pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs tracking-[0.16em] text-ink-muted uppercase">
                  Sample subtotal
                </span>
                <span className="tabular-nums font-display text-2xl text-vinyl">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                This is a concept preview only. No order is placed, no payment
                is processed, and no personal data is collected.
              </p>
              <a
                href="#visit"
                onClick={() => onCartOpenChange(false)}
                className="mt-4 flex min-h-[46px] w-full items-center justify-center border border-maroon bg-maroon text-xs tracking-[0.16em] text-cream uppercase hover:bg-maroon-dark"
              >
                Enquire at the shop
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
