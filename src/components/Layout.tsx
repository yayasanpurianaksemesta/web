import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageMeta } from '../../server/routes';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export interface LayoutProps {
  lang: 'en' | 'id' | 'ru';
  hideNavbar?: boolean;
  footerLineup?: boolean;
  footerLanding?: boolean;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  lang,
  hideNavbar = false,
  footerLineup = false,
  footerLanding = false,
  children,
}) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = getPageMeta(pathname);
    document.documentElement.lang = meta?.lang ?? lang;
    if (meta?.title) {
      document.title = meta.title;
    }
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl && meta?.description) {
      descEl.setAttribute('content', meta.description);
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, lang]);

  return (
    <div className="ak-app-shell">
      {!hideNavbar && lang !== 'ru' && <Navbar lang={lang} />}
      <main id="main-content">{children}</main>
      <Footer lang={lang} lineup={footerLineup} landingVariant={footerLanding} />
    </div>
  );
};
