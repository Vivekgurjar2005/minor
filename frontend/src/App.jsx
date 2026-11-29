import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkillCategories from './components/SkillCategories';
import ProviderCard from './components/ProviderCard';
import ProfessionalCard from './components/ProfessionalCard';
import ProfilePage from './components/ProfilePage';
import AuthModal from './components/AuthModal';
import HireModal from './components/HireModal';
import ReviewModal from './components/ReviewModal';
import Footer from './components/Footer';
import {
  api,
  getStoredUser,
  setStoredUser,
  setAuthToken,
  getAuthToken
} from './services/api';
import {
  Search,
  Filter,
  ShieldCheck,
  UserCheck,
  Briefcase,
  Sparkles,
  PhoneCall,
  CheckCircle,
  X,
  CreditCard,
  Plus
} from 'lucide-react';

export default function App() {
  const [user, setUser] = useState(getStoredUser());
  const [currentTab, setCurrentTab] = useState('home'); // 'home', 'services', 'providers', 'profile'
  
  // Data states
  const [skills, setSkills] = useState([]);
  const [providers, setProviders] = useState([]);
  const [loadingProviders, setLoadingProviders] = useState(false);

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Modals
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authRole, setAuthRole] = useState('service_provider');

  const [activeCardProvider, setActiveCardProvider] = useState(null);
  const [activeHireProvider, setActiveHireProvider] = useState(null);
  const [activeReviewProvider, setActiveReviewProvider] = useState(null);

  useEffect(() => {
    loadSkills();
    loadProviders();
    if (getAuthToken()) {
      refreshUserProfile();
    }
  }, []);

  const refreshUserProfile = async () => {
    try {
      const freshUser = await api.getProfileMe();
      setUser(freshUser);
      setStoredUser(freshUser);
    } catch (err) {
      console.warn('Session expired or error loading profile', err);
    }
  };

  const loadSkills = async () => {
    try {
      const data = await api.getSkills();
      setSkills(data);
    } catch (err) {
      console.error('Failed to load skills:', err);
    }
  };

  const loadProviders = async (overrideParams = {}) => {
    setLoadingProviders(true);
    try {
      const params = {
        search: overrideParams.search !== undefined ? overrideParams.search : searchTerm,
        skill: overrideParams.skill !== undefined ? overrideParams.skill : selectedCategory,
        city: overrideParams.city !== undefined ? overrideParams.city : selectedCity,
      };
      const data = await api.getProviders(params);
      setProviders(data);
    } catch (err) {
      console.error('Failed to load providers:', err);
    } finally {
      setLoadingProviders(false);
    }
  };

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    loadProviders();
    setCurrentTab('providers');
  };

  const handleSelectCategory = (catName) => {
    if (selectedCategory === catName) {
      setSelectedCategory('');
      loadProviders({ skill: '' });
    } else {
      setSelectedCategory(catName);
      loadProviders({ skill: catName });
      setCurrentTab('providers');
    }
  };

  const handleOpenAuth = (mode = 'login', role = 'service_provider') => {
    setAuthMode(mode);
    setAuthRole(role);
    setAuthModalOpen(true);
  };

  const handleLogout = () => {
    setAuthToken(null);
    setStoredUser(null);
    setUser(null);
    setCurrentTab('home');
  };

  const handleHireClick = (provider) => {
    if (!user) {
      handleOpenAuth('login');
      return;
    }
    setActiveHireProvider(provider);
  };

  const handleReviewClick = (provider) => {
    setActiveReviewProvider(provider);
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCity('');
    setSelectedCategory('');
    loadProviders({ search: '', skill: '', city: '' });
  };

  return (
    <div className="app-container">
      {/* Top Navigation */}
      <Navbar
        user={user}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onOpenRegisterProvider={() => handleOpenAuth('register', 'service_provider')}
      />

      {/* Main Content Area */}
      <main className="main-viewport">
        {currentTab === 'home' && (
          <>
            <Hero
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              selectedCity={selectedCity}
              setSelectedCity={setSelectedCity}
              onSearch={handleSearch}
              onSelectCategory={handleSelectCategory}
              onOpenAuth={handleOpenAuth}
            />

            {/* 10 Specified Jobs Categories */}
            <SkillCategories
              skills={skills}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
            />

            {/* Featured Verified Service Providers */}
            <section className="featured-section container">
              <div className="section-header">
                <div>
                  <span className="section-eyebrow">Top Rated Workers</span>
                  <h2 className="section-title">Verified Skilled Professionals</h2>
                </div>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    clearAllFilters();
                    setCurrentTab('providers');
                  }}
                >
                  View All Providers ({providers.length})
                </button>
              </div>

              {loadingProviders ? (
                <div className="loading-box">
                  <div className="spinner"></div>
                  <p>Searching verified service providers...</p>
                </div>
              ) : providers.length === 0 ? (
                <div className="empty-state-box">
                  <p>No service providers found. Try another search or filter.</p>
                </div>
              ) : (
                <div className="providers-grid">
                  {providers.slice(0, 6).map((p) => (
                    <ProviderCard
                      key={p.id}
                      provider={p}
                      onViewCard={(provider) => setActiveCardProvider(provider)}
                      onHire={handleHireClick}
                      onOpenReview={handleReviewClick}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Value Proposition / Challenge Solvers */}
            <section className="banner-cta container">
              <div className="banner-cta-card">
                <div className="banner-text">
                  <span className="badge-pill">For Skilled Workers</span>
                  <h2>Are You a Carpenter, Plumber, Electrician or Painter?</h2>
                  <p>
                    Get your verified digital <strong>Professional Card</strong>, showcase multiple skills,
                    and receive direct customer calls without middlemen taking commission.
                  </p>
                </div>
                <div className="banner-actions">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={() => handleOpenAuth('register', 'service_provider')}
                  >
                    <Plus size={18} />
                    <span>Register as Service Provider</span>
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {currentTab === 'services' && (
          <div className="page-padding">
            <SkillCategories
              skills={skills}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
            />
          </div>
        )}

        {currentTab === 'providers' && (
          <div className="providers-page container page-padding">
            <div className="providers-page-header">
              <div>
                <span className="section-eyebrow">Direct Directory</span>
                <h1 className="page-title">Find Service Providers</h1>
                <p className="page-subtitle">
                  Search by skill, trade, username, or description. View their verified Professional Visiting Cards.
                </p>
              </div>

              {/* Filter / Search Bar */}
              <form onSubmit={handleSearch} className="inline-search-bar">
                <div className="search-field">
                  <Search size={18} className="field-icon-left" />
                  <input
                    type="text"
                    placeholder="Search skill, name, or username..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      className="btn-clear-input"
                      onClick={() => setSearchTerm('')}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div className="search-field city-field">
                  <input
                    type="text"
                    placeholder="City..."
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Filter
                </button>
              </form>
            </div>

            {/* Active Filters Bar */}
            {(selectedCategory || searchTerm || selectedCity) && (
              <div className="active-filters-bar">
                <span className="filters-label">Active Filters:</span>
                {selectedCategory && (
                  <span className="filter-badge">
                    Trade: {selectedCategory}
                    <button onClick={() => handleSelectCategory('')}>&times;</button>
                  </span>
                )}
                {searchTerm && (
                  <span className="filter-badge">
                    Search: "{searchTerm}"
                    <button onClick={() => { setSearchTerm(''); loadProviders({ search: '' }); }}>&times;</button>
                  </span>
                )}
                {selectedCity && (
                  <span className="filter-badge">
                    City: {selectedCity}
                    <button onClick={() => { setSelectedCity(''); loadProviders({ city: '' }); }}>&times;</button>
                  </span>
                )}
                <button className="btn-reset-filters" onClick={clearAllFilters}>
                  Clear All
                </button>
              </div>
            )}

            {/* Providers Results Grid */}
            {loadingProviders ? (
              <div className="loading-box">
                <div className="spinner"></div>
                <p>Loading professionals...</p>
              </div>
            ) : providers.length === 0 ? (
              <div className="empty-results-box">
                <h3>No Service Providers Found</h3>
                <p>We couldn't find any provider matching your search criteria.</p>
                <button className="btn btn-outline mt-2" onClick={clearAllFilters}>
                  Reset Search Filters
                </button>
              </div>
            ) : (
              <div className="providers-grid">
                {providers.map((p) => (
                  <ProviderCard
                    key={p.id}
                    provider={p}
                    onViewCard={(provider) => setActiveCardProvider(provider)}
                    onHire={handleHireClick}
                    onOpenReview={handleReviewClick}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {currentTab === 'profile' && user && (
          <ProfilePage
            user={user}
            onUserUpdated={(updated) => setUser(updated)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenAuth={handleOpenAuth}
      />

      {/* Auth Modal (Login / Register) */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
        initialRole={authRole}
        onSuccess={(loggedUser) => {
          setUser(loggedUser);
          if (loggedUser.role === 'service_provider') {
            setCurrentTab('profile'); // Immediately take them to see their Professional Card!
          }
          loadProviders();
        }}
      />

      {/* Standalone Professional Card Viewer Modal */}
      {activeCardProvider && (
        <div className="modal-backdrop" onClick={() => setActiveCardProvider(null)}>
          <div className="modal-window card-modal-window" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveCardProvider(null)}>
              <X size={20} />
            </button>
            <ProfessionalCard
              provider={activeCardProvider}
              standalone={false}
              onHire={handleHireClick}
              onOpenReview={handleReviewClick}
            />
          </div>
        </div>
      )}

      {/* Hire Modal */}
      {activeHireProvider && (
        <HireModal
          isOpen={!!activeHireProvider}
          onClose={() => setActiveHireProvider(null)}
          provider={activeHireProvider}
          currentUser={user}
          onSuccess={() => {
            loadProviders();
          }}
        />
      )}

      {/* Review Modal */}
      {activeReviewProvider && (
        <ReviewModal
          isOpen={!!activeReviewProvider}
          onClose={() => setActiveReviewProvider(null)}
          provider={activeReviewProvider}
          currentUser={user}
          onSuccess={() => {
            loadProviders();
          }}
        />
      )}
    </div>
  );
}
