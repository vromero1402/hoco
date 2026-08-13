import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Truck, 
  Globe2, 
  Building, 
  Award, 
  CheckCircle2, 
  Flame,
  ArrowRight
} from 'lucide-react';
import { BRAND_STATS, BRAND_PILLARS } from '../data/brandData';

interface BrandShowcaseProps {
  lang: 'es' | 'en';
  onExploreProducts: () => void;
}

export const BrandShowcase: React.FC<BrandShowcaseProps> = ({ lang, onExploreProducts }) => {
  const t = {
    es: {
      badge: 'HISTORIA & FILOSOFÍA DE MARCA',
      title: 'Make Something You Love',
      subtitle: 'Desde 2009 en Shenzhen, HOCO. Technology se ha consolidado como un referente global en accesorios digitales de alta calidad, fusionando diseño de vanguardia con accesibilidad económica.',
      statsTitle: 'Presencia e Infraestructura a Nivel Mundial',
      ctaExplore: 'Explorar Catálogo Completo',
      ctaB2B: 'Convertirse en Distribuidor Oficial',
      rndTitle: 'I+D y Laboratorios de Calidad',
      rndDesc: 'Más de 150 ingenieros dedicados al desarrollo de semiconductores GaN, protocolos acústicos Hi-Res y optimización de baterías.',
    },
    en: {
      badge: 'BRAND HERITAGE & PHILOSOPHY',
      title: 'Make Something You Love',
      subtitle: 'Established in 2009 in Shenzhen, HOCO. Technology has grown into a leading global digital lifestyle brand, combining cutting-edge industrial design with outstanding value.',
      statsTitle: 'Global Footprint & Infrastructure',
      ctaExplore: 'Explore Full Catalog',
      ctaB2B: 'Become an Official Agent',
      rndTitle: 'R&D & Quality Testing Labs',
      rndDesc: 'Over 150 in-house engineers dedicated to GaN semiconductor fast charging, Hi-Res acoustic tuning, and battery safety.',
    }
  }[lang];

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-amber-500" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-emerald-500" />;
      case 'Zap': return <Zap className="w-6 h-6 text-amber-500" />;
      default: return <Truck className="w-6 h-6 text-indigo-500" />;
    }
  };

  return (
    <section className="py-16 bg-white border-b border-zinc-200" id="section-brand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Hero Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-black uppercase tracking-widest text-amber-600 bg-amber-100/80 px-3 py-1 rounded-full inline-block">
              {t.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-950 tracking-tight leading-tight">
              {t.title}
            </h2>
            <p className="text-zinc-600 text-base sm:text-lg leading-relaxed">
              {t.subtitle}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                id="btn-brand-explore-products"
                onClick={onExploreProducts}
                className="flex items-center gap-2 bg-zinc-950 hover:bg-amber-400 hover:text-zinc-950 text-white px-6 py-3.5 rounded-xl font-extrabold text-sm shadow-md transition-all cursor-pointer"
              >
                <span>{t.ctaExplore}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Stats Bento Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {BRAND_STATS.map((stat, idx) => (
              <div 
                key={idx} 
                className="bg-zinc-50 border border-zinc-200 hover:border-amber-400/80 p-6 rounded-2xl transition-all shadow-xs space-y-2 group"
              >
                <div className="text-3xl sm:text-4xl font-black text-zinc-950 group-hover:text-amber-500 transition-colors">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-zinc-800">
                  {stat.label}
                </div>
                <div className="text-xs text-zinc-500 leading-normal">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Pillars of Excellence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BRAND_PILLARS.map((pillar, idx) => (
            <div 
              key={idx} 
              className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200 hover:shadow-lg transition-all space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-zinc-200 flex items-center justify-center shadow-xs">
                {getPillarIcon(pillar.icon)}
              </div>
              <h3 className="font-extrabold text-zinc-950 text-base">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
