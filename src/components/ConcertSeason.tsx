import { useMemo, useState } from 'react';
import { Calendar, Clock, MapPin, Ticket, ChevronRight, Music2, Users } from 'lucide-react';
import { Modal } from '@/components/Modal';
import { useReveal } from '@/hooks/useReveal';
import {
  type Concert,
  formatDateLong,
  formatDateShort,
  monthKey,
  monthLabel,
} from '@/lib/supabase';

interface Props {
  concerts: Concert[];
  loading: boolean;
}

export function ConcertSeason({ concerts, loading }: Props) {
  const [month, setMonth] = useState('all');
  const [hall, setHall] = useState('all');
  const [selected, setSelected] = useState<Concert | null>(null);

  const months = useMemo(
    () => Array.from(new Set(concerts.map((c) => monthKey(c.date)))).sort(),
    [concerts],
  );
  const halls = useMemo(
    () => Array.from(new Set(concerts.map((c) => c.hall))),
    [concerts],
  );

  const filtered = concerts.filter(
    (c) => (month === 'all' || monthKey(c.date) === month) && (hall === 'all' || c.hall === hall),
  );

  return (
    <section id="sezon" className="py-20 sm:py-28">
      <div className="max-w-site mx-auto px-5 sm:px-8">
        <Header />
        <Filters months={months} halls={halls} month={month} hall={hall} onMonth={setMonth} onHall={setHall} />

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-96 bg-ink-700 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="mt-12 text-cream-dim">Bu filtreyle eşleşen konser bulunamadı.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
            {filtered.map((c, i) => (
              <ConcertCard key={c.id} concert={c} index={i} onOpen={() => setSelected(c)} />
            ))}
          </div>
        )}
      </div>

      <ConcertDetail concert={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function Header() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`max-w-2xl transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
      <p className="text-gold text-xs tracking-[0.3em] uppercase">Konser Sezonu</p>
      <h2 className="font-serif text-4xl sm:text-5xl mt-4 leading-tight">
        Sezonun tüm konserleri
      </h2>
      <p className="text-cream-dim mt-4 leading-relaxed">
        Ayvalık Filarmoni Orkestrası’nın konserlerini aya ve salona göre filtreleyerek
        dilediğiniz akşamı seçin.
      </p>
    </div>
  );
}

function Filters(props: {
  months: string[];
  halls: string[];
  month: string;
  hall: string;
  onMonth: (v: string) => void;
  onHall: (v: string) => void;
}) {
  const { months, halls, month, hall, onMonth, onHall } = props;
  const selectCls =
    'bg-ink-700 border border-white/10 text-cream text-sm px-4 py-2.5 rounded-sm focus:outline-none focus:border-gold transition-colors cursor-pointer';
  return (
    <div className="flex flex-wrap gap-3 mt-10">
      <label className="flex items-center gap-2 text-cream-dim text-sm">
        <Calendar size={15} className="text-gold" />
        <select value={month} onChange={(e) => onMonth(e.target.value)} className={selectCls} aria-label="Aya göre filtrele">
          <option value="all">Tüm Aylar</option>
          {months.map((m) => (
            <option key={m} value={m}>{monthLabel(m)}</option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-2 text-cream-dim text-sm">
        <MapPin size={15} className="text-gold" />
        <select value={hall} onChange={(e) => onHall(e.target.value)} className={selectCls} aria-label="Salona göre filtrele">
          <option value="all">Tüm Salonlar</option>
          {halls.map((h) => (
            <option key={h} value={h}>{h}</option>
          ))}
        </select>
      </label>
    </div>
  );
}

function ConcertCard({ concert, index, onOpen }: { concert: Concert; index: number; onOpen: () => void }) {
  const { ref, visible } = useReveal<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      onClick={onOpen}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
      className={`group text-left bg-ink-800 border border-white/10 hover:border-gold/50 transition-all duration-500 hover:-translate-y-1 focus:outline-none focus-visible:border-gold ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={concert.image_url}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 bg-ink/85 border border-gold/40 text-gold text-[11px] tracking-widest uppercase px-3 py-1.5">
          {formatDateShort(concert.date)} · {concert.time}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-serif text-2xl leading-snug group-hover:text-gold transition-colors">
          {concert.title}
        </h3>
        <p className="text-cream-dim text-sm mt-3 flex items-center gap-2">
          <MapPin size={14} className="text-gold shrink-0" /> {concert.hall}
        </p>
        <p className="text-cream-dim text-sm mt-1.5 flex items-center gap-2">
          <Users size={14} className="text-gold shrink-0" />
          {concert.conductor === '—' ? 'Orkestra yönetimi' : concert.conductor}
        </p>
        {concert.description.startsWith('Örnek Program') && (
          <span className="inline-block text-cream-faint text-[10px] tracking-[0.16em] uppercase mt-4">
            Örnek Program
          </span>
        )}
        <span className="inline-flex items-center gap-1.5 text-gold text-sm mt-5 font-medium">
          Programı İncele <ChevronRight size={15} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </button>
  );
}

function ConcertDetail({ concert, onClose }: { concert: Concert | null; onClose: () => void }) {
  return (
    <Modal open={concert !== null} onClose={onClose} labelledBy="concert-modal-title">
      {concert && (
        <div>
          <div className="relative aspect-[16/7]">
            <img src={concert.image_url} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-800 to-transparent" />
          </div>
          <div className="px-6 sm:px-10 pb-10 -mt-10 relative">
            <h3 id="concert-modal-title" className="font-serif text-3xl sm:text-4xl leading-tight">
              {concert.title}
            </h3>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-cream-dim">
              <span className="flex items-center gap-2"><Calendar size={15} className="text-gold" />{formatDateLong(concert.date)}</span>
              <span className="flex items-center gap-2"><Clock size={15} className="text-gold" />{concert.time}</span>
              <span className="flex items-center gap-2"><MapPin size={15} className="text-gold" />{concert.hall}</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <div className="bg-ink-700 border border-white/5 p-4">
                <p className="text-gold text-xs tracking-widest uppercase">Şefler</p>
                <p className="mt-1.5">{concert.conductor === '—' ? 'Orkestra yönetimi' : concert.conductor}</p>
              </div>
              <div className="bg-ink-700 border border-white/5 p-4">
                <p className="text-gold text-xs tracking-widest uppercase">Solist</p>
                <p className="mt-1.5">{concert.soloist ?? '—'}</p>
              </div>
            </div>
            <div className="mt-6">
              <p className="flex items-center gap-2 text-gold text-xs tracking-widest uppercase">
                <Music2 size={14} /> Program
              </p>
              <ul className="mt-3 space-y-2">
                {concert.program.map((work, i) => (
                  <li key={i} className="flex gap-3 text-cream leading-relaxed">
                    <span className="text-gold font-serif italic shrink-0">{i + 1}.</span>
                    {work}
                  </li>
                ))}
              </ul>
            </div>
            {concert.description && (
              <p className="text-cream-dim text-sm leading-relaxed mt-6">{concert.description}</p>
            )}
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="flex items-center gap-2 text-gold text-xs tracking-widest uppercase mb-4">
                <Ticket size={14} /> Bilet Fiyatları
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-ink-700 border border-white/5 p-4 text-center">
                  <p className="text-cream-dim text-xs uppercase tracking-wider">1.–3. Kategori</p>
                  <p className="font-serif text-3xl text-gold mt-1">{concert.price_normal} ₺</p>
                </div>
                <div className="bg-ink-700 border border-white/5 p-4 text-center">
                  <p className="text-cream-dim text-xs uppercase tracking-wider">Öğrenci</p>
                  <p className="font-serif text-3xl text-gold mt-1">{concert.price_student} ₺</p>
                </div>
              </div>
              <p className="text-cream-faint text-xs mt-4">* Bu bir demo sitesidir; fiyatlar temsilidir ve satış yapılmamaktadır.</p>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
