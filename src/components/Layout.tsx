import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_DESCRIPTION, SITE_TITLE, getPageMeta } from '../../server/routes';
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
    document.title = meta?.title ?? SITE_TITLE;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta?.description ?? SITE_DESCRIPTION);
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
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
