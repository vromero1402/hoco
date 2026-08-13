import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { CategoryNav } from './components/CategoryNav';
import { ProductExplorer } from './components/ProductExplorer';
import { AntiCounterfeitChecker } from './components/AntiCounterfeitChecker';
import { BrandShowcase } from './components/BrandShowcase';
import { DistributorNetwork } from './components/DistributorNetwork';
import { NewsExhibitions } from './components/NewsExhibitions';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CompareDrawer } from './components/CompareDrawer';
import { InquiryCartDrawer } from './components/InquiryCartDrawer';
import { SearchModal } from './components/SearchModal';

import { PRODUCTS } from './data/products';
import { Product, ProductCategory, ProductColor, InquiryItem } from './types';
import { MessageSquare, ArrowUp, ShieldCheck } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const [activeSection, setActiveSection] = useState('section-hero');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  
  // Modals & Drawers State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isInquiryCartOpen, setIsInquiryCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Cart / RFQ State
  const [inquiryItems, setInquiryItems] = useState<InquiryItem[]>([
    // Pre-populate with 1 starter item for instant interactive delight
    {
      product: PRODUCTS[0],
      selectedColor: PRODUCTS[0].colors[0],
      quantity: PRODUCTS[0].moq,
    }
  ]);

  // Comparison State
  const [comparedProducts, setComparedProducts] = useState<Product[]>([
    PRODUCTS[0],
    PRODUCTS[1]
  ]);

  const featuredProducts = PRODUCTS.filter(p => p.featured);

  // Cart operations
  const handleAddToInquiry = (product: Product, color: ProductColor, qty: number) => {
    setInquiryItems((prev) => {
      const existingIdx = prev.findIndex(item => item.product.id === product.id && item.selectedColor.name === color.name);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx].quantity += qty;
        return updated;
      }
      return [...prev, { product, selectedColor: color, quantity: qty }];
    });
    setIsInquiryCartOpen(true);
  };

  const handleUpdateCartQty = (productId: string, qty: number) => {
    setInquiryItems((prev) => 
      prev.map(item => item.product.id === productId ? { ...item, quantity: qty } : item)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setInquiryItems((prev) => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setInquiryItems([]);
  };

  // Compare operations
  const handleToggleCompare = (product: Product) => {
    setComparedProducts((prev) => {
      if (prev.some(p => p.id === product.id)) {
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 3) {
        // Cap at 3 items
        return [...prev.slice(1), product];
      }
      return [...prev, product];
    });
    setIsCompareOpen(true);
  };

  const handleRemoveCompare = (productId: string) => {
    setComparedProducts((prev) => prev.filter(p => p.id !== productId));
  };

  const handleClearCompare = () => {
    setComparedProducts([]);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans text-zinc-900 selection:bg-amber-400 selection:text-zinc-950">
      {/* Global Header */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        inquiryItemsCount={inquiryItems.length}
        compareItemsCount={comparedProducts.length}
        onOpenInquiryCart={() => setIsInquiryCartOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        lang={lang}
        setLang={setLang}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Flagship Carousel */}
        <HeroSlider
          featuredProducts={featuredProducts}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onExploreCategory={(cat) => {
            setSelectedCategory(cat as ProductCategory);
            const el = document.getElementById('section-catalog');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          lang={lang}
        />

        {/* 2. Category Quick Nav Bar */}
        <CategoryNav
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            const el = document.getElementById('section-catalog');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          lang={lang}
        />

        {/* 3. Product Catalog & Interactive Filter Explorer */}
        <ProductExplorer
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onAddToInquiry={handleAddToInquiry}
          onToggleCompare={handleToggleCompare}
          comparedIds={comparedProducts.map(p => p.id)}
          cartProductIds={inquiryItems.map(i => i.product.id)}
          lang={lang}
        />

        {/* 4. Anti-Counterfeit Verification Center (Signature HOCO Feature) */}
        <AntiCounterfeitChecker lang={lang} />

        {/* 5. Brand Heritage & "Make Something You Love" */}
        <BrandShowcase
          lang={lang}
          onExploreProducts={() => {
            setSelectedCategory('all');
            const el = document.getElementById('section-catalog');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 6. Global Distributor Network & Franchise Agency Application */}
        <DistributorNetwork lang={lang} />

        {/* 7. News & Trade Shows (Canton Fair, Global Sources HK, IFA Berlin) */}
        <NewsExhibitions lang={lang} />
      </main>

      {/* Global Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          const el = document.getElementById('section-catalog');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onNavigateSection={(sectionId) => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        lang={lang}
      />

      {/* Floating Fast Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Direct WhatsApp Instant Consultation */}
        <button
          id="btn-floating-whatsapp"
          onClick={() => {
            const msg = encodeURIComponent('Hola HOCO Technology, deseo recibir información mayorista y el catálogo de precios actualizado.');
            window.open(`https://wa.me/8613800000000?text=${msg}`, '_blank');
          }}
          className="w-12 h-12 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer group"
          title="WhatsApp Oficial HOCO"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="absolute right-14 bg-zinc-950 text-white text-xs font-bold px-3 py-1.5 rounded-xl whitespace-nowrap shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {lang === 'es' ? 'Chat WhatsApp Mayorista' : 'Wholesale WhatsApp Chat'}
          </span>
        </button>

        {/* Scroll To Top Button */}
        <button
          id="btn-floating-scroll-top"
          onClick={scrollToTop}
          className="w-12 h-12 bg-zinc-900 hover:bg-zinc-800 text-white rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer border border-zinc-700"
          title="Subir al inicio"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>

      {/* Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToInquiry={handleAddToInquiry}
        onToggleCompare={handleToggleCompare}
        isCompared={selectedProduct ? comparedProducts.some(p => p.id === selectedProduct.id) : false}
        lang={lang}
      />

      <CompareDrawer
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        comparedProducts={comparedProducts}
        onRemove={handleRemoveCompare}
        onClear={handleClearCompare}
        onAddToInquiry={handleAddToInquiry}
        lang={lang}
      />

      <InquiryCartDrawer
        isOpen={isInquiryCartOpen}
        onClose={() => setIsInquiryCartOpen(false)}
        items={inquiryItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        lang={lang}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(p) => setSelectedProduct(p)}
        lang={lang}
      />
    </div>
  );
}
