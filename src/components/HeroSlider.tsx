import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Zap, Shield, Sparkles, ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';

interface HeroSliderProps {
  onSelectProduct: (product: Product) => void;
  onExploreCategory: (category: string) => void;
  featuredProducts: Product[];
  lang: 'es' | 'en';
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  onSelectProduct,
  onExploreCategory,
  featuredProducts,
  lang,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const slides = featuredProducts.slice(0, 4);

  useEffect(() => {
    if (!isAutoPlay || slides.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlay, slides.length]);

  if (slides.length === 0) return null;

  const current = slides[currentSlide];

  const t = {
    es: {
      tag: 'LANZAMIENTO OFICIAL 2025',
      exploreBtn: 'Ver Ficha Técnica & Precios',
      wholesaleBtn: 'Solicitar Muestra / Cotización B2B',
      inStock: 'En Stock - Entrega Inmediata',
      certified: 'Certificación Oficial Global',
      moqBadge: 'MOQ Mayorista:',
      units: 'unidades',
    },
    en: {
      tag: 'OFFICIAL 2025 LAUNCH',
      exploreBtn: 'View Specs & Pricing',
      wholesaleBtn: 'Request Sample / B2B Quote',
      inStock: 'In Stock - Ready to Ship',
      certified: 'Global Official Certification',
      moqBadge: 'Wholesale MOQ:',
      units: 'units',
    }
  }[lang];

  return (
    <section 
      className="relative bg-zinc-950 text-white overflow-hidden" 
      id="section-hero"
      onMouseEnter={() => setIsAutoPlay(false)}
      onMouseLeave={() => setIsAutoPlay(true)}
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-radial from-amber-500/10 via-zinc-950/60 to-zinc-950 pointer-events-none" />
      <div className="absolute -top-40 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 left-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[460px]">
          {/* Left Text / Specs Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 bg-amber-400 text-zinc-950 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                {t.tag}
              </span>
              <span className="text-xs text-amber-400/90 font-semibold bg-zinc-900/90 border border-amber-400/20 px-3 py-1 rounded-full flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                {t.inStock}
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-zinc-400 text-sm font-mono tracking-wide">
                MODELO: {current.sku}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {current.name}
              </h1>
              <p className="text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed max-w-2xl">
                {current.tagline}
              </p>
            </div>

            {/* Key feature pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {current.highlights.slice(0, 3).map((hl, i) => (
                <div 
                  key={i} 
                  className="text-xs sm:text-sm bg-zinc-900/80 border border-zinc-800 text-zinc-200 px-3 py-1.5 rounded-lg flex items-center gap-2 backdrop-blur-xs"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>

            {/* Price & Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-xl">
                <div className="text-[11px] text-zinc-400 font-semibold uppercase">{t.moqBadge} {current.moq} {t.units}</div>
                <div className="text-2xl font-black text-amber-400">
                  ${current.wholesalePriceTiers[0]?.pricePerUnit.toFixed(2)} <span className="text-xs font-normal text-zinc-400">USD / unidad</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 w-full sm:w-auto">
                <button
                  id={`hero-btn-details-${current.id}`}
                  onClick={() => onSelectProduct(current)}
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-zinc-950 px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span>{t.exploreBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id={`hero-btn-category-${current.id}`}
                  onClick={() => onExploreCategory(current.category)}
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-all border border-zinc-700 cursor-pointer"
                >
                  <span>{t.wholesaleBtn}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Product Visual Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden bg-gradient-to-b from-zinc-800/40 to-zinc-900/60 p-6 border border-zinc-800/80 shadow-2xl flex items-center justify-center group">
              <img
                src={current.coverImage}
                alt={current.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500 rounded-xl"
              />

              {/* Floating Holographic Brand Badge */}
              <div className="absolute top-4 right-4 bg-zinc-950/80 backdrop-blur-md border border-amber-400/40 text-amber-400 text-xs font-black px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                <span>ORIGINAL HOCO</span>
              </div>

              {/* Color options preview */}
              <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/80 backdrop-blur-md border border-zinc-800 p-2.5 rounded-xl flex items-center justify-between">
                <span className="text-xs text-zinc-300 font-medium">Colores Disponibles:</span>
                <div className="flex items-center gap-1.5">
                  {current.colors.map((c, idx) => (
                    <span 
                      key={idx}
                      className="w-4 h-4 rounded-full border border-zinc-600 shadow-xs" 
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel controls & thumbnails bar */}
        <div className="mt-8 pt-6 border-t border-zinc-800/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                id={`hero-dot-${idx}`}
                onClick={() => setCurrentSlide(idx)}
                className={`transition-all rounded-full cursor-pointer ${
                  currentSlide === idx 
                    ? 'w-8 h-2.5 bg-amber-400' 
                    : 'w-2.5 h-2.5 bg-zinc-700 hover:bg-zinc-500'
                }`}
                title={s.name}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              id="hero-btn-prev"
              onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              title="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs text-zinc-400 font-mono">
              0{currentSlide + 1} / 0{slides.length}
            </span>
            <button
              id="hero-btn-next"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              title="Siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
