import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight, Sparkles, Zap, Star } from 'lucide-react';
import { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  lang: 'es' | 'en';
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  lang,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = query.trim()
    ? products.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q)
        );
      })
    : products.slice(0, 4);

  const t = {
    es: {
      placeholder: 'Escribe modelo, tecnología o categoría (ej. GaN 100W, ANC, Qi2, Y22)...',
      popularSearches: 'Búsquedas Populares:',
      results: 'Resultados del Catálogo:',
      noResults: 'No se encontraron productos coincidentes.',
    },
    en: {
      placeholder: 'Type model SKU, technology, or category (e.g. 100W GaN, ANC, Qi2, Y22)...',
      popularSearches: 'Popular Searches:',
      results: 'Catalog Matches:',
      noResults: 'No matching products found.',
    }
  }[lang];

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/70 backdrop-blur-xs flex items-start justify-center p-4 sm:pt-20"
      id="search-modal-overlay"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-zinc-200"
        onClick={(e) => e.stopPropagation()}
        id="search-modal-content"
      >
        {/* Search Bar Input */}
        <div className="p-4 sm:p-5 border-b border-zinc-200 flex items-center gap-3">
          <Search className="w-5 h-5 text-amber-500 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.placeholder}
            className="w-full text-base font-semibold text-zinc-900 placeholder:text-zinc-400 focus:outline-hidden"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-zinc-400 hover:text-zinc-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-bold text-zinc-400 hover:text-zinc-900 px-2 py-1 bg-zinc-100 rounded-lg cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Quick Tag Recommendations */}
        <div className="p-4 bg-zinc-50 border-b border-zinc-100 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-zinc-400 font-bold uppercase tracking-wider shrink-0">{t.popularSearches}</span>
          {['100W GaN', 'ANC Pro', 'Qi2 MagSafe', 'AMOLED Watch', '50000mAh', 'USB-C Hub'].map((tag, idx) => (
            <button
              key={idx}
              onClick={() => setQuery(tag)}
              className="bg-white border border-zinc-200 hover:border-amber-400 text-zinc-700 hover:text-zinc-950 px-2.5 py-1 rounded-full whitespace-nowrap font-medium transition-colors cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Results */}
        <div className="p-4 max-h-96 overflow-y-auto space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 px-2">
            {t.results} ({filtered.length})
          </div>

          {filtered.length > 0 ? (
            filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectProduct(item);
                  onClose();
                }}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-amber-50/80 transition-colors cursor-pointer group border border-transparent hover:border-amber-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-zinc-100 p-1.5 border border-zinc-200 flex items-center justify-center shrink-0">
                    <img 
                      src={item.coverImage} 
                      alt={item.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-amber-600 bg-amber-100/80 px-1.5 py-0.5 rounded-sm">
                        {item.sku}
                      </span>
                      <span className="text-xs text-zinc-400">{item.categoryName}</span>
                    </div>
                    <h4 className="text-sm font-bold text-zinc-900 group-hover:text-amber-900 leading-snug">
                      {item.name}
                    </h4>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-black text-zinc-950">
                    ${item.wholesalePriceTiers[0]?.pricePerUnit.toFixed(2)} <span className="text-[10px] text-zinc-400 font-normal">USD</span>
                  </div>
                  <div className="text-[10px] text-zinc-400">MOQ: {item.moq} uds</div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-xs text-zinc-500">
              {t.noResults}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
