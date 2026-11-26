import React from 'react';

export function SiteHeader({ activePage }) {
  return (
    <header className="site-header">
      <div className="site-header__content">
        <a className="brand" href="#">ChefDate</a>
        <nav className="site-nav" aria-label="Main navigation">
          <ul>
            <li><a href="#" aria-current={activePage === 'home' ? 'page' : undefined}>Home</a></li>
            <li><a href="#/cuisines" aria-current={activePage === 'cuisines' ? 'page' : undefined}>Cuisines</a></li>
            <li><a href="#booking" aria-current={activePage === 'booking' ? 'page' : undefined}>Book</a></li>
            <li>Profile <small>Unavailable</small></li>
            <li>Booking Status <small>Unavailable</small></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
