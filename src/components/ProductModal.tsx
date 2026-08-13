import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Scale, 
  ShieldCheck, 
  Check, 
  Package, 
  FileText, 
  MessageSquare, 
  Share2, 
  Sparkles, 
  Zap, 
  CheckCircle2, 
  Truck, 
  Printer,
  ChevronRight
} from 'lucide-react';
import { Product, ProductColor } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToInquiry: (product: Product, color: ProductColor, qty: number) => void;
  onToggleCompare: (product: Product) => void;
  isCompared: boolean;
  lang: 'es' | 'en';
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToInquiry,
  onToggleCompare,
  isCompared,
  lang,
}) => {
  if (!product) return null;

  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [activeImage, setActiveImage] = useState<string>(product.coverImage);
  const [orderQty, setOrderQty] = useState<number>(product.moq);
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<'specs' | 'wholesale' | 'packing'>('specs');

  const currentTier = product.wholesalePriceTiers
    .slice()
    .reverse()
    .find((tier) => orderQty >= tier.minQty) || product.wholesalePriceTiers[0];

  const unitPrice = currentTier.pricePerUnit;
  const totalPrice = (unitPrice * orderQty).toFixed(2);

  const t = {
    es: {
      model: 'MODELO:',
      moqRequired: 'Cantidad Mínima de Pedido (MOQ):',
      unitPrice: 'Precio Unitario:',
      estimatedTotal: 'Subtotal Estimado:',
      addToQuote: 'Añadir a Lista de Cotización',
      addedSuccess: '¡Añadido a Cotización B2B!',
      compare: 'Comparar con otro modelo',
      compared: 'En comparativa',
      tabs: {
        specs: 'Especificaciones Técnicas',
        wholesale: 'Escalas de Precios Mayorista',
        packing: 'Empaque & Logística de Exportación',
      },
      highlightsTitle: 'Características Principales:',
      certifications: 'Certificaciones Internacionales:',
      whatsAppChat: 'Consultar por WhatsApp con Asesor',
      shareLink: 'Copiar Enlace de Producto',
      linkCopied: '¡Enlace Copiado!',
      officialWarranty: 'Garantía Oficial HOCO de 12 Meses en Fábrica',
      exportReady: 'Empaque Retail Premium listo para exhibición y venta',
    },
    en: {
      model: 'MODEL:',
      moqRequired: 'Minimum Order Quantity (MOQ):',
      unitPrice: 'Unit Price:',
      estimatedTotal: 'Estimated Subtotal:',
      addToQuote: 'Add to Quotation List',
      addedSuccess: 'Added to B2B Quote!',
      compare: 'Compare with another model',
      compared: 'In comparison',
      tabs: {
        specs: 'Technical Specifications',
        wholesale: 'Wholesale Price Tiers',
        packing: 'Packaging & Export Logistics',
      },
      highlightsTitle: 'Key Product Highlights:',
      certifications: 'International Certifications:',
      whatsAppChat: 'Chat on WhatsApp with Agent',
      shareLink: 'Copy Product Link',
      linkCopied: 'Link Copied!',
      officialWarranty: '12-Month Official HOCO Factory Warranty',
      exportReady: 'Premium Retail Packaging ready for shelf display',
    }
  }[lang];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hola HOCO Technology, solicito información y cotización para el producto:\n*${product.name}* (SKU: ${product.sku})\nColor: ${selectedColor.name}\nCantidad solicitada: ${orderQty} unidades.`
    );
    window.open(`https://wa.me/8613800000000?text=${msg}`, '_blank');
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6" 
      id="product-detail-modal-overlay"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-zinc-200 relative my-8"
        onClick={(e) => e.stopPropagation()}
        id="product-detail-modal-content"
      >
        {/* Close Button */}
        <button
          id="btn-close-product-modal"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-950 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto">
          {/* Left Column: Visual Gallery */}
          <div className="md:col-span-5 bg-zinc-50 p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-zinc-200">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-amber-400 text-zinc-950 text-[10px] font-black px-2.5 py-0.5 rounded-md uppercase">
                  {product.categoryName}
                </span>
                <span className="text-xs font-mono font-bold text-zinc-500">
                  {product.sku}
                </span>
              </div>

              {/* Main Active Image Stage */}
              <div className="relative aspect-square bg-white rounded-2xl p-6 border border-zinc-200 shadow-xs flex items-center justify-center">
                <img
                  src={activeImage}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain drop-shadow-lg"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-14 h-14 rounded-xl p-1 bg-white border transition-all cursor-pointer ${
                      activeImage === img ? 'border-amber-500 ring-2 ring-amber-400/40' : 'border-zinc-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quality & Warranty Banner */}
            <div className="mt-6 pt-4 border-t border-zinc-200 space-y-2 text-xs text-zinc-600">
              <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t.officialWarranty}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-500">
                <Package className="w-4 h-4 text-zinc-400" />
                <span>{t.exportReady}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Information & B2B Actions */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 leading-tight">
                {product.name}
              </h2>
              <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                {product.tagline}
              </p>
            </div>

            {/* Color Swatches */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-zinc-700">
                <span>Color Seleccionado: <span className="text-amber-600">{selectedColor.name}</span></span>
              </div>
              <div className="flex items-center gap-2">
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedColor(c);
                      if (c.imageUrl) setActiveImage(c.imageUrl);
                    }}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                      selectedColor.name === c.name 
                        ? 'border-amber-500 bg-amber-50/80 text-zinc-950 font-bold ring-1 ring-amber-400' 
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full border border-zinc-400" style={{ backgroundColor: c.hex }} />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Wholesale Pricing Tier Matrix */}
            <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-zinc-500 tracking-wider">
                  Escala de Precios Mayoristas (USD)
                </span>
                <span className="text-[11px] font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded-md">
                  MOQ: {product.moq} pcs
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                {product.wholesalePriceTiers.map((tier, idx) => {
                  const isCurrent = orderQty >= tier.minQty && (idx === product.wholesalePriceTiers.length - 1 || orderQty < product.wholesalePriceTiers[idx + 1].minQty);
                  return (
                    <div 
                      key={idx} 
                      className={`p-2.5 rounded-xl border transition-all ${
                        isCurrent 
                          ? 'bg-amber-400 border-amber-500 text-zinc-950 font-bold shadow-xs' 
                          : 'bg-white border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <div className="text-[11px] opacity-80">{tier.minQty}+ Unidades</div>
                      <div className="text-base font-extrabold">${tier.pricePerUnit.toFixed(2)}</div>
                    </div>
                  );
                })}
              </div>

              {/* Quantity Selector & Total calculation */}
              <div className="pt-2 flex items-center justify-between border-t border-zinc-200">
                <div className="flex items-center gap-2">
                  <label htmlFor="modal-qty-input" className="text-xs font-semibold text-zinc-700">Cantidad:</label>
                  <input
                    id="modal-qty-input"
                    type="number"
                    min={product.moq}
                    step={10}
                    value={orderQty}
                    onChange={(e) => setOrderQty(Math.max(product.moq, parseInt(e.target.value) || product.moq))}
                    className="w-20 px-2.5 py-1 text-sm font-bold bg-white border border-zinc-300 rounded-lg text-center focus:ring-2 focus:ring-amber-400 focus:outline-hidden"
                  />
                  <span className="text-xs text-zinc-500">uds</span>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-zinc-400 uppercase font-semibold">Total Estimado</div>
                  <div className="text-xl font-black text-zinc-950">${totalPrice} <span className="text-xs font-normal text-zinc-500">USD</span></div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button
                id="btn-modal-add-quote"
                onClick={() => {
                  onAddToInquiry(product, selectedColor, orderQty);
                }}
                className="w-full flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-zinc-950 py-3.5 px-6 rounded-xl font-extrabold text-sm shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.addToQuote} ({orderQty} uds)</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  id="btn-modal-whatsapp"
                  onClick={handleWhatsApp}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>{t.whatsAppChat}</span>
                </button>

                <button
                  id="btn-modal-compare"
                  onClick={() => onToggleCompare(product)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                    isCompared
                      ? 'bg-zinc-900 text-white border-zinc-900'
                      : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border-zinc-200'
                  }`}
                >
                  <Scale className="w-4 h-4" />
                  <span>{isCompared ? t.compared : t.compare}</span>
                </button>
              </div>
            </div>

            {/* Tabs for In-depth Details */}
            <div className="space-y-3 pt-2">
              <div className="flex border-b border-zinc-200 text-xs font-bold">
                <button
                  onClick={() => setTab('specs')}
                  className={`pb-2 px-3 transition-colors cursor-pointer border-b-2 ${
                    tab === 'specs' ? 'border-amber-500 text-zinc-950' : 'border-transparent text-zinc-400 hover:text-zinc-700'
                  }`}
                >
                  {t.tabs.specs}
                </button>
                <button
                  onClick={() => setTab('packing')}
                  className={`pb-2 px-3 transition-colors cursor-pointer border-b-2 ${
                    tab === 'packing' ? 'border-amber-500 text-zinc-950' : 'border-transparent text-zinc-400 hover:text-zinc-700'
                  }`}
                >
                  {t.tabs.packing}
                </button>
              </div>

              {tab === 'specs' && (
                <div className="space-y-3 text-xs">
                  <div className="space-y-1.5">
                    {product.specs.map((s, idx) => (
                      <div key={idx} className="flex justify-between py-1 border-b border-zinc-100">
                        <span className="text-zinc-500">{s.label}</span>
                        <span className="font-semibold text-zinc-900 text-right">{s.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <span className="text-zinc-500 font-medium block mb-1.5">{t.certifications}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.certification.map((c, i) => (
                        <span key={i} className="bg-zinc-100 text-zinc-800 font-bold px-2 py-0.5 rounded-md text-[10px]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'packing' && (
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-zinc-100">
                    <span className="text-zinc-500">Dimensiones de Empaque Individual:</span>
                    <span className="font-semibold text-zinc-900">{product.packageDetails.dimensions}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-100">
                    <span className="text-zinc-500">Peso Bruto con Caja:</span>
                    <span className="font-semibold text-zinc-900">{product.packageDetails.weight}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-100">
                    <span className="text-zinc-500">Unidades por Caja Master:</span>
                    <span className="font-semibold text-zinc-900">{product.packageDetails.cartonQty} unidades</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-100">
                    <span className="text-zinc-500">Peso de Caja Master:</span>
                    <span className="font-semibold text-zinc-900">{product.packageDetails.cartonWeight}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-100">
                    <span className="text-zinc-500">Volumen CBM por Caja:</span>
                    <span className="font-semibold text-zinc-900">{product.packageDetails.cartonVolume}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
