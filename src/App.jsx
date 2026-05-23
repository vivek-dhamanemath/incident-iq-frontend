import React, { useState } from 'react';
import LandingPage from './components/LandingPage.jsx';
import InvestigationPage from './components/InvestigationPage.jsx';

export default function App() {
  const [page, setPage] = useState('landing');

  return (
    <>
      {/* Navigation - always visible */}
      <nav className="top-nav">
        <div className="nav-content">
          <button className="nav-brand" onClick={() => setPage('landing')}>
            <span className="brand-icon">⚡</span>
            <span className="brand-text">IncidentIQ</span>
          </button>
          <div className="nav-links">
            <button
              className={`nav-link ${page === 'landing' ? 'active' : ''}`}
              onClick={() => setPage('landing')}
            >
              Home
            </button>
            <button
              className={`nav-link ${page === 'investigate' ? 'active' : ''}`}
              onClick={() => setPage('investigate')}
            >
              Investigate
            </button>
            <span className="nav-badge">AI-Powered</span>
          </div>
        </div>
      </nav>

      {page === 'landing' && (
        <LandingPage onNavigate={() => setPage('investigate')} />
      )}
      {page === 'investigate' && (
        <InvestigationPage />
      )}
    </>
  );
}
