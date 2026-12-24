import { Megaphone, ArrowUpRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { formatDateShort, type Announcement } from '@/lib/supabase';

export function Announcements({ items, loading }: { items: Announcement[]; loading: boolean }) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="duyurular" className="py-20 sm:py-28 bg-ink-800/50 border-y border-white/5">
      <div className="max-w-site mx-auto px-5 sm:px-8">
        <div ref={ref} className={`max-w-2xl transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="text-gold text-xs tracking-[0.3em] uppercase">Duyurular</p>
          <h2 className="font-serif text-4xl sm:text-5xl mt-4 leading-tight">Güncel haberler</h2>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-3 mt-12">
            {[0, 1, 2].map((i) => <div key={i} className="h-56 bg-ink-700 animate-pulse" />)}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3 mt-12">
            {items.map((a, i) => (
              <article
                key={a.id}
                style={{ transitionDelay: `${i * 90}ms` }}
                className={`group bg-ink-700/60 border border-white/5 hover:border-gold/40 p-7 transition-all duration-500 hover:-translate-y-1 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-gold text-[11px] tracking-widest uppercase border border-gold/40 px-2.5 py-1">
                    <Megaphone size={11} /> {a.tag}
                  </span>
                  <time className="text-cream-faint text-xs">{formatDateShort(a.date)}</time>
                </div>
                <h3 className="font-serif text-xl mt-5 leading-snug group-hover:text-gold transition-colors">
                  {a.title}
                </h3>
                <p className="text-cream-dim text-sm leading-relaxed mt-3">{a.body}</p>
                <span className="inline-flex items-center gap-1 text-gold text-sm mt-5">
                  Devamı <ArrowUpRight size={14} />
                </span>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
