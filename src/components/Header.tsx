import React, { useEffect, useRef, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SearchSuggestionsDropdown } from './SearchSuggestionsDropdown';

interface HeaderProps {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (value: string) => void;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Shop', href: '#shop' },
  { label: 'Hair Tiers', href: '#hair-tiers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Delivery', href: '#delivery' },
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerSearchOpen, setHeaderSearchOpen] = useState(false);
  const headerSearchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!headerSearchOpen) return;
    const timer = window.setTimeout(() => {
      headerSearchInputRef.current?.focus();
    }, 50);
    return () => window.clearTimeout(timer);
  }, [headerSearchOpen]);

  const handleHeaderSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    headerSearchInputRef.current?.blur();
    setHeaderSearchOpen(false);
    onSearchSubmit(searchQuery);
  };

  const handleSelectSuggestion = (value: string) => {
    onSearchChange(value);
    headerSearchInputRef.current?.blur();
    setHeaderSearchOpen(false);
    onSearchSubmit(value);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5A0C4]/60 shadow-[0_4px_20px_-6px_rgba(157,23,77,0.12)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-6">
        <BrandLogo compact />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#2B1B24]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1.5 relative hover:text-[#9D174D] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#9D174D] after:transition-all hover:after:w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: Search + Cart + Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setHeaderSearchOpen((prev) => !prev);
            }}
            aria-expanded={headerSearchOpen}
            aria-controls="header-search-bar"
            aria-label="Search hair styles and products"
            className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[44px] w-10 sm:w-auto sm:px-3.5 py-2 rounded-full border text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] whitespace-nowrap shrink-0 cursor-pointer ${
              headerSearchOpen
                ? 'bg-[#9D174D] border-[#9D174D] text-white'
                : 'border-[#E5A0C4] bg-[#F3C4DC]/65 hover:bg-[#F3C4DC] hover:border-[#9D174D] text-[#2B1B24] hover:text-[#9D174D]'
            }`}
          >
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="relative inline-flex items-center gap-1.5 sm:gap-2 min-h-[40px] sm:min-h-[44px] px-3 sm:px-4 py-2 rounded-full bg-[#9D174D] hover:bg-[#831843] text-white text-sm font-medium transition-colors shadow-sm shadow-pink-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className="inline-flex items-center justify-center min-w-[20px] sm:min-w-[22px] h-[20px] sm:h-[22px] px-1.5 rounded-full bg-white text-[#9D174D] text-xs font-semibold tabular-nums"
              aria-hidden="true"
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setHeaderSearchOpen(false);
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#E5A0C4] bg-[#F3C4DC] text-[#2B1B24] hover:border-[#9D174D] hover:text-[#9D174D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Quick Search Bar Dropdown */}
      {headerSearchOpen && (
        <div
          id="header-search-bar"
          className="bg-white border-t border-[#E5A0C4]/70 px-4 py-3 shadow-md"
        >
          <div className="max-w-3xl mx-auto">
            <form
              onSubmit={handleHeaderSearchFormSubmit}
              role="search"
              className="flex items-center gap-2"
            >
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#9D174D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={headerSearchInputRef}
                  type="search"
                  enterKeyHint="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Type any hair (e.g. Blunt Bob, Bone Straight, Skull Cap, Ponytail)..."
                  aria-label="Search hair styles and products"
                  className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-full border border-[#E5A0C4] bg-[#F3C4DC]/35 text-sm text-[#2B1B24] placeholder:text-[#2B1B24]/55 focus:outline-none focus:bg-white focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      onSearchChange('');
                      headerSearchInputRef.current?.focus();
                    }}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full inline-flex items-center justify-center text-[#2B1B24]/70 hover:text-[#9D174D] hover:bg-[#F3C4DC] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="min-h-[44px] px-4 sm:px-5 py-2 rounded-full bg-[#9D174D] hover:bg-[#831843] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto">
              <SearchSuggestionsDropdown
                query={searchQuery}
                onSelectSuggestion={handleSelectSuggestion}
                onSubmitAll={() => {
                  headerSearchInputRef.current?.blur();
                  setHeaderSearchOpen(false);
                  onSearchSubmit(searchQuery);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="lg:hidden bg-white border-t border-[#E5A0C4]/70 px-4 py-3 shadow-lg"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium text-[#2B1B24] hover:bg-[#F3C4DC] hover:text-[#9D174D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
