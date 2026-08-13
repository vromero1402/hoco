import React, { useState } from 'react';
import { 
  Eye, 
  ShoppingBag, 
  Scale, 
  Check, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Star,
  Layers
} from 'lucide-react';
import { Product, ProductColor } from '../types';

interface ProductCardProps {
  product: Product;
  onOpenDetails: (product: Product) => void;
  onAddToInquiry: (product: Product, color: ProductColor, qty: number) => void;
  onToggleCompare: (product: Product) => void;
  isCompared: boolean;
  isInCart: boolean;
  lang: 'es' | 'en';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenDetails,
  onAddToInquiry,
  onToggleCompare,
  isCompared,
  isInCart,
  lang,
}) => {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [isHovered, setIsHovered] = useState(false);

  const getBadgeColor = (badge?: string) => {
    switch (badge) {
      case 'SELECTED': return 'bg-amber-400 text-zinc-950';
      case 'HOT': return 'bg-rose-500 text-white';
      case 'NEW': return 'bg-emerald-500 text-white';
      case 'BESTSELLER': return 'bg-indigo-600 text-white';
      default: return 'bg-zinc-800 text-zinc-200';
    }
  };

  const t = {
    es: {
      quickView: 'Vista Rápida',
      addQuote: 'Cotizar B2B',
      inQuote: 'En Cotización',
      compare: 'Comparar',
      compared: 'Comparando',
      moq: 'MOQ Mayorista:',
      units: 'uds',
      from: 'Desde',
    },
    en: {
      quickView: 'Quick View',
      addQuote: 'B2B Quote',
      inQuote: 'In Quote',
      compare: 'Compare',
      compared: 'Comparing',
      moq: 'Wholesale MOQ:',
      units: 'pcs',
      from: 'From',
    }
  }[lang];

  return (
    <div 
      className="group bg-white rounded-2xl border border-zinc-200 hover:border-amber-400/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative"
      id={`product-card-${product.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Badges */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        {product.badge && (
          <span className={`text-[10px] font-black tracking-wider px-2.5 py-1 rounded-full uppercase shadow-xs pointer-events-auto ${getBadgeColor(product.badge)}`}>
            {product.badge === 'SELECTED' ? 'HOCO. SELECTED' : product.badge}
          </span>
        )}

        <div className="flex items-center gap-1.5 ml-auto pointer-events-auto">
          <button
            id={`btn-compare-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(product);
            }}
            className={`p-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
              isCompared
                ? 'bg-amber-400 text-zinc-950 font-bold shadow-xs'
                : 'bg-white/90 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 border border-zinc-200'
            }`}
            title={isCompared ? t.compared : t.compare}
          >
            <Scale className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Product Image Stage */}
      <div 
        className="relative w-full aspect-square bg-zinc-50 p-6 flex items-center justify-center overflow-hidden cursor-pointer"
        onClick={() => onOpenDetails(product)}
      >
        <img
          src={selectedColor.imageUrl || product.coverImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 rounded-lg"
        />

        {/* Quick View Hover Button */}
        <div className="absolute inset-0 bg-zinc-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            id={`btn-quick-view-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(product);
            }}
            className="flex items-center gap-1.5 bg-white text-zinc-900 px-4 py-2 rounded-xl text-xs font-bold shadow-lg hover:bg-amber-400 hover:text-zinc-950 transition-colors transform translate-y-2 group-hover:translate-y-0 duration-200 cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>{t.quickView}</span>
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
            <span>{product.sku}</span>
            <div className="flex items-center gap-1 text-amber-500 font-sans font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-zinc-400 font-normal">({product.reviewsCount})</span>
            </div>
          </div>

          <h3 
            onClick={() => onOpenDetails(product)}
            className="font-bold text-zinc-900 text-base leading-snug group-hover:text-amber-600 transition-colors cursor-pointer line-clamp-2"
          >
            {product.name}
          </h3>

          <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        {/* Quick Specs Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {product.specs.slice(0, 2).map((s, idx) => (
            <span key={idx} className="text-[11px] bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded-md font-medium truncate max-w-full">
              {s.value}
            </span>
          ))}
        </div>

        {/* Color Swatch Picker */}
        <div className="flex items-center justify-between pt-2 border-t border-zinc-100">
          <div className="flex items-center gap-1.5">
            {product.colors.map((color, idx) => (
              <button
                key={idx}
                id={`swatch-${product.id}-${idx}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColor(color);
                }}
                className={`w-4 h-4 rounded-full border transition-all cursor-pointer ${
                  selectedColor.name === color.name 
                    ? 'ring-2 ring-amber-400 ring-offset-1 scale-110 border-zinc-800' 
                    : 'border-zinc-300 hover:scale-105'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>

          <span className="text-[11px] text-zinc-400">
            {product.colors.length} {lang === 'es' ? 'colores' : 'colors'}
          </span>
        </div>

        {/* Pricing & B2B Actions */}
        <div className="pt-2 flex items-center justify-between gap-2 border-t border-zinc-100">
          <div>
            <span className="text-[10px] text-zinc-400 uppercase font-semibold block">
              {t.moq} {product.moq} {t.units}
            </span>
            <div className="text-lg font-extrabold text-zinc-950">
              ${product.wholesalePriceTiers[0]?.pricePerUnit.toFixed(2)}
              <span className="text-xs text-zinc-500 font-normal ml-1">USD</span>
            </div>
          </div>

          <button
            id={`btn-add-quote-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onAddToInquiry(product, selectedColor, product.moq);
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs active:scale-95 cursor-pointer ${
              isInCart
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-zinc-900 hover:bg-amber-400 hover:text-zinc-950 text-white'
            }`}
          >
            {isInCart ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>{t.inQuote}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{t.addQuote}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
