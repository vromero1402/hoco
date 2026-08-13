import React from 'react';
import { 
  Sparkles, 
  Zap, 
  Headphones, 
  Watch, 
  Car, 
  Cable, 
  Shield 
} from 'lucide-react';
import { ProductCategory } from '../types';
import { CATEGORIES } from '../data/products';

interface CategoryNavProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  lang: 'es' | 'en';
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  selectedCategory,
  onSelectCategory,
  lang,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Headphones': return <Headphones className="w-5 h-5" />;
      case 'Watch': return <Watch className="w-5 h-5" />;
      case 'Car': return <Car className="w-5 h-5" />;
      case 'Cable': return <Cable className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <div className="bg-white border-b border-zinc-200 py-4 shadow-xs" id="category-nav-bar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-nav-btn-${cat.id}`}
                onClick={() => onSelectCategory(cat.id as ProductCategory)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-zinc-950 text-white shadow-sm ring-2 ring-amber-400'
                    : 'bg-zinc-100/80 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950'
                }`}
              >
                <span className={isSelected ? 'text-amber-400' : 'text-zinc-500'}>
                  {getIcon(cat.icon)}
                </span>
                <span>{lang === 'es' ? cat.name : cat.nameEn}</span>
                <span className={`text-[11px] px-1.5 py-0.5 rounded-full font-medium ${
                  isSelected ? 'bg-zinc-800 text-amber-300' : 'bg-zinc-200/80 text-zinc-600'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
