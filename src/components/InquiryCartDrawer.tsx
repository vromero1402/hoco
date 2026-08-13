import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  Send, 
  FileText, 
  MessageSquare, 
  Truck, 
  Box, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { InquiryItem } from '../types';

interface InquiryCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: InquiryItem[];
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  lang: 'es' | 'en';
}

export const InquiryCartDrawer: React.FC<InquiryCartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  lang,
}) => {
  if (!isOpen) return null;

  const [rfqSubmitted, setRfqSubmitted] = useState(false);
  const [rfqDetails, setRfqDetails] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    destCountry: 'México',
    shippingTerm: 'FOB Shenzhen',
  });

  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = items.reduce((acc, item) => {
    const tier = item.product.wholesalePriceTiers
      .slice()
      .reverse()
      .find((t) => item.quantity >= t.minQty) || item.product.wholesalePriceTiers[0];
    return acc + tier.pricePerUnit * item.quantity;
  }, 0);

  const estimatedCBM = (items.reduce((acc, item) => {
    const volNum = parseFloat(item.product.packageDetails.cartonVolume) || 0.035;
    const cartons = Math.ceil(item.quantity / (item.product.packageDetails.cartonQty || 50));
    return acc + cartons * volNum;
  }, 0)).toFixed(3);

  const estimatedWeight = (items.reduce((acc, item) => {
    const wtNum = parseFloat(item.product.packageDetails.cartonWeight) || 10;
    const cartons = Math.ceil(item.quantity / (item.product.packageDetails.cartonQty || 50));
    return acc + cartons * wtNum;
  }, 0)).toFixed(1);

  const t = {
    es: {
      title: 'Cotizador Mayorista & Carrito B2B',
      subtitle: 'Calcula tu pedido mayorista FOB/CIF con cálculo automático de volumen CBM y peso de carga.',
      clear: 'Vaciar',
      empty: 'Tu lista de cotización está vacía.',
      emptyHint: 'Agrega productos desde el catálogo para generar tu proforma de importación.',
      moqWarn: 'MOQ mínimo:',
      unitPrice: 'Precio escala:',
      logisticsTitle: 'Estimación de Carga Logística',
      totalUnits: 'Total Unidades:',
      totalCBM: 'Volumen Total:',
      totalWeight: 'Peso Bruto:',
      subtotalFOB: 'Subtotal Estimado FOB:',
      sendWhatsApp: 'Enviar Lista por WhatsApp',
      requestOfficialProforma: 'Solicitar Proforma Oficial PDF / B2B',
      name: 'Nombre:',
      email: 'Email Corporativo:',
      company: 'Empresa:',
      phone: 'WhatsApp / Tel:',
      country: 'País de Destino:',
      incoterm: 'Término de Entrega:',
      submitRfq: 'Emitir Solicitud de Cotización Oficial',
      rfqSuccess: '¡Proforma Solicitada con Éxito!',
      rfqSuccessDesc: 'Hemos registrado tu lista de productos. En breve recibirás la factura proforma oficial con tarifas de flete marítimo/aéreo a tu correo.',
    },
    en: {
      title: 'B2B Wholesale Quotation & Cart',
      subtitle: 'Calculate your wholesale order with real-time CBM volume and gross shipping weight estimates.',
      clear: 'Clear',
      empty: 'Your inquiry basket is empty.',
      emptyHint: 'Add products from the catalog to build your proforma quote.',
      moqWarn: 'Minimum MOQ:',
      unitPrice: 'Tier Price:',
      logisticsTitle: 'Logistics & Cargo Estimation',
      totalUnits: 'Total Units:',
      totalCBM: 'Total Volume:',
      totalWeight: 'Gross Weight:',
      subtotalFOB: 'Estimated FOB Subtotal:',
      sendWhatsApp: 'Send List via WhatsApp',
      requestOfficialProforma: 'Request Official Proforma PDF / B2B',
      name: 'Full Name:',
      email: 'Corporate Email:',
      company: 'Company:',
      phone: 'WhatsApp / Phone:',
      country: 'Destination Country:',
      incoterm: 'Shipping Term:',
      submitRfq: 'Submit Official RFQ Order',
      rfqSuccess: 'Proforma Inquiry Submitted!',
      rfqSuccessDesc: 'Your product selection is logged. Our export manager will email you the official proforma invoice with air/sea shipping rates.',
    }
  }[lang];

  const handleWhatsAppSend = () => {
    let text = `*SOLICITUD DE COTIZACIÓN MAYORISTA HOCO TECHNOLOGY*\n\n`;
    items.forEach((item, idx) => {
      text += `${idx + 1}. ${item.product.name} (SKU: ${item.product.sku})\n   - Color: ${item.selectedColor.name}\n   - Cantidad: ${item.quantity} unidades\n\n`;
    });
    text += `*TOTAL UNIDADES:* ${totalUnits} pcs\n*VOLUMEN ESTIMADO:* ${estimatedCBM} CBM\n*SUBTOTAL ESTIMADO:* $${subtotal.toFixed(2)} USD (FOB Shenzhen)\n\nPor favor confirmar disponibilidad y cotizar envío.`;
    window.open(`https://wa.me/8613800000000?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/70 backdrop-blur-xs flex justify-end"
      id="inquiry-cart-overlay"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-xl min-h-screen shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
        id="inquiry-cart-drawer"
      >
        {/* Header */}
        <div className="p-6 bg-zinc-950 text-white flex items-center justify-between border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-zinc-950 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">{t.title}</h2>
              <p className="text-xs text-zinc-400">{items.length} modelos seleccionados</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                id="btn-clear-inquiry-cart"
                onClick={onClearCart}
                className="text-xs text-zinc-400 hover:text-rose-400 transition-colors p-2 cursor-pointer"
                title={t.clear}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              id="btn-close-inquiry-cart"
              onClick={onClose}
              className="p-2 rounded-full bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cart Content */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 text-zinc-300 mx-auto" />
              <h3 className="text-base font-bold text-zinc-800">{t.empty}</h3>
              <p className="text-xs text-zinc-500 max-w-xs mx-auto">{t.emptyHint}</p>
            </div>
          ) : rfqSubmitted ? (
            <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-8 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-emerald-950">{t.rfqSuccess}</h3>
              <p className="text-xs text-emerald-800 leading-relaxed">{t.rfqSuccessDesc}</p>
              <div className="p-4 bg-white rounded-xl text-left text-xs space-y-1.5 border border-emerald-200">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Unidades Totales:</span>
                  <strong className="text-zinc-900">{totalUnits} pcs</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Subtotal FOB Estimado:</span>
                  <strong className="text-emerald-700">${subtotal.toFixed(2)} USD</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Volumen CBM:</span>
                  <strong className="text-zinc-900">{estimatedCBM} CBM</strong>
                </div>
              </div>
              <button
                onClick={() => {
                  setRfqSubmitted(false);
                  onClearCart();
                  onClose();
                }}
                className="px-6 py-2.5 bg-zinc-950 text-white font-bold rounded-xl text-xs hover:bg-zinc-800 cursor-pointer"
              >
                Aceptar y Cerrar
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Items List */}
              {items.map((item) => {
                const tier = item.product.wholesalePriceTiers
                  .slice()
                  .reverse()
                  .find((t) => item.quantity >= t.minQty) || item.product.wholesalePriceTiers[0];

                const itemTotal = (tier.pricePerUnit * item.quantity).toFixed(2);

                return (
                  <div 
                    key={item.product.id}
                    className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 flex gap-4 items-start relative"
                  >
                    <div className="w-16 h-16 bg-white rounded-xl p-2 border border-zinc-200 shrink-0 flex items-center justify-center">
                      <img 
                        src={item.selectedColor.imageUrl || item.product.coverImage} 
                        alt={item.product.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-mono text-zinc-500">{item.product.sku}</span>
                          <h4 className="text-xs font-bold text-zinc-950 leading-snug">{item.product.name}</h4>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-zinc-400 hover:text-rose-500 transition-colors p-1 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                        <span>Color:</span>
                        <span className="w-2.5 h-2.5 rounded-full inline-block border border-zinc-400" style={{ backgroundColor: item.selectedColor.hex }} />
                        <span className="font-semibold text-zinc-800">{item.selectedColor.name}</span>
                      </div>

                      <div className="pt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <label className="text-[11px] text-zinc-500 font-medium">Cant:</label>
                          <input
                            type="number"
                            min={item.product.moq}
                            step={10}
                            value={item.quantity}
                            onChange={(e) => onUpdateQty(item.product.id, parseInt(e.target.value) || item.product.moq)}
                            className="w-16 px-2 py-0.5 text-xs font-bold bg-white border border-zinc-300 rounded text-center"
                          />
                          <span className="text-[10px] text-zinc-400">uds</span>
                        </div>

                        <div className="text-right">
                          <div className="text-xs font-extrabold text-zinc-950">${itemTotal} USD</div>
                          <div className="text-[10px] text-zinc-400">(${tier.pricePerUnit.toFixed(2)}/u)</div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Logistics Summary Box */}
              <div className="p-4 bg-zinc-900 text-white rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                  <Truck className="w-4 h-4" />
                  <span>{t.logisticsTitle}</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="bg-zinc-800/80 p-2 rounded-xl">
                    <div className="text-zinc-400 text-[10px] uppercase">Unidades</div>
                    <div className="text-sm font-black text-white">{totalUnits} pcs</div>
                  </div>
                  <div className="bg-zinc-800/80 p-2 rounded-xl">
                    <div className="text-zinc-400 text-[10px] uppercase">Volumen CBM</div>
                    <div className="text-sm font-black text-amber-400">{estimatedCBM} m³</div>
                  </div>
                  <div className="bg-zinc-800/80 p-2 rounded-xl">
                    <div className="text-zinc-400 text-[10px] uppercase">Peso Bruto</div>
                    <div className="text-sm font-black text-white">{estimatedWeight} kg</div>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-800 flex justify-between items-center text-sm">
                  <span className="text-zinc-300 font-bold">{t.subtotalFOB}</span>
                  <span className="text-xl font-black text-amber-400">${subtotal.toFixed(2)} <span className="text-xs font-normal text-zinc-400">USD</span></span>
                </div>
              </div>

              {/* Direct Checkout / RFQ Form */}
              <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-700">
                  {t.requestOfficialProforma}
                </h4>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <input
                    type="text"
                    placeholder={t.name}
                    value={rfqDetails.name}
                    onChange={(e) => setRfqDetails({ ...rfqDetails, name: e.target.value })}
                    className="px-2.5 py-1.5 bg-white border border-zinc-300 rounded-lg"
                  />
                  <input
                    type="email"
                    placeholder={t.email}
                    value={rfqDetails.email}
                    onChange={(e) => setRfqDetails({ ...rfqDetails, email: e.target.value })}
                    className="px-2.5 py-1.5 bg-white border border-zinc-300 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder={t.company}
                    value={rfqDetails.company}
                    onChange={(e) => setRfqDetails({ ...rfqDetails, company: e.target.value })}
                    className="px-2.5 py-1.5 bg-white border border-zinc-300 rounded-lg"
                  />
                  <input
                    type="tel"
                    placeholder={t.phone}
                    value={rfqDetails.phone}
                    onChange={(e) => setRfqDetails({ ...rfqDetails, phone: e.target.value })}
                    className="px-2.5 py-1.5 bg-white border border-zinc-300 rounded-lg"
                  />
                </div>

                <button
                  id="btn-submit-rfq-order"
                  onClick={() => setRfqSubmitted(true)}
                  className="w-full flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-zinc-950 py-3 rounded-xl font-bold text-xs shadow-sm cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.submitRfq}</span>
                </button>
              </div>

              {/* Instant WhatsApp Quick Button */}
              <button
                id="btn-whatsapp-cart"
                onClick={handleWhatsAppSend}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold text-xs shadow-sm cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t.sendWhatsApp}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
