import React from 'react';
import { Briefcase, User, LogIn, LogOut, PlusCircle, Search, ShieldCheck } from 'lucide-react';

export default function Navbar({
  user,
  onOpenAuth,
  onLogout,
  currentTab,
  setCurrentTab,
  onOpenRegisterProvider
}) {
  return (
    <header className="site-header">
      <div className="header-inner container">
        {/* Brand Logo */}
        <div className="brand" onClick={() => setCurrentTab('home')}>
          <div className="brand-logo-icon">
            <Briefcase size={26} color="#fff" />
          </div>
          <div className="brand-text">
            <span className="brand-title">v2c<span className="highlight">skillkart</span></span>
            <span className="brand-tagline">Skill Marketplace</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="nav-links">
          <button
            className={`nav-btn ${currentTab === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentTab('home')}
          >
            Home
          </button>
          <button
            className={`nav-btn ${currentTab === 'services' ? 'active' : ''}`}
            onClick={() => setCurrentTab('services')}
          >
            Services & Jobs
          </button>
          <button
            className={`nav-btn ${currentTab === 'providers' ? 'active' : ''}`}
            onClick={() => setCurrentTab('providers')}
          >
            Find Service Providers
          </button>

          {user && (
            <button
              className={`nav-btn ${currentTab === 'profile' ? 'active' : ''}`}
              onClick={() => setCurrentTab('profile')}
            >
              <User size={16} />
              {user.role === 'service_provider' ? 'My Pro Card & Profile' : 'My Account'}
            </button>
          )}
        </nav>

        {/* User Auth Actions */}
        <div className="header-actions">
          {user ? (
            <div className="user-profile-badge">
              <div className="user-avatar-small">
                <img
                  src={user.profile_image || `https://api.dicebear.com/7.x/initials/svg?seed=${user.full_name || user.username}`}
                  alt={user.full_name}
                />
              </div>
              <div className="user-details-mini">
                <span className="user-name-mini">{user.full_name}</span>
                <span className="user-role-mini">
                  {user.role === 'service_provider' ? (
                    <span className="badge-pro"><ShieldCheck size={12} /> Provider</span>
                  ) : (
                    <span className="badge-user">Customer</span>
                  )}
                </span>
              </div>
              <button
                className="btn-icon-logout"
                title="Logout"
                onClick={onLogout}
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="guest-actions">
              <button
                className="btn btn-outline"
                onClick={() => onOpenAuth('login')}
              >
                <LogIn size={16} />
                <span>Login</span>
              </button>
              <button
                className="btn btn-primary"
                onClick={() => onOpenAuth('register', 'service_provider')}
              >
                <PlusCircle size={16} />
                <span>Join as Provider</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
