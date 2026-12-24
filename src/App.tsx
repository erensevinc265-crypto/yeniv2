import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ConcertSeason } from '@/components/ConcertSeason';
import { Corporate } from '@/components/Corporate';
import { Media } from '@/components/Media';
import { Announcements } from '@/components/Announcements';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { supabase, type Concert, type OrchestraSection, type Announcement } from '@/lib/supabase';

export default function App() {
  const [concerts, setConcerts] = useState<Concert[]>([]);
  const [sections, setSections] = useState<OrchestraSection[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLight, setIsLight] = useState(() => window.localStorage.getItem('filarmoni-theme') === 'light');

  useEffect(() => {
    window.localStorage.setItem('filarmoni-theme', isLight ? 'light' : 'dark');
  }, [isLight]);

  useEffect(() => {
    async function load() {
      if (!supabase) {
        setLoading(false);
        return;
      }

      try {
        const [c, s, a] = await Promise.all([
          supabase.from('concerts').select('*').order('sort_order'),
          supabase.from('orchestra_sections').select('*').order('sort_order'),
          supabase.from('announcements').select('*').order('date', { ascending: false }),
        ]);
        if (c.data) setConcerts(c.data);
        if (s.data) setSections(s.data);
        if (a.data) setAnnouncements(a.data);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className={`min-h-screen bg-ink text-cream transition-colors duration-300 ${isLight ? 'theme-light' : 'theme-dark'}`}>
      <Header isLight={isLight} onToggle={() => setIsLight((value) => !value)} />
      <main>
        <Hero />
        <ConcertSeason concerts={concerts} loading={loading} />
        <Corporate sections={sections} loading={loading} />
        <Media />
        <Announcements items={announcements} loading={loading} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
