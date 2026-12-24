import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useReveal } from '@/hooks/useReveal';

type Status = 'idle' | 'sending' | 'ok' | 'error';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const { ref, visible } = useReveal<HTMLDivElement>();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!supabase) {
      setStatus('error');
      return;
    }

    const data = new FormData(form);
    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert({
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      subject: String(data.get('subject') ?? ''),
      message: String(data.get('message') ?? ''),
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('ok');
    form.reset();
  }

  return (
    <section id="iletisim" className="py-20 sm:py-28">
      <div className="max-w-site mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-5 gap-12">
          <div ref={ref} className={`lg:col-span-2 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <p className="text-gold text-xs tracking-[0.3em] uppercase">İletişim</p>
            <h2 className="font-serif text-4xl sm:text-5xl mt-4 leading-tight">Bize yazın</h2>
            <p className="text-cream-dim mt-4 leading-relaxed">
              Konser, bilet ve iş birliği talepleriniz için formu doldurun; en kısa
              sürede dönüş yapıyoruz.
            </p>
            <ul className="mt-10 space-y-5 text-sm">
              <li className="flex items-start gap-4">
                <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                <span className="text-cream-dim">Cumhuriyet Cad. No: 12, Filarmoni Binası<br />Ankara</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-gold shrink-0" />
                <span className="text-cream-dim">+90 (312) 000 00 00</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-gold shrink-0" />
                <span className="text-cream-dim">info@filarmoni.org.tr</span>
              </li>
            </ul>
          </div>

          <div className={`lg:col-span-3 transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            {status === 'ok' ? (
              <div className="border border-gold/40 bg-ink-800 p-10 text-center h-full flex flex-col items-center justify-center gap-4">
                <CheckCircle2 size={44} className="text-gold" />
                <h3 className="font-serif text-2xl">Mesajınız alındı</h3>
                <p className="text-cream-dim text-sm max-w-sm leading-relaxed">
                  Teşekkür ederiz. Talebiniz ekibimize iletildi; en kısa sürede
                  e-posta yoluyla dönüş yapacağız.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 border border-gold/60 text-gold px-6 py-2.5 text-sm hover:bg-gold/10 transition-colors"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-ink-800 border border-white/10 p-7 sm:p-10 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Ad Soyad" name="name" placeholder="Adınız Soyadınız" required />
                  <Field label="E-posta" name="email" type="email" placeholder="ornek@eposta.com" required />
                </div>
                <Field label="Konu" name="subject" placeholder="Mesajınızın konusu" required />
                <div>
                  <label htmlFor="message" className="block text-xs tracking-widest uppercase text-cream-dim mb-2">Mesaj</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Mesajınız..."
                    className="w-full bg-ink-700 border border-white/10 focus:border-gold px-4 py-3 text-sm placeholder:text-cream-faint focus:outline-none transition-colors resize-y"
                  />
                </div>
                {status === 'error' && (
                  <p className="flex items-center gap-2 text-sm text-red-400">
                    <AlertCircle size={15} /> Mesaj gönderilemedi, lütfen tekrar deneyin.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 bg-gold text-ink px-8 py-3.5 text-sm font-medium tracking-wide hover:bg-gold-light transition-colors disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <><Loader2 size={16} className="animate-spin" /> Gönderiliyor...</>
                  ) : (
                    <><Send size={16} /> Mesajı Gönder</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field(props: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  const { label, name, type = 'text', placeholder, required } = props;
  return (
    <div>
      <label htmlFor={name} className="block text-xs tracking-widest uppercase text-cream-dim mb-2">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full bg-ink-700 border border-white/10 focus:border-gold px-4 py-3 text-sm placeholder:text-cream-faint focus:outline-none transition-colors"
      />
    </div>
  );
}
