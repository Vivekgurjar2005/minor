import React from 'react';
import { Search, MapPin, Sparkles, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Hero({
  searchTerm,
  setSearchTerm,
  selectedCity,
  setSelectedCity,
  onSearch,
  onSelectCategory,
  onOpenAuth
}) {
  const quickSkills = [
    'Carpenter',
    'Plumber',
    'Electrician',
    'Painter',
    'Mehndi Artist',
    'Cleaning Service',
    'Caterer & Halwai',
    'Event Decorator & Tent'
  ];

  return (
    <section className="hero-section">
      <div className="hero-background-glow"></div>
      <div className="container hero-content">
        <div className="hero-badge">
          <Sparkles size={16} className="badge-sparkle" />
          <span>v2cskillkart &bull; Verified Skilled Professionals Platform</span>
        </div>

        <h1 className="hero-title">
          Find & Hire Trusted <span className="highlight-gradient">Local Service Providers</span>
        </h1>
        
        <p className="hero-subtitle">
          Search qualified carpenters, plumbers, electricians, painters, mehndi artists & halwais in your city.
          Every service provider comes with an authentic <strong>Professional Card</strong> and verified contact details.
        </p>

        {/* Search Bar Container */}
        <form
          className="search-box-card"
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
        >
          <div className="search-input-group">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search by Job, Skill, Username, or What they do (e.g. Carpenter, Ramesh, leakage)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="search-divider"></div>

          <div className="search-input-group city-group">
            <MapPin className="search-icon" size={20} />
            <input
              type="text"
              placeholder="City (e.g. Bhopal, Indore)..."
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="search-input city-input"
            />
          </div>

          <button type="submit" className="btn btn-search">
            <Search size={18} />
            <span>Search Providers</span>
          </button>
        </form>

        {/* Quick Tag Pills */}
        <div className="quick-tags">
          <span className="quick-label">Popular Services:</span>
          <div className="tags-wrapper">
            {quickSkills.map((sk) => (
              <button
                key={sk}
                type="button"
                className="tag-pill"
                onClick={() => onSelectCategory(sk)}
              >
                {sk}
              </button>
            ))}
          </div>
        </div>

        {/* Trust Points */}
        <div className="trust-points">
          <div className="trust-item">
            <ShieldCheck size={18} className="trust-icon" />
            <span>100% Verified Contact Numbers</span>
          </div>
          <div className="trust-item">
            <CheckCircle2 size={18} className="trust-icon" />
            <span>Multi-Skilled Specialists</span>
          </div>
          <div className="trust-item">
            <CheckCircle2 size={18} className="trust-icon" />
            <span>Digital Professional Cards</span>
          </div>
        </div>
      </div>
    </section>
  );
}
