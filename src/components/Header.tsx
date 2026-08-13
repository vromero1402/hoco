import React, { useState } from 'react';
import { 
  Search, 
  ShieldCheck, 
  ShoppingBag, 
  Scale, 
  Menu, 
  X, 
  Globe, 
  PhoneCall, 
  Sparkles, 
  Zap, 
  ChevronDown,
  Building2,
  FileSpreadsheet
} from 'lucide-react';
import { ProductCategory } from '../types';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  selectedCategory: ProductCategory;
  setSelectedCategory: (cat: ProductCategory) => void;
  inquiryItemsCount: number;
  compareItemsCount: number;
  onOpenInquiryCart: () => void;
  onOpenCompare: () => void;
  onOpenSearch: () => void;
  lang: 'es' | 'en';
  setLang: (lang: 'es' | 'en') => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection,
  setSelectedCategory,
  inquiryItemsCount,
  compareItemsCount,
  onOpenInquiryCart,
  onOpenCompare,
  onOpenSearch,
  lang,
  setLang,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);

  const t = {
    es: {
      topAnnouncement: '🔥 Catálogo Oficial 2025 | Red de Franquicias y Distribución en +100 Países | Garantía Oficial HOCO',
      b2bPortal: 'Portal Mayorista B2B',
      antiCounterfeit: 'Verificar Autenticidad',
      allProducts: 'Productos & Catálogo',
      newArrivals: 'Novedades 2025',
      selectedSeries: 'HOCO Selected',
      distributors: 'Distribuidores & Franquicias',
      about: 'Sobre HOCO',
      news: 'Noticias & Ferias',
      searchPlaceholder: 'Buscar productos (ej. GaN 100W, ANC, Qi2...)',
      quoteCart: 'Cotización B2B',
      compare: 'Comparar',
      fastCategories: 'Categorías Destacadas',
      charging: 'Carga & Energía GaN',
      audio: 'Audio TWS & Cascos',
      wearables: 'Smartwatches AMOLED',
      car: 'Soportes & Auto',
      cables: 'Cables & Hubs',
    },
    en: {
      topAnnouncement: '🔥 Official 2025 Catalog | Global Franchise & Wholesaler Network in 100+ Countries | Official HOCO Warranty',
      b2bPortal: 'B2B Wholesale Portal',
      antiCounterfeit: 'Verify Authenticity',
      allProducts: 'Products & Catalog',
      newArrivals: 'New Arrivals 2025',
      selectedSeries: 'HOCO Selected',
      distributors: 'Distributors & Franchise',
      about: 'About HOCO',
      news: 'News & Exhibitions',
      searchPlaceholder: 'Search products (e.g. 100W GaN, ANC, Qi2...)',
      quoteCart: 'B2B Quote',
      compare: 'Compare',
      fastCategories: 'Featured Categories',
      charging: 'GaN Fast Charging',
      audio: 'TWS Audio & Headsets',
      wearables: 'AMOLED Smartwatches',
      car: 'In-Car Accessories',
      cables: 'Cables & Hubs',
    }
  }[lang];

  const handleNavClick = (sectionId: string, category?: ProductCategory) => {
    setActiveSection(sectionId);
    if (category) {
      setSelectedCategory(category);
    }
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs border-b border-zinc-200" id="header-main">
      {/* Top Announcement Bar */}
      <div className="bg-zinc-950 text-zinc-300 text-xs py-2 px-4 border-b border-zinc-800" id="top-announcement-bar">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="inline-flex items-center justify-center bg-amber-400 text-zinc-950 text-[10px] font-extrabold px-1.5 py-0.5 rounded-xs tracking-wider uppercase">
              HOCO GLOBAL
            </span>
            <p className="truncate text-zinc-300 font-medium">
              {t.topAnnouncement}
            </p>
          </div>

          <div className="hidden md:flex items-center gap-4 shrink-0 text-zinc-400">
            <button 
              id="header-btn-verify-top"
              onClick={() => handleNavClick('section-verify')}
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors font-medium cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.antiCounterfeit}</span>
            </button>

            <span className="text-zinc-700">|</span>

            <button
              id="header-btn-b2b-top"
              onClick={() => handleNavClick('section-distributors')}
              className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>{t.b2bPortal}</span>
            </button>

            <span className="text-zinc-700">|</span>

            <div className="flex items-center gap-1 text-zinc-400">
              <Globe className="w-3.5 h-3.5" />
              <button
                id="header-btn-lang-toggle"
                onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                className="hover:text-white transition-colors uppercase font-bold text-[11px] cursor-pointer"
              >
                {lang === 'es' ? 'ES 🇪🇸' : 'EN 🇺🇸'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <button
              id="brand-logo-btn"
              onClick={() => handleNavClick('section-hero')}
              className="flex items-center gap-2.5 text-left group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-400 flex items-center justify-center text-zinc-950 font-black text-2xl tracking-tighter shadow-sm group-hover:scale-105 transition-transform">
                h.
              </div>
              <div>
                <span className="text-2xl font-black tracking-tight text-zinc-950 flex items-center">
                  hoco<span className="text-amber-500 font-extrabold">.</span>
                </span>
                <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase block -mt-1">
                  MAKE SOMETHING YOU LOVE
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 ml-4" id="desktop-main-navigation">
              {/* Products Mega Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setProductsDropdownOpen(true)}
                onMouseLeave={() => setProductsDropdownOpen(false)}
              >
                <button
                  id="nav-dropdown-products-trigger"
                  onClick={() => handleNavClick('section-catalog')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    activeSection === 'section-catalog'
                      ? 'text-zinc-950 bg-amber-50'
                      : 'text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100'
                  }`}
                >
                  <span>{t.allProducts}</span>
                  <ChevronDown className="w-4 h-4 text-zinc-500" />
                </button>

                {productsDropdownOpen && (
                  <div className="absolute top-full left-0 w-80 bg-white rounded-xl shadow-xl border border-zinc-200 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 px-3 py-1.5">
                      {t.fastCategories}
                    </div>
                    <div className="space-y-1">
                      <button
                        onClick={() => handleNavClick('section-catalog', 'charging')}
                        className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-amber-50 text-zinc-800 hover:text-amber-900 transition-colors text-sm font-medium cursor-pointer"
                      >
                        <Zap className="w-4 h-4 text-amber-500" />
                        <span>{t.charging}</span>
                      </button>
                      <button
                        onClick={() => handleNavClick('section-catalog', 'audio')}
                        className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-amber-50 text-zinc-800 hover:text-amber-900 transition-colors text-sm font-medium cursor-pointer"
                      >
                        <span className="w-4 h-4 text-amber-500 text-center font-bold">🎧</span>
                        <span>{t.audio}</span>
                      </button>
                      <button
                        onClick={() => handleNavClick('section-catalog', 'wearables')}
                        className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-amber-50 text-zinc-800 hover:text-amber-900 transition-colors text-sm font-medium cursor-pointer"
                      >
                        <span className="w-4 h-4 text-amber-500 text-center font-bold">⌚</span>
                        <span>{t.wearables}</span>
                      </button>
                      <button
                        onClick={() => handleNavClick('section-catalog', 'car')}
                        className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-amber-50 text-zinc-800 hover:text-amber-900 transition-colors text-sm font-medium cursor-pointer"
                      >
                        <span className="w-4 h-4 text-amber-500 text-center font-bold">🚗</span>
                        <span>{t.car}</span>
                      </button>
                      <button
                        onClick={() => handleNavClick('section-catalog', 'cables_hubs')}
                        className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-amber-50 text-zinc-800 hover:text-amber-900 transition-colors text-sm font-medium cursor-pointer"
                      >
                        <span className="w-4 h-4 text-amber-500 text-center font-bold">🔌</span>
                        <span>{t.cables}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button
                id="nav-link-selected"
                onClick={() => handleNavClick('section-brand')}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer flex items-center gap-1"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>{t.selectedSeries}</span>
              </button>

              <button
                id="nav-link-verify"
                onClick={() => handleNavClick('section-verify')}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer flex items-center gap-1"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t.antiCounterfeit}</span>
              </button>

              <button
                id="nav-link-distributors"
                onClick={() => handleNavClick('section-distributors')}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                {t.distributors}
              </button>

              <button
                id="nav-link-news"
                onClick={() => handleNavClick('section-news')}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                {t.news}
              </button>
            </nav>
          </div>

          {/* Action Tools & Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Instant Search Bar Button */}
            <button
              id="header-btn-search"
              onClick={onOpenSearch}
              className="flex items-center gap-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-600 px-3.5 py-2 rounded-full text-sm transition-colors border border-zinc-200 cursor-pointer"
              title="Buscar en catálogo"
            >
              <Search className="w-4 h-4 text-zinc-500" />
              <span className="hidden md:inline text-xs text-zinc-500 font-medium">{t.searchPlaceholder}</span>
            </button>

            {/* Compare Drawer Button */}
            <button
              id="header-btn-compare"
              onClick={onOpenCompare}
              className={`relative p-2.5 rounded-full transition-colors cursor-pointer border ${
                compareItemsCount > 0 
                  ? 'bg-amber-50 border-amber-300 text-amber-900' 
                  : 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:bg-zinc-200'
              }`}
              title={t.compare}
            >
              <Scale className="w-4 h-4" />
              {compareItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-zinc-950 text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {compareItemsCount}
                </span>
              )}
            </button>

            {/* B2B Quotation / Inquiry Cart Drawer */}
            <button
              id="header-btn-inquiry-cart"
              onClick={onOpenInquiryCart}
              className="relative flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2 rounded-full text-sm font-bold transition-transform active:scale-95 shadow-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">{t.quoteCart}</span>
              {inquiryItemsCount > 0 && (
                <span className="bg-amber-400 text-zinc-950 text-xs font-black px-1.5 py-0.5 rounded-full">
                  {inquiryItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              id="header-btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-zinc-100 text-zinc-800 hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-zinc-200 px-4 pt-3 pb-6 space-y-3 shadow-lg" id="mobile-menu-drawer">
          <div className="space-y-1">
            <button
              onClick={() => handleNavClick('section-catalog')}
              className="w-full text-left px-3 py-2 rounded-lg text-base font-semibold text-zinc-900 hover:bg-zinc-100"
            >
              {t.allProducts}
            </button>
            <div className="pl-4 space-y-1 border-l-2 border-amber-400 ml-3">
              <button
                onClick={() => handleNavClick('section-catalog', 'charging')}
                className="w-full text-left py-1 text-sm text-zinc-600 hover:text-zinc-950"
              >
                {t.charging}
              </button>
              <button
                onClick={() => handleNavClick('section-catalog', 'audio')}
                className="w-full text-left py-1 text-sm text-zinc-600 hover:text-zinc-950"
              >
                {t.audio}
              </button>
              <button
                onClick={() => handleNavClick('section-catalog', 'wearables')}
                className="w-full text-left py-1 text-sm text-zinc-600 hover:text-zinc-950"
              >
                {t.wearables}
              </button>
              <button
                onClick={() => handleNavClick('section-catalog', 'car')}
                className="w-full text-left py-1 text-sm text-zinc-600 hover:text-zinc-950"
              >
                {t.car}
              </button>
              <button
                onClick={() => handleNavClick('section-catalog', 'cables_hubs')}
                className="w-full text-left py-1 text-sm text-zinc-600 hover:text-zinc-950"
              >
                {t.cables}
              </button>
            </div>
            <button
              onClick={() => handleNavClick('section-brand')}
              className="w-full text-left px-3 py-2 rounded-lg text-base font-semibold text-zinc-900 hover:bg-zinc-100"
            >
              {t.selectedSeries}
            </button>
            <button
              onClick={() => handleNavClick('section-verify')}
              className="w-full text-left px-3 py-2 rounded-lg text-base font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 flex items-center gap-2"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>{t.antiCounterfeit}</span>
            </button>
            <button
              onClick={() => handleNavClick('section-distributors')}
              className="w-full text-left px-3 py-2 rounded-lg text-base font-semibold text-zinc-900 hover:bg-zinc-100"
            >
              {t.distributors}
            </button>
            <button
              onClick={() => handleNavClick('section-news')}
              className="w-full text-left px-3 py-2 rounded-lg text-base font-semibold text-zinc-900 hover:bg-zinc-100"
            >
              {t.news}
            </button>
          </div>

          <div className="pt-3 border-t border-zinc-200 flex items-center justify-between text-sm">
            <span className="text-zinc-500">Idioma / Language:</span>
            <button
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="font-bold text-zinc-900 px-3 py-1 bg-zinc-100 rounded-md"
            >
              {lang === 'es' ? 'Español (ES)' : 'English (EN)'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
