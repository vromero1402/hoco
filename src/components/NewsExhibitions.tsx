import React from 'react';
import { Calendar, MapPin, Award, ArrowUpRight, Sparkles, Megaphone } from 'lucide-react';
import { EXHIBITIONS } from '../data/brandData';

interface NewsExhibitionsProps {
  lang: 'es' | 'en';
}

export const NewsExhibitions: React.FC<NewsExhibitionsProps> = ({ lang }) => {
  const t = {
    es: {
      badge: 'EVENTOS & EXPOSICIONES MUNDIALES',
      title: 'Ferias Internacionales & Novedades',
      subtitle: 'Conoce al equipo corporativo de HOCO Technology en los eventos de electrónica de consumo más prestigiosos del mundo.',
      booth: 'Stand / Stand No:',
      scheduleMeeting: 'Agendar Cita en Feria',
    },
    en: {
      badge: 'GLOBAL EVENTS & TRADE SHOWS',
      title: 'International Exhibitions & News',
      subtitle: 'Meet the HOCO Technology executive team at premier consumer electronics exhibitions around the globe.',
      booth: 'Booth Number:',
      scheduleMeeting: 'Schedule Booth Meeting',
    }
  }[lang];

  return (
    <section className="py-16 bg-white border-b border-zinc-200" id="section-news">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-amber-600 bg-amber-100/80 px-3.5 py-1 rounded-full">
            <Megaphone className="w-4 h-4 text-amber-600" />
            {t.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            {t.title}
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXHIBITIONS.map((item, idx) => (
            <div 
              key={idx}
              className="bg-zinc-50 border border-zinc-200 hover:border-amber-400/80 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:shadow-lg transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider bg-amber-400 text-zinc-950 px-2.5 py-1 rounded-md">
                    {item.status}
                  </span>
                  <span className="text-xs font-semibold text-zinc-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-500" />
                    <span>{item.date}</span>
                  </span>
                </div>

                <h3 className="font-extrabold text-zinc-950 text-base leading-snug">
                  {item.title}
                </h3>

                <div className="space-y-1 text-xs text-zinc-600">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-start gap-1.5 font-bold text-amber-900 bg-amber-50/80 p-2 rounded-lg border border-amber-200/60">
                    <Award className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{t.booth} {item.booth}</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <button
                onClick={() => {
                  const msg = encodeURIComponent(`Hola HOCO Technology, me gustaría agendar una reunión de negocios durante la feria ${item.title} (${item.date}).`);
                  window.open(`https://wa.me/8613800000000?text=${msg}`, '_blank');
                }}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-zinc-950 hover:bg-amber-400 hover:text-zinc-950 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                <span>{t.scheduleMeeting}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
