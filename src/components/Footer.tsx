import { Youtube, Instagram, Facebook } from 'lucide-react';
import { Logo } from '@/components/Logo';

const SOCIALS = [
  { Icon: Youtube, href: '#top', label: 'YouTube' },
  { Icon: Instagram, href: 'https://www.instagram.com/ayvalikfilarmoniorkestrasi/', label: 'Instagram' },
  { Icon: Facebook, href: '#top', label: 'Facebook' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-800/70">
      <div className="max-w-site mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <Logo />
          <div className="flex items-center gap-3">
            {SOCIALS.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={label}
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-cream-dim hover:text-gold hover:border-gold transition-colors"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
        <p className="text-cream-faint text-xs mt-10 leading-relaxed">
          © 2026 Ayvalık Filarmoni Orkestrası (AYFO). Bu site bir tanıtım demosudur;
          içerik ve fiyatlar örnek amaçlıdır. Fotoğraflar: Pexels.
        </p>
      </div>
    </footer>
  );
}
