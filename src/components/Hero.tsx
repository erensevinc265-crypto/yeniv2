import { Calendar, Clock, MapPin, ChevronRight, Ticket } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { formatDateLong } from '@/lib/supabase';

const HERO_IMG = '/WhatsApp_Image_2026-12-24_at_21.11.56 copy.jpeg';

export function Hero() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="top" className="relative min-h-[92vh] flex items-end overflow-hidden">
      <img
        src={HERO_IMG}
        alt="Orkestra sahnesi"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />

      <div className="absolute right-6 xl:right-16 bottom-20 hidden lg:block w-56 xl:w-64 rotate-2 shadow-2xl shadow-black/50 transition-transform duration-700 hover:rotate-0 hover:scale-[1.02]">
        <img src="/afis.jpeg" alt="Ayvalık Filarmoni Orkestrası Yeni Yıl Konseri afişi" className="w-full border border-white/20" />
      </div>

      <div
        ref={ref}
        className={`relative max-w-site mx-auto px-5 sm:px-8 pb-20 sm:pb-28 w-full text-white transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <p className="text-gold text-xs sm:text-sm tracking-[0.3em] uppercase">
          2026–2027 Konser Sezonu
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.1] mt-5 max-w-3xl">
          Ayvalık Filarmoni Orkestrası
          <span className="block text-gold-light text-3xl sm:text-5xl lg:text-6xl mt-3">Yeni Yıl Konseri Hoşgeldin 2027</span>
        </h1>
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm sm:text-base text-cream-dim">
          <span className="flex items-center gap-2"><Calendar size={16} className="text-gold" />{formatDateLong('2026-07-01')}</span>
          <span className="flex items-center gap-2"><Clock size={16} className="text-gold" />20.00</span>
          <span className="flex items-center gap-2"><MapPin size={16} className="text-gold" />Kırlangıç AVM Rauf Denktaş Kültür Merkezi</span>
        </div>
        <p className="text-cream-dim mt-5 max-w-xl leading-relaxed">
          Klasik müziğin seçkin eserleri ve hafızalarda yer eden ezgiler, Ayvalık Filarmoni Orkestrası yorumuyla seslendiriliyor.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-9">
          <a
            href="#sezon"
            className="inline-flex items-center justify-center gap-2 bg-gold text-ink px-8 py-4 text-sm font-medium tracking-wide hover:bg-gold-light transition-colors group"
          >
            Programı İncele
            <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#sezon"
            className="inline-flex items-center justify-center gap-2 border border-cream/40 text-cream px-8 py-4 text-sm tracking-wide hover:border-gold hover:text-gold transition-colors"
          >
            <Ticket size={16} /> Bilet Bilgisi
          </a>
        </div>
      </div>
    </section>
  );
}
