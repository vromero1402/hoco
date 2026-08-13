import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  Globe2, 
  Award,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { ProductCategory } from '../types';

interface FooterProps {
  onSelectCategory: (cat: ProductCategory) => void;
  onNavigateSection: (sectionId: string) => void;
  lang: 'es' | 'en';
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onNavigateSection,
  lang,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const t = {
    es: {
      brandTagline: 'Desde 2009, HOCO. Technology diseña y fabrica accesorios digitales de vanguardia tecnológica, estética premium y durabilidad garantizada para usuarios en más de 100 países.',
      hqTitle: 'Sede Corporativa Central:',
      hqAddress: 'HOCO Technology Building, Minzhi, Longhua District, Shenzhen, Guangdong, China (518131)',
      logisticsCenter: 'Centro Logístico Global: 50,000 m² Parque Industrial de Automatización, Dongguan.',
      newsletterTitle: 'Suscríbete al Catálogo de Nuevos Lanzamientos',
      newsletterDesc: 'Recibe mensualmente las últimas novedades de productos, fichas técnicas y ofertas mayoristas exclusivas.',
      subscribeBtn: 'Suscribirme',
      subscribedMsg: '¡Gracias por suscribirte al boletín oficial de HOCO!',
      colProducts: 'Categorías de Catálogo',
      colSupport: 'Soporte & Verificación',
      colB2B: 'Comercio Exterior & B2B',
      colContact: 'Contacto Internacional',
      verifyLink: 'Verificación Anti-Copia (16 Dígitos)',
      warrantyLink: 'Garantía Oficial de Fábrica (12 Meses)',
      certLink: 'Certificaciones CE / FCC / RoHS',
      downloadLink: 'Descarga de Catálogo PDF 2025',
      b2bAgency: 'Solicitud de Franquicia HOCO',
      b2bWholesale: 'Cotización para Importadores',
      b2bOem: 'Servicios de Fabricación OEM / ODM',
      allRights: 'Todos los derechos reservados. HOCO. Technology Development Co., Ltd.',
      disclaimer: 'Sitio y catálogo de exhibición oficial de la marca HOCO. Las especificaciones y precios de referencia están sujetos a volumen y cotización comercial FOB/CIF.',
    },
    en: {
      brandTagline: 'Established in 2009, HOCO. Technology creates cutting-edge digital accessories combining refined industrial aesthetics, reliability, and accessible value across 100+ countries.',
      hqTitle: 'Global Corporate Headquarters:',
      hqAddress: 'HOCO Technology Building, Minzhi, Longhua District, Shenzhen, Guangdong, China (518131)',
      logisticsCenter: 'Global Logistics Center: 50,000 m² Automated Supply Hub, Dongguan.',
      newsletterTitle: 'Subscribe to New Release Product Catalog',
      newsletterDesc: 'Receive monthly updates on new flagships, technical spec sheets, and exclusive wholesale pricing.',
      subscribeBtn: 'Subscribe',
      subscribedMsg: 'Thank you for subscribing to official HOCO bulletins!',
      colProducts: 'Catalog Categories',
      colSupport: 'Support & Verification',
      colB2B: 'International Trade & B2B',
      colContact: 'Global Contact Channels',
      verifyLink: 'Anti-Counterfeit Check (16 Digits)',
      warrantyLink: 'Official Factory Warranty (12 Months)',
      certLink: 'CE / FCC / RoHS Compliance',
      downloadLink: 'Download 2025 PDF Catalog',
      b2bAgency: 'Franchise & Agency Application',
      b2bWholesale: 'Importer Wholesale Quotation',
      b2bOem: 'OEM / ODM Manufacturing Services',
      allRights: 'All rights reserved. HOCO. Technology Development Co., Ltd.',
      disclaimer: 'Official brand showcase portal. Technical specifications and wholesale reference pricing are subject to final commercial contract terms (FOB/CIF).',
    }
  }[lang];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
    }
  };

  return (
    <footer className="bg-zinc-950 text-white border-t border-zinc-800" id="footer-main">
      {/* Top Newsletter Bar */}
      <div className="border-b border-zinc-800/80 py-10 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-zinc-800 px-2.5 py-0.5 rounded-sm">
                NEWSLETTER OFICIAL
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                {t.newsletterTitle}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400">
                {t.newsletterDesc}
              </p>
            </div>

            <div className="lg:col-span-5">
              {newsletterSubscribed ? (
                <div className="flex items-center gap-2 bg-emerald-950/80 border border-emerald-500 text-emerald-300 px-4 py-3 rounded-2xl text-xs font-bold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>{t.subscribedMsg}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    required
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="tucorreo@empresa.com"
                    className="flex-1 px-4 py-3 bg-zinc-900 border border-zinc-700 focus:border-amber-400 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-hidden"
                  />
                  <button
                    id="btn-footer-newsletter-subscribe"
                    type="submit"
                    className="bg-amber-400 hover:bg-amber-300 text-zinc-950 px-5 py-3 rounded-xl font-extrabold text-xs transition-colors shrink-0 cursor-pointer"
                  >
                    {t.subscribeBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Directory Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Intro Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400 flex items-center justify-center text-zinc-950 font-black text-xl">
                h.
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                hoco<span className="text-amber-400">.</span>
              </span>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              {t.brandTagline}
            </p>

            <div className="space-y-2 pt-2 text-xs text-zinc-400 border-t border-zinc-800">
              <div>
                <strong className="text-zinc-200 block mb-0.5">{t.hqTitle}</strong>
                <span>{t.hqAddress}</span>
              </div>
              <div className="text-zinc-500">
                {t.logisticsCenter}
              </div>
            </div>
          </div>

          {/* Product Categories Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">
              {t.colProducts}
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('charging');
                    onNavigateSection('section-catalog');
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Carga Rápida GaN & Power Banks
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('audio');
                    onNavigateSection('section-catalog');
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Auriculares TWS & Hi-Fi
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('wearables');
                    onNavigateSection('section-catalog');
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Smartwatches AMOLED
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('car');
                    onNavigateSection('section-catalog');
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Soportes Qi2 & Auto
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('cables_hubs');
                    onNavigateSection('section-catalog');
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Hubs USB-C & Cables
                </button>
              </li>
            </ul>
          </div>

          {/* Support & Quality Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">
              {t.colSupport}
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li>
                <button
                  onClick={() => onNavigateSection('section-verify')}
                  className="hover:text-white transition-colors flex items-center gap-1 text-emerald-400 font-semibold cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{t.verifyLink}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('section-brand')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.warrantyLink}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('section-brand')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.certLink}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('section-catalog')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.downloadLink}
                </button>
              </li>
            </ul>
          </div>

          {/* B2B Wholesale Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">
              {t.colContact}
            </h4>
            <div className="space-y-2 text-xs text-zinc-300">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-mono">export@hocotech.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+86 755 8329 8899</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp Oficial B2B: +86 138 0000 0000</span>
              </div>
            </div>

            <div className="pt-3">
              <button
                onClick={() => onNavigateSection('section-distributors')}
                className="w-full py-2.5 px-4 bg-zinc-900 hover:bg-amber-400 hover:text-zinc-950 text-white rounded-xl text-xs font-bold transition-all border border-zinc-800 cursor-pointer text-center block"
              >
                {t.b2bAgency}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="mt-12 pt-8 border-t border-zinc-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            © 2009 - 2025 {t.allRights}
          </div>
          <div className="text-center md:text-right text-[11px] max-w-xl">
            {t.disclaimer}
          </div>
        </div>
      </div>
    </footer>
  );
};
