import React, { useRef, useState } from 'react';

const reservationAdminPath = '/admin/bookings/booking/';
const djangoOrigin = import.meta.env.VITE_DJANGO_ORIGIN;
const reservationAdminUrl = djangoOrigin
  ? new URL(reservationAdminPath, djangoOrigin).href
  : reservationAdminPath;

export function SiteHeader({ activePage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const bookCurrent = activePage === 'booking' ? 'page' : undefined;

  function closeMenu() {
    if (!menuOpen) return;
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  return (
    <header className="site-header">
      <div className="site-header__content">
        <a className="brand" href="#" onClick={() => setMenuOpen(false)}>ChefDate</a>
        <nav
          className="site-nav"
          aria-label="Main navigation"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') closeMenu();
          }}
        >
          <a className="site-nav__book site-nav__book--mobile" href="#booking" aria-current={bookCurrent}
            onClick={() => setMenuOpen(false)}>
            Book
          </a>
          <button
            ref={menuButton}
            className="site-nav__toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav-links"
            onClick={() => setMenuOpen((open) => !open)}
          >
            Menu
          </button>
          <ul className="site-nav__links" id="site-nav-links">
            <li className="site-nav__desktop-only"><a href="#" aria-current={activePage === 'home' ? 'page' : undefined}>Home</a></li>
            <li><a href="#/status" aria-current={activePage === 'status' ? 'page' : undefined} onClick={closeMenu}>Booking Status</a></li>
            <li><a href="#/cuisines" aria-current={activePage === 'cuisines' ? 'page' : undefined} onClick={closeMenu}>Cuisines</a></li>
            <li><a href={reservationAdminUrl} onClick={closeMenu}>Admin</a></li>
            <li className="site-nav__desktop-only"><a className="site-nav__book" href="#booking" aria-current={bookCurrent}>Book</a></li>
          </ul>
          <a
            className="site-nav__profile"
            href="#/profile"
            aria-label="Profile"
            aria-current={activePage === 'profile' ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
              <circle cx="12" cy="8" r="3.25" />
              <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
  );
}
