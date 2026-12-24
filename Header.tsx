import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { Logo } from '@/components/Logo';

const NAV = [
  { label: 'Konser Sezonu', href: '#sezon' },
  { label: 'Kurumsal', href: '#kurumsal' },
  { label: 'Medya', href: '#medya' },
  { label: 'Duyurular', href: '#duyurular' },
  { label: 'İletişim', href: '#iletisim' },
];

interface HeaderProps {
  isLight: boolean;
  onToggle: () => void;
}

export function Header({ isLight, onToggle }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? 'bg-ink/95 backdrop-blur border-b border-white/10 shadow-lg'
          : 'bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      <div className="max-w-site mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a href="#top" className="group transition-opacity hover:opacity-80">
          <Logo tone={scrolled || open ? 'theme' : 'light'} />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm tracking-wide text-cream-dim hover:text-gold transition-colors relative after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggle}
            className="p-2.5 text-cream-dim hover:text-gold transition-colors"
            aria-label={isLight ? 'Koyu temaya geç' : 'Açık temaya geç'}
            title={isLight ? 'Koyu tema' : 'Açık tema'}
          >
            {isLight ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            className="md:hidden p-2 text-cream"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-white/10 bg-ink/98 backdrop-blur">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-4 text-cream-dim border-b border-white/5 hover:text-gold hover:bg-white/5 transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
