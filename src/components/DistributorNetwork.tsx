import React, { useState } from 'react';
import { 
  Globe2, 
  Store, 
  Building2, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Truck, 
  Phone, 
  Mail, 
  User, 
  FileText,
  Sparkles
} from 'lucide-react';
import { GLOBAL_REGIONS } from '../data/brandData';

interface DistributorNetworkProps {
  lang: 'es' | 'en';
}

export const DistributorNetwork: React.FC<DistributorNetworkProps> = ({ lang }) => {
  const [activeRegion, setActiveRegion] = useState(GLOBAL_REGIONS[0].id);
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    country: 'México',
    businessType: 'Distribuidor Mayorista',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const currentRegion = GLOBAL_REGIONS.find(r => r.id === activeRegion) || GLOBAL_REGIONS[0];

  const t = {
    es: {
      badge: 'RED DE DISTRIBUCIÓN & FRANQUICIAS',
      title: 'Presencia Global en +100 Países',
      subtitle: 'Con más de 3,000 tiendas de marca y centros de distribución logística en los 5 continentes, HOCO ofrece oportunidades exclusivas para mayoristas, importadores y franquicias oficiales.',
      storesLabel: 'Tiendas & Puntos de Venta',
      countriesLabel: 'Cobertura',
      hubLabel: 'Centro Logístico Regional:',
      flagshipsLabel: 'Principales Tiendas Insignia (Flagships):',
      formTitle: 'Solicitud de Franquicia o Distribución Mayorista',
      formSubtitle: 'Completa este formulario y un gerente regional de cuentas HOCO se comunicará contigo en menos de 24 horas.',
      company: 'Nombre de la Empresa / Negocio:',
      name: 'Nombre de Contacto:',
      email: 'Correo Electrónico Corporativo:',
      phone: 'Teléfono / WhatsApp:',
      country: 'País / Región de Operación:',
      businessType: 'Tipo de Negocio:',
      message: 'Detalle de interés (Volumen estimado, marcas actuales, territorio):',
      submitBtn: 'Enviar Solicitud de Distribución B2B',
      successTitle: '¡Solicitud Recibida con Éxito!',
      successDesc: 'Gracias por tu interés en representar a HOCO Technology. Tu ejecutivo de cuentas regional te contactará en breve con el catálogo mayorista y la lista de precios FOB/CIF.',
    },
    en: {
      badge: 'GLOBAL DISTRIBUTION & FRANCHISE',
      title: 'Global Presence Across 100+ Countries',
      subtitle: 'With over 3,000 brand stores and logistics distribution hubs worldwide, HOCO provides top-tier partnership opportunities for wholesalers, regional distributors, and brand franchise owners.',
      storesLabel: 'Stores & Retail Outlets',
      countriesLabel: 'Coverage',
      hubLabel: 'Regional Logistics Hub:',
      flagshipsLabel: 'Key Flagship Concept Stores:',
      formTitle: 'Apply for B2B Agency or Brand Franchise',
      formSubtitle: 'Submit your commercial profile and a dedicated HOCO regional manager will respond within 24 business hours.',
      company: 'Company / Business Name:',
      name: 'Contact Person:',
      email: 'Business Email:',
      phone: 'Phone / WhatsApp:',
      country: 'Country / Operating Region:',
      businessType: 'Business Type:',
      message: 'Commercial Details (Estimated volume, target channels):',
      submitBtn: 'Submit B2B Partnership Application',
      successTitle: 'Application Submitted Successfully!',
      successDesc: 'Thank you for your interest in HOCO Technology. Our international trade team will contact you promptly with our wholesale catalog and FOB/CIF pricing tier.',
    }
  }[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-16 bg-zinc-900 text-white border-b border-zinc-800" id="section-distributors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-amber-400 bg-zinc-800 px-3.5 py-1 rounded-full border border-zinc-700">
            <Globe2 className="w-4 h-4 text-amber-400" />
            {t.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.title}
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Interactive Region Selector & Details */}
        <div className="bg-zinc-950 rounded-3xl p-6 sm:p-8 border border-zinc-800 space-y-8">
          {/* Region Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-zinc-800">
            {GLOBAL_REGIONS.map((region) => (
              <button
                key={region.id}
                id={`btn-region-${region.id}`}
                onClick={() => setActiveRegion(region.id)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeRegion === region.id
                    ? 'bg-amber-400 text-zinc-950 shadow-md'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {region.name}
              </button>
            ))}
          </div>

          {/* Region Content Card */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-2xl">
                  <div className="text-2xl font-black text-amber-400">{currentRegion.storesCount}</div>
                  <div className="text-[11px] text-zinc-400 uppercase font-semibold">{t.storesLabel}</div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-2xl">
                  <div className="text-2xl font-black text-white">{currentRegion.countriesCount}</div>
                  <div className="text-[11px] text-zinc-400 uppercase font-semibold">{t.countriesLabel}</div>
                </div>
              </div>

              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                {currentRegion.description}
              </p>

              <div className="space-y-2 pt-2 text-xs">
                <div className="text-zinc-400">
                  <strong className="text-amber-400 font-bold">{t.hubLabel}</strong> {currentRegion.headquarters}
                </div>
                <div>
                  <strong className="text-zinc-300 font-bold block mb-1">{t.flagshipsLabel}</strong>
                  <div className="flex flex-wrap gap-2">
                    {currentRegion.flagships.map((city, idx) => (
                      <span key={idx} className="bg-zinc-900 text-zinc-300 border border-zinc-800 px-3 py-1 rounded-lg text-xs flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 text-amber-400" />
                        <span>{city}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Franchise Benefits Graphic */}
            <div className="md:col-span-5 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 rounded-2xl border border-zinc-800 space-y-4">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <Sparkles className="w-4 h-4" />
                <span>Beneficios Exclusivos de Franquicia HOCO:</span>
              </div>
              <ul className="text-xs text-zinc-300 space-y-2.5">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Diseño integral de tienda (Layout 3D oficial, exhibidores y señalética gratis).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Protección territorial de exclusividad para distribuidores principales.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Precios directos de fábrica FOB Shenzhen / CIF con crédito comercial.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Material publicitario y soporte de marketing digital en redes sociales.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Wholesaler Application Form */}
        <div className="bg-white text-zinc-950 rounded-3xl p-6 sm:p-10 border border-zinc-200 shadow-xl max-w-4xl mx-auto">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-black text-zinc-950">{t.successTitle}</h3>
              <p className="text-zinc-600 max-w-md mx-auto text-sm">{t.successDesc}</p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 bg-zinc-950 text-white font-bold rounded-xl text-xs hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-zinc-200 pb-4">
                <h3 className="text-xl sm:text-2xl font-black text-zinc-950">{t.formTitle}</h3>
                <p className="text-xs sm:text-sm text-zinc-500 mt-1">{t.formSubtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">{t.company}</label>
                  <input
                    required
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Ej. Tech Distribuciones S.A."
                    className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">{t.name}</label>
                  <input
                    required
                    type="text"
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    placeholder="Nombre y Apellidos"
                    className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">{t.email}</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="contacto@empresa.com"
                    className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">{t.phone}</label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+52 55 1234 5678"
                    className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">{t.country}</label>
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-hidden"
                  >
                    <option value="México">México</option>
                    <option value="Colombia">Colombia</option>
                    <option value="España">España</option>
                    <option value="Chile">Chile</option>
                    <option value="Perú">Perú</option>
                    <option value="Argentina">Argentina</option>
                    <option value="Estados Unidos">Estados Unidos</option>
                    <option value="Otro">Otro país / Región</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">{t.businessType}</label>
                  <select
                    value={formData.businessType}
                    onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-hidden"
                  >
                    <option value="Distribuidor Mayorista">Distribuidor Mayorista / Importador</option>
                    <option value="Cadena de Retail">Cadena de Tiendas / Retail</option>
                    <option value="Franquicia Oficial">Interesado en Abrir Tienda Franquicia HOCO</option>
                    <option value="E-commerce">Tienda Online / MercadoLibre / Amazon</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">{t.message}</label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe tus canales de venta, volumen estimado mensual o ciudad de interés para tienda..."
                  className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:outline-hidden"
                />
              </div>

              <button
                id="btn-submit-distributor-app"
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-zinc-950 py-4 px-6 rounded-2xl font-black text-sm shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{t.submitBtn}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
