import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  Search, 
  SlidersHorizontal, 
  LayoutGrid, 
  List, 
  Sparkles, 
  X, 
  Check, 
  ChevronRight,
  ArrowUpDown
} from 'lucide-react';
import { Product, ProductCategory, ProductColor } from '../types';
import { ProductCard } from './ProductCard';

interface ProductExplorerProps {
  products: Product[];
  selectedCategory: ProductCategory;
  setSelectedCategory: (cat: ProductCategory) => void;
  onSelectProduct: (product: Product) => void;
  onAddToInquiry: (product: Product, color: ProductColor, qty: number) => void;
  onToggleCompare: (product: Product) => void;
  comparedIds: string[];
  cartProductIds: string[];
  lang: 'es' | 'en';
}

export const ProductExplorer: React.FC<ProductExplorerProps> = ({
  products,
  selectedCategory,
  setSelectedCategory,
  onSelectProduct,
  onAddToInquiry,
  onToggleCompare,
  comparedIds,
  cartProductIds,
  lang,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [selectedBadge, setSelectedBadge] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const t = {
    es: {
      catalogTitle: 'Catálogo de Productos Oficial HOCO',
      catalogSubtitle: 'Explora nuestra amplia gama de soluciones de carga rápida, acústica de alta fidelidad, tecnología para vehículos y dispositivos inteligentes.',
      searchPlaceholder: 'Buscar por modelo, nombre, tecnología (ej. 100W, ANC, Qi2)...',
      filterAll: 'Todos',
      allBadges: 'Todas las Series',
      selectedBadge: 'HOCO Selected',
      hotBadge: 'Más Populares (HOT)',
      newBadge: 'Nuevos Lanzamientos',
      bestsellerBadge: 'Superventas',
      sortBy: 'Ordenar por:',
      sortFeatured: 'Destacados de Fábrica',
      sortPriceAsc: 'Menor Precio MOQ',
      sortPriceDesc: 'Mayor Precio MOQ',
      sortRating: 'Mejor Calificación',
      showing: 'Mostrando',
      of: 'de',
      productsFound: 'modelos encontrados',
      clearFilters: 'Limpiar Filtros',
      noResults: 'No se encontraron productos con estos criterios.',
      tryAnother: 'Prueba buscando con otros términos o selecciona "Todos los Productos".',
    },
    en: {
      catalogTitle: 'Official HOCO Product Catalog',
      catalogSubtitle: 'Explore our comprehensive range of fast charging solutions, high-fidelity acoustics, automotive gear, and smart living electronics.',
      searchPlaceholder: 'Search by model, name, tech specs (e.g. 100W, ANC, Qi2)...',
      filterAll: 'All',
      allBadges: 'All Series',
      selectedBadge: 'HOCO Selected',
      hotBadge: 'Hot Picks',
      newBadge: 'New Launches',
      bestsellerBadge: 'Bestsellers',
      sortBy: 'Sort by:',
      sortFeatured: 'Factory Featured',
      sortPriceAsc: 'Lowest MOQ Price',
      sortPriceDesc: 'Highest MOQ Price',
      sortRating: 'Highest Rating',
      showing: 'Showing',
      of: 'of',
      productsFound: 'models found',
      clearFilters: 'Clear Filters',
      noResults: 'No products match your search criteria.',
      tryAnother: 'Try another search query or select "All Products".',
    }
  }[lang];

  // Filtering logic
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      // Category match
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // Badge / Series filter
      if (selectedBadge !== 'all' && item.badge !== selectedBadge) {
        return false;
      }

      // Search query match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesSku = item.sku.toLowerCase().includes(q);
        const matchesTag = item.tagline.toLowerCase().includes(q);
        const matchesHighlights = item.highlights.some(h => h.toLowerCase().includes(q));
        const matchesSpecs = item.specs.some(s => s.value.toLowerCase().includes(q) || s.label.toLowerCase().includes(q));
        if (!matchesName && !matchesSku && !matchesTag && !matchesHighlights && !matchesSpecs) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') {
        const priceA = a.wholesalePriceTiers[0]?.pricePerUnit || a.price;
        const priceB = b.wholesalePriceTiers[0]?.pricePerUnit || b.price;
        return priceA - priceB;
      }
      if (sortBy === 'price-desc') {
        const priceA = a.wholesalePriceTiers[0]?.pricePerUnit || a.price;
        const priceB = b.wholesalePriceTiers[0]?.pricePerUnit || b.price;
        return priceB - priceA;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      // Featured default
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [products, selectedCategory, selectedBadge, searchQuery, sortBy]);

  return (
    <section className="py-12 bg-zinc-50 border-b border-zinc-200" id="section-catalog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-amber-600 bg-amber-100/80 px-3 py-1 rounded-full inline-block">
            HOCO. GLOBAL CATALOG
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            {t.catalogTitle}
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            {t.catalogSubtitle}
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-zinc-200 shadow-xs mb-8 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="catalog-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-9 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-amber-400 focus:bg-white text-zinc-900 placeholder:text-zinc-400 font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Series Badges */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
              <button
                onClick={() => setSelectedBadge('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedBadge === 'all'
                    ? 'bg-zinc-900 text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {t.allBadges}
              </button>
              <button
                onClick={() => setSelectedBadge('SELECTED')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1 ${
                  selectedBadge === 'SELECTED'
                    ? 'bg-amber-400 text-zinc-950 font-black'
                    : 'bg-amber-50 text-amber-900 hover:bg-amber-100'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>HOCO Selected</span>
              </button>
              <button
                onClick={() => setSelectedBadge('HOT')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedBadge === 'HOT'
                    ? 'bg-rose-600 text-white'
                    : 'bg-rose-50 text-rose-800 hover:bg-rose-100'
                }`}
              >
                HOT
              </button>
              <button
                onClick={() => setSelectedBadge('NEW')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedBadge === 'NEW'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                NEW 2025
              </button>
            </div>

            {/* Sorting and Mode Selectors */}
            <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
              <div className="flex items-center gap-1.5 text-xs text-zinc-600 font-medium">
                <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400" />
                <select
                  id="catalog-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-zinc-100 border border-zinc-200 text-zinc-900 text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-hidden focus:ring-2 focus:ring-amber-400 cursor-pointer"
                >
                  <option value="featured">{t.sortFeatured}</option>
                  <option value="price-asc">{t.sortPriceAsc}</option>
                  <option value="price-desc">{t.sortPriceDesc}</option>
                  <option value="rating">{t.sortRating}</option>
                </select>
              </div>

              <div className="hidden sm:flex items-center gap-1 border border-zinc-200 rounded-lg p-0.5 bg-zinc-50">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    viewMode === 'grid' ? 'bg-white shadow-xs text-zinc-950 font-bold' : 'text-zinc-400 hover:text-zinc-700'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    viewMode === 'list' ? 'bg-white shadow-xs text-zinc-950 font-bold' : 'text-zinc-400 hover:text-zinc-700'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Results Counter & Active Filters Display */}
          <div className="pt-2 border-t border-zinc-100 flex flex-wrap items-center justify-between text-xs text-zinc-500 gap-2">
            <div>
              <span>{t.showing} </span>
              <strong className="text-zinc-950 font-bold">{filteredProducts.length}</strong>
              <span> {t.of} </span>
              <strong className="text-zinc-950 font-bold">{products.length}</strong>
              <span> {t.productsFound}</span>
            </div>

            {(searchQuery || selectedBadge !== 'all' || selectedCategory !== 'all') && (
              <button
                id="btn-clear-catalog-filters"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedBadge('all');
                  setSelectedCategory('all');
                }}
                className="text-amber-700 hover:text-amber-900 font-bold flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{t.clearFilters}</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid / Empty State */}
        {filteredProducts.length > 0 ? (
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetails={onSelectProduct}
                onAddToInquiry={onAddToInquiry}
                onToggleCompare={onToggleCompare}
                isCompared={comparedIds.includes(product.id)}
                isInCart={cartProductIds.includes(product.id)}
                lang={lang}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-zinc-200 p-12 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
              🔍
            </div>
            <h3 className="text-lg font-bold text-zinc-900">{t.noResults}</h3>
            <p className="text-xs text-zinc-500">{t.tryAnother}</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedBadge('all');
                setSelectedCategory('all');
              }}
              className="px-5 py-2.5 bg-amber-400 hover:bg-amber-500 text-zinc-950 rounded-xl font-bold text-xs transition-colors cursor-pointer"
            >
              {t.clearFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
