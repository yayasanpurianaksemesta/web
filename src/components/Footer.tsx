import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, LogoLight, MailIcon } from './Icons';

export interface FooterProps {
  lang: 'en' | 'id' | 'ru';
  lineup?: boolean;
  landingVariant?: boolean;
}

const REPORT_EN =
  'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/666a44702e040719150ebcf1_Anual%20report%20Anak%20Kita%202023.pdf';
const REPORT_ID =
  'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/667b09c229b22edf98cf67b8_Anak%20Kita%20Laporan%20Tahunan%202023.pdf';

export const Footer: React.FC<FooterProps> = ({ lang, lineup = false, landingVariant = false }) => {
  const isId = lang === 'id';

  const sectionClass = landingVariant
    ? 'footer lnd'
    : lineup
      ? 'footer lineup'
      : 'footer';

  return (
    <footer className={sectionClass}>
      <div className="w-layout-blockcontainer container w-container">
        <div className="footer-grid">
          <div>
            <Link to={isId ? '/in/rumah' : '/'} className="w-layout-vflex footer-logo" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="w-embed">
                <LogoLight />
              </div>
              <div className="text-block">Anak Kita Foundation</div>
            </Link>
          </div>

          <div className="w-layout-hflex flex-block footer ak-footer-links">
            {isId ? (
              <>
                <Link to="/in/tentang-kami" className="footerlink">
                  Tentang kami
                </Link>
                <a href="#mentees" className="footerlink" onClick={(e) => e.preventDefault()}>
                  Peserta didik kami
                </a>
                <Link to="/in/tentang-kami#legitimacy" className="footerlink">
                  Legitimasi
                </Link>
                <a href={REPORT_ID} target="_blank" rel="noopener noreferrer" className="footerlink">
                  Laporan
                </a>
                <Link to="/in/mendonasikan" className="footerlink">
                  MENDONASIKAN
                </Link>
              </>
            ) : (
              <>
                <Link to="/about" className="footerlink">
                  About us
                </Link>
                <a href="#mentees" className="footerlink" onClick={(e) => e.preventDefault()}>
                  Our mentees
                </a>
                <Link to="/about#legitimacy" className="footerlink">
                  Legitimacy
                </Link>
                <a href={REPORT_EN} target="_blank" rel="noopener noreferrer" className="footerlink">
                  Reports
                </a>
                <Link to="/donate" className="footerlink">
                  Donate
                </Link>
              </>
            )}
          </div>

          <div className="w-layout-hflex flex-block footer soc ak-footer-soc">
            <div className="footer-lable">{isId ? 'Kontak:' : 'Contacts:'}</div>
            <a
              href="mailto:anakkita.foundation@gmail.com"
              className="footerlink w-inline-block"
              aria-label="Email Anak Kita Foundation"
            >
              <div className="socials w-embed">
                <MailIcon />
              </div>
            </a>
            <a
              href="https://www.facebook.com/anakkitafoundation"
              target="_blank"
              rel="noopener noreferrer"
              className="footerlink w-inline-block"
              aria-label="Anak Kita Foundation on Facebook"
            >
              <div className="socials w-embed">
                <FacebookIcon />
              </div>
            </a>
            <a
              href="https://www.instagram.com/anakkita.foundation/"
              target="_blank"
              rel="noopener noreferrer"
              className="footerlink w-inline-block"
              aria-label="Anak Kita Foundation on Instagram"
            >
              <div className="socials w-embed">
                <InstagramIcon />
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="w-layout-hflex greybl">
        <div className="w-layout-blockcontainer container grid w-container">
          <p className="footertxt">{isId ? 'YAYASAN ANAK KITA 2024' : '© Anak Kita Foundation 2024'}</p>
          <div className="div-block-14">
            <a href="#privacy" className="footerlink _14" onClick={(e) => e.preventDefault()}>
              {isId ? 'Kebijakan pribadi' : 'Privacy Policy'}
            </a>
            <a href="#financial-policy" className="footerlink" onClick={(e) => e.preventDefault()}>
              {isId ? 'Informasi Keuangan & Kebijakan' : 'Financial & Policy Information'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
