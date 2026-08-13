import React from 'react';
import { X, Scale, ShoppingBag, Trash2, Check, Sparkles } from 'lucide-react';
import { Product, ProductColor } from '../types';

interface CompareDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProducts: Product[];
  onRemove: (productId: string) => void;
  onClear: () => void;
  onAddToInquiry: (product: Product, color: ProductColor, qty: number) => void;
  lang: 'es' | 'en';
}

export const CompareDrawer: React.FC<CompareDrawerProps> = ({
  isOpen,
  onClose,
  comparedProducts,
  onRemove,
  onClear,
  onAddToInquiry,
  lang,
}) => {
  if (!isOpen) return null;

  const t = {
    es: {
      title: 'Comparador de Especificaciones HOCO',
      subtitle: 'Compara hasta 3 modelos frente a frente para evaluar características, potencia y márgenes.',
      clearAll: 'Limpiar Todo',
      noItems: 'No hay modelos seleccionados para comparar.',
      selectHint: 'Usa el botón de la báscula en cualquier producto del catálogo para compararlo.',
      sku: 'SKU / Modelo:',
      category: 'Categoría:',
      moq: 'MOQ Mayorista:',
      price: 'Precio Escala Base:',
      highlights: 'Características Clave:',
      certifications: 'Certificaciones:',
      packageVolume: 'Volumen Empaque:',
      addToQuote: 'Añadir a Cotización',
    },
    en: {
      title: 'HOCO Specification Comparison',
      subtitle: 'Compare up to 3 models side-by-side to assess technical specs, power output, and profit margins.',
      clearAll: 'Clear All',
      noItems: 'No models selected for comparison yet.',
      selectHint: 'Click the scale icon on any catalog product card to add it here.',
      sku: 'SKU / Model:',
      category: 'Category:',
      moq: 'Wholesale MOQ:',
      price: 'Base Wholesale Tier:',
      highlights: 'Key Highlights:',
      certifications: 'Certifications:',
      packageVolume: 'Carton Volume:',
      addToQuote: 'Add to Quote',
    }
  }[lang];

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      id="compare-modal-overlay"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-zinc-200 relative my-8"
        onClick={(e) => e.stopPropagation()}
        id="compare-modal-content"
      >
        {/* Header */}
        <div className="p-6 bg-zinc-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-zinc-950 flex items-center justify-center font-bold">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">{t.title}</h2>
              <p className="text-xs text-zinc-400">{t.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {comparedProducts.length > 0 && (
              <button
                id="btn-clear-compare"
                onClick={onClear}
                className="text-xs text-rose-400 hover:text-rose-300 font-bold px-3 py-1.5 rounded-lg border border-rose-900/50 hover:bg-rose-950 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t.clearAll}</span>
              </button>
            )}
            <button
              id="btn-close-compare"
              onClick={onClose}
              className="p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Matrix Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {comparedProducts.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Scale className="w-12 h-12 text-zinc-300 mx-auto" />
              <h3 className="text-base font-bold text-zinc-700">{t.noItems}</h3>
              <p className="text-xs text-zinc-500 max-w-sm mx-auto">{t.selectHint}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {comparedProducts.map((prod) => (
                <div 
                  key={prod.id} 
                  className="bg-zinc-50 rounded-2xl border border-zinc-200 p-5 flex flex-col justify-between space-y-4 relative"
                >
                  <button
                    onClick={() => onRemove(prod.id)}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-zinc-200 hover:bg-rose-100 text-zinc-500 hover:text-rose-600 transition-colors cursor-pointer"
                    title="Eliminar de comparativa"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="space-y-3">
                    <div className="w-full aspect-square bg-white rounded-xl p-4 border border-zinc-200 flex items-center justify-center">
                      <img 
                        src={prod.coverImage} 
                        alt={prod.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div>
                      <span className="text-[10px] font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-sm">
                        {prod.sku}
                      </span>
                      <h4 className="font-extrabold text-zinc-950 text-sm mt-1 leading-snug">
                        {prod.name}
                      </h4>
                    </div>

                    {/* Pricing & MOQ */}
                    <div className="p-3 bg-white rounded-xl border border-zinc-200 space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-zinc-500">{t.moq}</span>
                        <strong className="text-zinc-900">{prod.moq} uds</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">{t.price}</span>
                        <strong className="text-amber-600 font-extrabold text-sm">
                          ${prod.wholesalePriceTiers[0]?.pricePerUnit.toFixed(2)} USD
                        </strong>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-1.5 text-xs">
                      <span className="font-bold text-zinc-700 block">{t.highlights}</span>
                      <ul className="space-y-1 text-zinc-600">
                        {prod.highlights.slice(0, 3).map((h, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Specs Table */}
                    <div className="border-t border-zinc-200 pt-2 space-y-1 text-[11px]">
                      {prod.specs.slice(0, 4).map((s, idx) => (
                        <div key={idx} className="flex justify-between py-0.5 border-b border-zinc-100">
                          <span className="text-zinc-400">{s.label}:</span>
                          <span className="font-semibold text-zinc-800 text-right truncate max-w-[140px]">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onAddToInquiry(prod, prod.colors[0], prod.moq);
                    }}
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-zinc-950 hover:bg-amber-400 hover:text-zinc-950 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{t.addToQuote}</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
