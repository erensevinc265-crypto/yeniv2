import { useState } from 'react';
import { Modal } from '@/components/Modal';
import { useReveal } from '@/hooks/useReveal';

interface MediaItem {
  type: 'photo' | 'video';
  src: string;
  title: string;
}

const ITEMS: MediaItem[] = [
  { type: 'photo', src: '/afis.jpeg', title: 'Sezon açılışı — Yeni Yıl Konseri afişi' },
  { type: 'photo', src: '/ffef.jpeg', title: 'Ayvalık Filarmoni Orkestrası sahnede' },
  { type: 'photo', src: '/sdf.jpeg', title: 'Orkestra provası' },
  { type: 'photo', src: '/tyd.jpeg', title: 'Sahne arkasından bir an' },
  { type: 'photo', src: '/ads.jpeg', title: 'Şef sahnede' },
  { type: 'video', src: 'https://www.youtube.com/embed/_OdKtz8mhqc', title: 'Orkestra tanıtım filmi' },
  { type: 'video', src: 'https://www.youtube.com/embed/4Oo1R_ibSJY', title: 'Sezon finalinden seçmeler' },
];

export function Media() {
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="medya" className="py-20 sm:py-28">
      <div className="max-w-site mx-auto px-5 sm:px-8">
        <div ref={ref} className={`max-w-2xl transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="text-gold text-xs tracking-[0.3em] uppercase">Medya</p>
          <h2 className="font-serif text-4xl sm:text-5xl mt-4 leading-tight">Fotoğraf ve video galerisi</h2>
          <p className="text-cream-dim mt-4 leading-relaxed">
            Sahneden kareler ve seçili kayıtlar. Büyütmek için herhangi bir öğeye dokunun.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {ITEMS.map((item, i) => (
            <button
              key={item.src}
              onClick={() => setSelected(item)}
              style={{ transitionDelay: `${(i % 4) * 70}ms` }}
              className={`group relative overflow-hidden aspect-[4/3] bg-ink-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              {item.type === 'photo' ? (
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-ink-700 to-ink-600 group-hover:from-ink-600 group-hover:to-ink-500 transition-colors">
                  <span className="w-12 h-12 rounded-full border border-gold flex items-center justify-center">
                    <span className="w-0 h-0 border-y-8 border-y-transparent border-l-[13px] border-l-gold ml-1" />
                  </span>
                  <span className="text-gold text-[11px] tracking-widest uppercase">Video</span>
                </div>
              )}
              {item.type === 'photo' && <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />}
              <span className="absolute bottom-2 left-2 right-2 text-left text-xs text-cream opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all">
                {item.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      <Modal open={selected !== null} onClose={() => setSelected(null)} labelledBy="media-title">
        {selected && (
          <div>
            <p id="media-title" className="sr-only">{selected.title}</p>
            {selected.type === 'photo' ? (
              <img src={selected.src} alt={selected.title} className="w-full" />
            ) : (
              <div className="aspect-video">
                <iframe
                  src={selected.src}
                  title={selected.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
            <p className="px-6 py-4 text-sm text-cream-dim">{selected.title}</p>
          </div>
        )}
      </Modal>
    </section>
  );
}
