import { useState } from 'react';
import { Download, FileText, ChevronDown } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import type { OrchestraSection } from '@/lib/supabase';

const HALL_IMG = '/ffef.jpeg';
const POSTER_IMG = '/afis.jpeg';
const CONDUCTOR_IMG = '/portre.jpeg';
const PAST_POSTER_IMG = '/afisgecmis.jpeg';

export function Corporate({ sections, loading }: { sections: OrchestraSection[]; loading: boolean }) {
  const [active, setActive] = useState(0);
  const history = useReveal<HTMLDivElement>();
  const conductor = useReveal<HTMLDivElement>();
  const current = sections[active];

  return (
    <section id="kurumsal" className="py-20 sm:py-28 bg-ink-800/50 border-y border-white/5">
      <div className="max-w-site mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-gold text-xs tracking-[0.3em] uppercase">Kurumsal</p>
          <h2 className="font-serif text-4xl sm:text-5xl mt-4 leading-tight">
            Müziğin evrensel diliyle Ayvalık’a değer katıyoruz
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-14 items-start">
          <div ref={history.ref} className={`transition-all duration-700 ${history.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="relative overflow-hidden mb-8">
              <img src={HALL_IMG} alt="Konser salonu" className="w-full aspect-[16/9] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-800/80 to-transparent" />
            </div>
            <h3 className="font-serif text-2xl text-gold">Hakkımızda / Misyon</h3>
            <div className="text-cream-dim leading-relaxed mt-4 space-y-4">
              <p>
                Müziğin Evrensel Diliyle Ayvalık’a Değer Katıyoruz… Ayvalık’ın zengin
                tarihinden ve eşsiz kültürel mirasından ilham alarak; başta klasik müzik
                olmak üzere nitelikli sanatsal üretimi geniş kitlelerle buluşturmayı,
                kültür-sanat yaşamını zenginleştirmeyi ve geleceğin sanatçılarına yeni
                ufuklar açmayı amaçlıyoruz.
              </p>
              <p>
                Yalnızca konserler veren bir sanat topluluğu değil; eğitim programları,
                sanatsal iş birlikleri ve topluma açık etkinliklerle müziği yaşamın
                ayrılmaz bir parçası haline getiren bir kültür hareketiyiz.
              </p>
            </div>
          </div>

          <div ref={conductor.ref} className={`transition-all duration-700 delay-100 ${conductor.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <h3 className="font-serif text-2xl text-gold">Orkestra Şefi</h3>
            <div className="mt-4 space-y-5">
              <img
                src={CONDUCTOR_IMG}
                alt="Orkestra şefi Çağrı Çalışır"
                className="w-full aspect-[4/3] object-cover object-top"
              />
              <div className="text-cream-dim leading-relaxed space-y-4">
                <h4 className="font-serif text-3xl text-cream">Çağrı Çalışır</h4>
                <p>
                  Müzik hayatına 2001 yılında Malatya Güzel Sanatlar Lisesi’nde başlayan
                  Çağrı Çalışır, 2009 yılında Selçuk Üniversitesi Müzik Öğretmenliği
                  bölümünden mezun oldu.
                </p>
                <p>
                  Keman alanındaki çalışmalarını Alexander Markov, Cihat Aşkın, Sevil
                  Ulucan, Toğrul Ganiyev ve Erkin Onay gibi sanatçılarla katıldığı
                  masterclass eğitimleriyle sürdürdü. Zeytin Çekirdekleri projesi
                  kapsamında öğrencilerle çalışmanın yanı sıra, yurt içi ve yurt dışında
                  çeşitli konserlerde orkestralar yönetti.
                </p>
                <p>
                  2024 yılından beri İzmir Devlet Opera ve Balesi orkestra şefi Tulio
                  Gagliardo ile şeflik çalışmalarına devam eden Çalışır; Elhamra
                  sahnesinde, çeşitli gençlik ve çocuk orkestralarıyla konserler verdi.
                  Uludağ Üniversitesi Müzik Öğretmenliği bölümünde tezli yüksek lisans
                  eğitimini tamamladı ve ulusal ve uluslararası dergilerde üç makalesi
                  yayımlandı.
                </p>
                <p>
                  Halen Ayvalık Sebahat-Cihan Şişman Güzel Sanatlar Lisesi’nde keman
                  öğretmeni ve orkestra şefi olarak görev yapan Çağrı Çalışır, Ayvalık
                  Filarmoni Orkestrası’nın sanat yönetimini ve şefliğini sürdürmektedir.
                </p>
              </div>
            </div>
          </div>
        </div>

        <PastConcertPosters />
        <Roster sections={sections} loading={loading} active={active} onActive={setActive} current={current} />
        <SeasonBooklet />
      </div>
    </section>
  );
}

function PastConcertPosters() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`mt-20 border-t border-white/10 pt-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <p className="text-gold text-xs tracking-[0.3em] uppercase">Arşiv</p>
      <h3 className="font-serif text-3xl sm:text-4xl mt-4">Geçmiş Konser Afişleri</h3>
      <p className="text-cream-dim mt-3 max-w-xl leading-relaxed">
        Ayvalık Filarmoni Orkestrası’nın geçmiş konserlerinden bir seçki.
      </p>
      <div className="mt-8 max-w-md border border-white/10 bg-ink-700/60 p-3">
        <img
          src={PAST_POSTER_IMG}
          alt="Ayvalık Filarmoni Orkestrası geçmiş konser afişi"
          className="w-full"
        />
      </div>
    </div>
  );
}

function Roster(props: {
  sections: OrchestraSection[];
  loading: boolean;
  active: number;
  onActive: (i: number) => void;
  current: OrchestraSection | undefined;
}) {
  const { sections, loading, active, onActive, current } = props;
  return (
    <div className="mt-20">
      <h3 className="font-serif text-3xl">Orkestra Kadrosu</h3>
      {loading ? (
        <div className="h-48 bg-ink-700 animate-pulse mt-8" />
      ) : (
        <>
          <div className="flex flex-wrap gap-2 mt-8 border-b border-white/10 pb-px">
            {sections.map((s, i) => (
              <button
                key={s.id}
                onClick={() => onActive(i)}
                className={`px-5 py-3 text-sm tracking-wide transition-colors border-b-2 -mb-px ${
                  i === active
                    ? 'border-gold text-gold'
                    : 'border-transparent text-cream-dim hover:text-cream'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {current?.members.map((m) => {
              const [name, role] = m.split(' — ');
              return (
                <div key={m} className="bg-ink-700/70 border border-white/5 p-5 hover:border-gold/30 transition-colors">
                  <p className="font-medium">{name}</p>
                  <p className="text-cream-dim text-sm mt-1">{role ?? ''}</p>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function SeasonBooklet() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`mt-20 border border-gold/25 bg-gradient-to-br from-ink-700 to-ink-800 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className="shrink-0 w-20 h-28 bg-ink border border-gold/40 flex flex-col items-center justify-center gap-1 shadow-lg">
        <FileText size={26} className="text-gold" />
        <span className="text-[10px] tracking-widest text-cream-dim mt-1">2026–27</span>
      </div>
      <div className="flex-1">
        <h3 className="font-serif text-2xl">2026–2027 Sezon Kitapçığı</h3>
        <p className="text-cream-dim mt-2 leading-relaxed max-w-xl">
          Sezonun tüm konserlerinin ve eser programının yer aldığı
          kitapçığı görüntüleyin ya da cihazınıza indirin.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <a
          href={POSTER_IMG}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-gold/60 text-gold px-6 py-3 text-sm tracking-wide hover:bg-gold/10 transition-colors"
        >
          <ChevronDown size={16} /> Önizle
        </a>
        <a
          href={POSTER_IMG}
          download="2026-2027-yeni-yil-konseri-afisi.jpeg"
          className="inline-flex items-center justify-center gap-2 bg-gold text-ink px-6 py-3 text-sm tracking-wide font-medium hover:bg-gold-light transition-colors"
        >
          <Download size={16} /> İndir
        </a>
      </div>
    </div>
  );
}
