import React from 'react';

const reservationAdminPath = '/admin/bookings/booking/';
const djangoOrigin = import.meta.env.VITE_DJANGO_ORIGIN;
const reservationAdminUrl = djangoOrigin
  ? new URL(reservationAdminPath, djangoOrigin).href
  : reservationAdminPath;

export function SiteHeader({ activePage }) {
  return (
    <header className="site-header">
      <div className="site-header__content">
        <a className="brand" href="#">ChefDate</a>
        <nav className="site-nav" aria-label="Main navigation">
          <ul>
            <li><a href="#" aria-current={activePage === 'home' ? 'page' : undefined}>Home</a></li>
            <li><a href="#/status" aria-current={activePage === 'status' ? 'page' : undefined}>Booking Status</a></li>
            <li><a href="#/cuisines" aria-current={activePage === 'cuisines' ? 'page' : undefined}>Cuisines</a></li>
            <li><a href="#booking" aria-current={activePage === 'booking' ? 'page' : undefined}>Book</a></li>
            <li><a href={reservationAdminUrl}>Admin</a></li>
            <li><a href="#/profile" aria-current={activePage === 'profile' ? 'page' : undefined}>Profile</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
