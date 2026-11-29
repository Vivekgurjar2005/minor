import React, { useState } from 'react';
import {
  X,
  User,
  Lock,
  Phone,
  MapPin,
  Briefcase,
  Image as ImageIcon,
  Check,
  Plus,
  ShieldCheck,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { api, setAuthToken, setStoredUser } from '../services/api';

const DEFAULT_POPULAR_SKILLS = [
  'Carpenter',
  'Plumber',
  'Electrician',
  'Painter',
  'Labour & Helper',
  'Caterer & Halwai',
  'Mehndi Artist',
  'Cleaning Service',
  'Event Decorator & Tent',
  'AC & Appliance Repair'
];

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = 'login',
  initialRole = 'service_provider',
  onSuccess
}) {
  const [mode, setMode] = useState(initialMode); // 'login' or 'register'
  const [role, setRole] = useState(initialRole); // 'service_provider' or 'simple_user'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form Fields
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  // Service Provider only fields:
  const [selectedSkills, setSelectedSkills] = useState(['Carpenter']);
  const [customSkillInput, setCustomSkillInput] = useState('');
  const [experienceYears, setExperienceYears] = useState(3);
  const [hourlyRate, setHourlyRate] = useState(299);
  const [about, setAbout] = useState('');

  if (!isOpen) return null;

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleAddCustomSkill = (e) => {
    e?.preventDefault();
    const clean = customSkillInput.trim();
    if (clean && !selectedSkills.includes(clean)) {
      setSelectedSkills([...selectedSkills, clean]);
      setCustomSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skillToRemove));
  };

  const handleQuickLogin = (uname, pwd) => {
    setUsername(uname);
    setPassword(pwd);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        const response = await api.login({
          username: username.trim(),
          password
        });
        setAuthToken(response.token);
        setStoredUser(response.user);
        onSuccess(response.user);
        onClose();
      } else {
        // Register
        if (role === 'service_provider' && selectedSkills.length === 0) {
          setError('Please select or specify at least one skill or job trade.');
          setLoading(false);
          return;
        }

        const payload = {
          role,
          username: username.trim(),
          password,
          full_name: fullName.trim(),
          mobile_number: mobileNumber.trim(),
          address: address.trim(),
          city: city.trim(),
          state: state.trim(),
          image_url: imageUrl.trim()
        };

        if (role === 'service_provider') {
          payload.skills = selectedSkills;
          payload.experience_years = Number(experienceYears) || 1;
          payload.hourly_rate = Number(hourlyRate) || 299;
          payload.about = about.trim();
        }

        const response = await api.register(payload);
        setAuthToken(response.token);
        setStoredUser(response.user);
        onSuccess(response.user);
        onClose();
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-window auth-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="auth-header">
          <div className="auth-logo-badge">
            <Briefcase size={22} color="#fff" />
          </div>
          <h2 className="auth-title">
            {mode === 'login' ? 'Welcome Back to v2cskillkart' : 'Create an Account'}
          </h2>
          <p className="auth-subtitle">
            {mode === 'login'
              ? 'Login with your unique username and password'
              : 'Join as a Service Provider or Customer'}
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${mode === 'login' ? 'auth-tab-active' : ''}`}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`auth-tab ${mode === 'register' ? 'auth-tab-active' : ''}`}
            onClick={() => {
              setMode('register');
              setError('');
            }}
          >
            New Registration
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="alert-error">
            <AlertCircle size={18} />
            <pre className="alert-text">{error}</pre>
          </div>
        )}

        {/* Demo Fast Login Box */}
        {mode === 'login' && (
          <div className="demo-accounts-bar">
            <span className="demo-title">⚡ Quick Demo Test Logins:</span>
            <div className="demo-buttons">
              <button
                type="button"
                className="btn-demo-pill"
                onClick={() => handleQuickLogin('ramesh_carpenter', 'admin123')}
              >
                🛠 Ramesh (Carpenter)
              </button>
              <button
                type="button"
                className="btn-demo-pill"
                onClick={() => handleQuickLogin('priya_mehndi', 'admin123')}
              >
                ✨ Priya (Mehndi)
              </button>
              <button
                type="button"
                className="btn-demo-pill"
                onClick={() => handleQuickLogin('rahul_user', 'admin123')}
              >
                👤 Rahul (Customer)
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Registration Role Selector */}
          {mode === 'register' && (
            <div className="role-selector-box">
              <span className="form-label">I want to register as:</span>
              <div className="role-options-grid">
                <label className={`role-card-radio ${role === 'service_provider' ? 'role-card-active' : ''}`}>
                  <input
                    type="radio"
                    name="userRole"
                    value="service_provider"
                    checked={role === 'service_provider'}
                    onChange={() => setRole('service_provider')}
                  />
                  <div className="role-card-body">
                    <ShieldCheck size={20} className="role-icon" />
                    <strong>Service Provider</strong>
                    <small>Carpenter, Plumber, Painter, etc. with Skills & Professional Card</small>
                  </div>
                </label>

                <label className={`role-card-radio ${role === 'simple_user' ? 'role-card-active' : ''}`}>
                  <input
                    type="radio"
                    name="userRole"
                    value="simple_user"
                    checked={role === 'simple_user'}
                    onChange={() => setRole('simple_user')}
                  />
                  <div className="role-card-body">
                    <User size={20} className="role-icon" />
                    <strong>Simple User / Customer</strong>
                    <small>Browse, search & hire skilled local professionals</small>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Registration specific fields */}
          {mode === 'register' && (
            <>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="form-control"
                  />
                </div>
              </div>

              {/* Service Provider ONLY: Multiple Skills */}
              {role === 'service_provider' && (
                <div className="provider-skills-form-block">
                  <label className="form-label skills-section-label">
                    <span>Selected Skills / Jobs * (Pick or Add Multiple)</span>
                    <span className="label-subtext">Service providers can have multiple skills</span>
                  </label>

                  {/* Active Selected Skills Chips */}
                  <div className="selected-skills-container">
                    {selectedSkills.map((sk) => (
                      <span key={sk} className="skill-tag-active">
                        {sk}
                        <button
                          type="button"
                          className="skill-remove-btn"
                          onClick={() => removeSkill(sk)}
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>

                  {/* Predefined 10 popular skills selector */}
                  <div className="quick-skill-select-grid">
                    {DEFAULT_POPULAR_SKILLS.map((sk) => {
                      const isPicked = selectedSkills.includes(sk);
                      return (
                        <button
                          type="button"
                          key={sk}
                          className={`skill-pick-pill ${isPicked ? 'skill-pick-pill-selected' : ''}`}
                          onClick={() => toggleSkill(sk)}
                        >
                          {isPicked && <Check size={12} />}
                          <span>{sk}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Add Custom Skill Input */}
                  <div className="custom-skill-input-row">
                    <input
                      type="text"
                      placeholder="Type custom skill (e.g. Sofa Polishing, Tiles Fitting) & click Add"
                      value={customSkillInput}
                      onChange={(e) => setCustomSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddCustomSkill();
                        }
                      }}
                      className="form-control"
                    />
                    <button
                      type="button"
                      className="btn btn-outline btn-add-skill"
                      onClick={handleAddCustomSkill}
                    >
                      <Plus size={16} />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Address, City, State for both users */}
              <div className="form-group">
                <label className="form-label">Address / Locality</label>
                <input
                  type="text"
                  placeholder="Street, Colony, Market area"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="form-control"
                />
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bhopal, Indore"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">State</label>
                  <input
                    type="text"
                    placeholder="e.g. Madhya Pradesh"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="form-control"
                  />
                </div>
              </div>

              {/* Additional Service Provider details */}
              {role === 'service_provider' && (
                <>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Years of Experience</label>
                      <input
                        type="number"
                        min="1"
                        max="50"
                        value={experienceYears}
                        onChange={(e) => setExperienceYears(e.target.value)}
                        className="form-control"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Starting Rate (₹)</label>
                      <input
                        type="number"
                        min="50"
                        step="50"
                        value={hourlyRate}
                        onChange={(e) => setHourlyRate(e.target.value)}
                        className="form-control"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">What You Do / Bio</label>
                    <textarea
                      rows="2"
                      placeholder="Briefly describe your expertise and services offered..."
                      value={about}
                      onChange={(e) => setAbout(e.target.value)}
                      className="form-control"
                    ></textarea>
                  </div>
                </>
              )}

              {/* Profile Image URL for both users */}
              <div className="form-group">
                <label className="form-label">Profile Image URL (Optional)</label>
                <input
                  type="url"
                  placeholder="Paste direct photo URL or leave empty for generated avatar"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="form-control"
                />
              </div>
            </>
          )}

          {/* Username & Password (Required for all) */}
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">
                Unique Username *
                {mode === 'register' && <small className="label-note"> (Must be different for all)</small>}
              </label>
              <div className="input-with-icon">
                <User size={16} className="field-icon" />
                <input
                  type="text"
                  required
                  placeholder="e.g. ramesh_pro"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="form-control pl-icon"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password *</label>
              <div className="input-with-icon">
                <Lock size={16} className="field-icon" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-control pl-icon"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary btn-block btn-submit-auth"
          >
            {loading ? (
              <span>Processing...</span>
            ) : mode === 'login' ? (
              <span>Sign In to SkillKart</span>
            ) : (
              <span>Register as {role === 'service_provider' ? 'Service Provider' : 'Customer'}</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
