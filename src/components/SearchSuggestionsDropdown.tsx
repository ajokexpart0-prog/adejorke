import React from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { formatNaira, getTierById, PRODUCT_OPTIONS, ProductItem } from '../data/catalog';
import { getSearchSuggestions } from '../utils/hairSearch';

interface SearchSuggestionsDropdownProps {
  query: string;
  onSelectSuggestion: (value: string) => void;
  onSubmitAll: () => void;
}

export const SearchSuggestionsDropdown: React.FC<SearchSuggestionsDropdownProps> = ({
  query,
  onSelectSuggestion,
  onSubmitAll,
}) => {
  const { suggestedTags, suggestedProducts } = getSearchSuggestions(query);
  const trimmed = query.trim();

  if (suggestedTags.length === 0 && suggestedProducts.length === 0) {
    return null;
  }

  return (
    <div
      role="listbox"
      aria-label="Suggested hair searches"
      className="mt-2 rounded-2xl border border-[#E5A0C4] bg-white shadow-[0_18px_40px_-12px_rgba(157,23,77,0.22)] overflow-hidden"
    >
      {/* Matching Hair Style / Tag Suggestions */}
      {suggestedTags.length > 0 && (
        <div className="px-3.5 py-2.5 bg-[#F3C4DC]/40 border-b border-[#E5A0C4]/60">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9D174D] mb-1.5">
            {trimmed ? 'Suggested Hair Tags' : 'Popular Hair Searches'}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {suggestedTags.map((tag) => (
              <button
                key={tag}
                type="button"
                role="option"
                aria-selected={false}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onSelectSuggestion(tag)}
                className="min-h-[32px] px-3 py-1 rounded-full bg-white hover:bg-[#9D174D] text-[#2B1B24] hover:text-white border border-[#E5A0C4] hover:border-[#9D174D] text-xs font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Search className="w-3 h-3 opacity-70" aria-hidden="true" />
                <span>{tag}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Matching Hair Items With Thumbnails */}
      {suggestedProducts.length > 0 && (
        <div className="divide-y divide-[#E5A0C4]/45">
          {suggestedProducts.map((product: ProductItem) => {
            const tier = getTierById(product.featuredTier);
            return (
              <button
                key={product.id}
                type="button"
                role="option"
                aria-selected={false}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onSelectSuggestion(product.title)}
                className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left hover:bg-[#F3C4DC]/35 transition-colors cursor-pointer"
              >
                <div className="w-11 h-12 rounded-xl overflow-hidden bg-[#F3C4DC] shrink-0 border border-[#E5A0C4]/70">
                  {product.image && (
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#2B1B24] truncate">
                    {product.title}
                  </p>
                  <p className="text-xs text-[#2B1B24]/70 truncate">
                    {product.styleName} · {tier.shortLabel} · From{' '}
                    {formatNaira(PRODUCT_OPTIONS.minStartingPrice)}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#9D174D] shrink-0"
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      )}

      {trimmed && (
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onSubmitAll}
          className="w-full px-3.5 py-2.5 bg-[#F3C4DC]/30 hover:bg-[#F3C4DC]/65 border-t border-[#E5A0C4]/60 text-xs font-semibold text-[#9D174D] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" aria-hidden="true" />
          <span>See all results for &ldquo;{trimmed}&rdquo; (Press Enter)</span>
        </button>
      )}
    </div>
  );
};
