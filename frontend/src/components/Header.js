import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo">
          <div className="header-logo-icon">⚽</div>
          <span className="header-logo-text">
            TRANSFER<span>MARKET</span>
          </span>
        </Link>
        <nav className="header-nav">
          <Link
            to="/"
            className={`btn-nav ${location.pathname === '/' ? 'active' : ''}`}
          >
            Jogadores
          </Link>
          <Link
            to="/novo"
            className={`btn-nav ${location.pathname === '/novo' ? 'active' : ''}`}
          >
            + Novo Jogador
          </Link>
          <Link
            to="/sobre"
            className={`btn-nav ${location.pathname === '/sobre' ? 'active' : ''}`}
          >
            Sobre
          </Link>
        </nav>
      </div>
    </header>
  );
}
