import React, { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getPageMeta, normalizePathname } from '../../server/routes';
import { FOUNDATION_EMAIL } from '../links';
import { DonateRibbonDesktop, DonateRibbonMobile, LogoDark } from './Icons';

export interface NavbarProps {
  lang: 'en' | 'id';
}

const REPORT_EN =
  'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/666a44702e040719150ebcf1_Anual%20report%20Anak%20Kita%202023.pdf';
const REPORT_ID =
  'https://cdn.prod.website-files.com/65d366f7d479c791b52ba896/667b09c229b22edf98cf67b8_Anak%20Kita%20Laporan%20Tahunan%202023.pdf';

const NAV_COPY = {
  en: {
    homePath: '/',
    homeLabel: 'Home',
    aboutPath: '/about',
    aboutLabel: 'About Us',
    actionLabel: 'Action Plan',
    actions: [
      { to: '/actions/big-umbrella-program', label: 'Big umbrella' },
      { to: '/actions/operation-rescue', label: 'Operation rescue' },
      { to: '/actions/evergreen-home', label: 'Evergreen home' },
      { to: '/actions/support-a-mother', label: 'Support a mother' },
    ],
    reportsHref: REPORT_EN,
    reportsLabel: 'Reports',
    joinLabel: 'Join us',
    donatePath: '/donate',
    donateLabel: 'Donate',
    connectHeading: 'Connect with us',
    copyright: '© Anak Kita Foundation',
  },
  id: {
    homePath: '/in/rumah',
    homeLabel: 'Rumah',
    aboutPath: '/in/tentang-kami',
    aboutLabel: 'Tentang Kami',
    actionLabel: 'Rencana aksi',
    actions: [
      { to: '/in/actions/program-payung-besar', label: 'Payung Besar' },
      { to: '/in/actions/aksi-penyelamatan', label: 'Aksi penyelamatan' },
      { to: '/in/actions/rumah-evergreen', label: 'Rumah “Evergreen”' },
      { to: '/in/actions/dukungan-kepada-ibu', label: 'Dukungan kepada Ibu' },
    ],
    reportsHref: REPORT_ID,
    reportsLabel: 'Laporan',
    joinLabel: 'Bergabung',
    donatePath: '/in/mendonasikan',
    donateLabel: 'MENDONASIKAN',
    connectHeading: 'Connect with us',
    copyright: '© Anak Kita Foundation',
  },
} as const;

export const Navbar: React.FC<NavbarProps> = ({ lang }) => {
  const location = useLocation();
  const pathname = normalizePathname(location.pathname);
  const copy = NAV_COPY[lang];
  const alternate = getPageMeta(pathname)?.alternatePath ?? (lang === 'en' ? '/in/rumah' : '/');
  const submenuId = useId().replace(/:/g, '');
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const hoverPreviewRef = useRef(false);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Conditionally load Popover polyfill only when native Popover API is unavailable
  useEffect(() => {
    if (typeof window !== 'undefined' && !Object.hasOwn(HTMLElement.prototype, 'popover')) {
      void import('@oddbird/popover-polyfill');
    }
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    const pop = popoverRef.current;
    if (pop && pop.matches(':popover-open')) {
      try {
        pop.hidePopover();
      } catch {
        // Ignore if already hidden
      }
    }
  }, [pathname]);

  // Lock body scroll & handle Escape on mobile menu
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  // Position desktop popover below trigger & sync aria-expanded on native toggle
  useEffect(() => {
    const pop = popoverRef.current;
    const trigger = triggerRef.current;
    if (!pop || !trigger) return;

    const positionPopover = () => {
      const rect = trigger.getBoundingClientRect();
      const popRect = pop.getBoundingClientRect();
      const top = rect.bottom + 8;
      let left = rect.left + rect.width / 2 - popRect.width / 2;
      const maxLeft = Math.max(8, window.innerWidth - popRect.width - 8);
      left = Math.min(Math.max(8, left), maxLeft);
      pop.style.top = `${top}px`;
      pop.style.left = `${left}px`;
    };

    const onToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent;
      const isOpen = toggleEvent.newState === 'open';
      setDropdownOpen(isOpen);
      if (isOpen) {
        requestAnimationFrame(positionPopover);
      } else {
        hoverPreviewRef.current = false;
      }
    };

    pop.addEventListener('toggle', onToggle);
    return () => {
      pop.removeEventListener('toggle', onToggle);
    };
  }, []);

  const isActionRoute = copy.actions.some((a) => a.to === pathname);

  const handleDesktopPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    const pop = popoverRef.current;
    if (pop && !pop.matches(':popover-open')) {
      hoverPreviewRef.current = true;
      try {
        pop.showPopover();
      } catch {
        // Fallback ignore
      }
    }
  };

  const handleDesktopPointerLeave = () => {
    const pop = popoverRef.current;
    if (pop && hoverPreviewRef.current && pop.matches(':popover-open')) {
      hoverPreviewRef.current = false;
      try {
        pop.hidePopover();
      } catch {
        // Fallback ignore
      }
    }
  };

  const handleTriggerClick = (e: React.MouseEvent) => {
    if (hoverPreviewRef.current) {
      // Pin open instead of closing on first click while hover-previewing
      hoverPreviewRef.current = false;
      e.preventDefault();
    }
  };

  const handleWrapperFocusOut = (e: React.FocusEvent) => {
    const wrapper = wrapperRef.current;
    const pop = popoverRef.current;
    if (
      wrapper &&
      pop &&
      e.relatedTarget instanceof Node &&
      !wrapper.contains(e.relatedTarget) &&
      !pop.contains(e.relatedTarget) &&
      pop.matches(':popover-open')
    ) {
      try {
        pop.hidePopover();
      } catch {
        // Fallback ignore
      }
    }
  };

  const isCurrent = (target: string) => pathname === target;

  return (
    <header className="menu">
      <div className="navbar w-nav">
        <div className="container w-container">
          <div className="_50-50">
            <div className="flex gap40">
              <Link
                to={copy.homePath}
                aria-current={isCurrent(copy.homePath) ? 'page' : undefined}
                className={`brand w-nav-brand${isCurrent(copy.homePath) ? ' w--current' : ''}`}
              >
                <div className="w-embed">
                  <LogoDark />
                </div>
              </Link>

              <div className="w-layout-hflex lng" aria-label="Language switcher">
                {lang === 'en' ? (
                  <>
                    <span className="lnglink active" aria-current="true">
                      En
                    </span>
                    <span aria-hidden="true">/</span>
                    <Link to={alternate} className="lnglink w-inline-block" hrefLang="id">
                      <div>In</div>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to={alternate} className="lnglink w-inline-block" hrefLang="en">
                      <div>En</div>
                    </Link>
                    <span aria-hidden="true">/</span>
                    <span className="lnglink active" aria-current="true">
                      In
                    </span>
                  </>
                )}
              </div>
            </div>

            <nav
              aria-label="Primary"
              className={`nav-menu w-nav-menu ak-nav-menu${mobileOpen ? ' ak-nav-open' : ''}`}
            >
              {/* Mobile top language bar */}
              <div className="w-layout-blockcontainer container w-container">
                <div className="mobmenu_line">
                  <div className="w-layout-hflex lng mob">
                    {lang === 'en' ? (
                      <>
                        <span className="mob-ln-link active">En</span>
                        <span aria-hidden="true">/</span>
                        <Link to={alternate} hrefLang="id" className="w-inline-block" onClick={() => setMobileOpen(false)}>
                          <div className="mob-ln-link">In</div>
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link to={alternate} hrefLang="en" className="mob-ln-link w-inline-block" onClick={() => setMobileOpen(false)}>
                          <div>En</div>
                        </Link>
                        <span aria-hidden="true">/</span>
                        <span className="mob-ln-link active">In</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="g-line" />
              </div>

              {/* Navigation links */}
              <div className="menu-grid">
                <Link
                  to={copy.homePath}
                  aria-current={isCurrent(copy.homePath) ? 'page' : undefined}
                  className={`menulink w-inline-block${isCurrent(copy.homePath) ? ' w--current' : ''}`}
                >
                  <div>{copy.homeLabel}</div>
                  <div className="line_menu" />
                </Link>

                <Link
                  to={copy.aboutPath}
                  aria-current={isCurrent(copy.aboutPath) ? 'page' : undefined}
                  className={`menulink w-inline-block${isCurrent(copy.aboutPath) ? ' w--current' : ''}`}
                >
                  <div>{copy.aboutLabel}</div>
                  <div className="line_menu" />
                </Link>

                <div
                  ref={wrapperRef}
                  className={`menulink_2lvl${isActionRoute || dropdownOpen ? ' ak-is-active' : ''}`}
                  onPointerEnter={handleDesktopPointerEnter}
                  onPointerLeave={handleDesktopPointerLeave}
                  onBlur={handleWrapperFocusOut}
                >
                  <button
                    ref={triggerRef}
                    type="button"
                    className="ak-dropdown-trigger"
                    aria-expanded={dropdownOpen}
                    aria-controls={submenuId}
                    {...({ popovertarget: submenuId } as Record<string, string>)}
                    onClick={handleTriggerClick}
                  >
                    <span>{copy.actionLabel}</span>
                  </button>
                  <div className="line_menu" />

                  {/* Desktop floating popover submenu */}
                  <div
                    ref={popoverRef}
                    id={submenuId}
                    className="ak-dropdown-popover"
                    {...({ popover: 'auto' } as Record<string, string>)}
                  >
                    <ul className="ak-dropdown-list">
                      {copy.actions.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            aria-current={isCurrent(item.to) ? 'page' : undefined}
                            className={isCurrent(item.to) ? 'w--current' : undefined}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mobile inline submenu matching original Webflow drawer */}
                  <div className="_2lv-warper ak-mobile-sub">
                    {copy.actions.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        aria-current={isCurrent(item.to) ? 'page' : undefined}
                        className={`_2ll w-inline-block${isCurrent(item.to) ? ' w--current' : ''}`}
                      >
                        <div className="text-block-3">{item.label}</div>
                      </Link>
                    ))}
                  </div>
                </div>

                <a
                  href={copy.reportsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menulink onlymob w-inline-block"
                >
                  <div>{copy.reportsLabel}</div>
                  <div className="line_menu" />
                </a>

                <Link
                  to={`${copy.homePath}#join`}
                  className="menulink onlymob w-inline-block"
                  onClick={() => setMobileOpen(false)}
                >
                  <div>{copy.joinLabel}</div>
                  <div className="line_menu" />
                </Link>

                <Link
                  to={copy.donatePath}
                  aria-current={isCurrent(copy.donatePath) ? 'page' : undefined}
                  className={`menulink donate w-inline-block${isCurrent(copy.donatePath) ? ' w--current' : ''}`}
                >
                  <div className="html-embed w-embed">
                    <DonateRibbonDesktop />
                  </div>
                  <div className="text-block-6">{copy.donateLabel}</div>
                  <div className="html-embed-2 w-embed">
                    <DonateRibbonMobile />
                  </div>
                  <div className="line_menu" />
                </Link>
              </div>

              {/* Mobile drawer footer */}
              <div className="flex vert mob">
                <h4 className="heading">{copy.connectHeading}</h4>
                <a href={`mailto:${FOUNDATION_EMAIL}`} className="menulink-mob w-inline-block">
                  <div>{FOUNDATION_EMAIL}</div>
                </a>
                <a
                  href="https://www.facebook.com/anakkitafoundation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menulink-mob w-inline-block"
                >
                  <div>Facebook</div>
                </a>
                <a
                  href="https://www.instagram.com/anakkita.foundation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menulink-mob w-inline-block"
                >
                  <div>Instagram</div>
                </a>
              </div>
              <div className="cpr mob">{copy.copyright}</div>
            </nav>

            <button
              type="button"
              className={`menu-button w-nav-button ak-menu-toggle${mobileOpen ? ' w--open' : ''}`}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            />
          </div>
        </div>
      </div>
    </header>
  );
};
