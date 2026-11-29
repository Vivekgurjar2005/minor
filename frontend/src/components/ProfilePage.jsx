import React, { useState, useEffect } from 'react';
import {
  User,
  ShieldCheck,
  Phone,
  MapPin,
  Award,
  Clock,
  Edit3,
  CheckCircle2,
  Plus,
  Save,
  Briefcase,
  Calendar,
  AlertCircle,
  KeyRound,
  XCircle
} from 'lucide-react';
import ProfessionalCard from './ProfessionalCard';
import { api, setStoredUser } from '../services/api';
import { ALL_2HR_SLOTS } from './HireModal';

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

export default function ProfilePage({ user, onUserUpdated }) {
  const [profileData, setProfileData] = useState(user);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Editable Form fields
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [mobileNumber, setMobileNumber] = useState(user?.mobile_number || '');
  const [address, setAddress] = useState(user?.address || '');
  const [city, setCity] = useState(user?.city || '');
  const [state, setState] = useState(user?.state || '');
  const [imageUrl, setImageUrl] = useState(user?.image_url || '');

  // Provider specific fields
  const [selectedSkills, setSelectedSkills] = useState(user?.skills_names || []);
  const [newSkillInput, setNewSkillInput] = useState('');
  const [experienceYears, setExperienceYears] = useState(user?.experience_years || 1);
  const [hourlyRate, setHourlyRate] = useState(user?.hourly_rate || 299);
  const [about, setAbout] = useState(user?.about || '');
  const [availableSlots, setAvailableSlots] = useState(
    Array.isArray(user?.available_slots) && user.available_slots.length > 0
      ? user.available_slots
      : ALL_2HR_SLOTS
  );

  // Hire requests
  const [hires, setHires] = useState([]);
  const [hiresLoading, setHiresLoading] = useState(false);
  const [otpInputs, setOtpInputs] = useState({});
  const [verifyingId, setVerifyingId] = useState(null);
  const [otpErrors, setOtpErrors] = useState({});
  const [otpSuccess, setOtpSuccess] = useState({});
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    fetchLatestProfile();
    fetchHires();
  }, []);

  const fetchLatestProfile = async () => {
    try {
      const data = await api.getProfileMe();
      setProfileData(data);
      setStoredUser(data);
      if (onUserUpdated) onUserUpdated(data);

      setFullName(data.full_name || '');
      setMobileNumber(data.mobile_number || '');
      setAddress(data.address || '');
      setCity(data.city || '');
      setState(data.state || '');
      setImageUrl(data.image_url || '');
      setSelectedSkills(data.skills_names || []);
      setExperienceYears(data.experience_years || 1);
      setHourlyRate(data.hourly_rate || 299);
      setAbout(data.about || '');
      setAvailableSlots(
        Array.isArray(data.available_slots) && data.available_slots.length > 0
          ? data.available_slots
          : ALL_2HR_SLOTS
      );
    } catch (err) {
      console.error(err);
    }
  };

  const fetchHires = async () => {
    setHiresLoading(true);
    try {
      const data = await api.getMyHires();
      setHires(data);
    } catch (err) {
      console.error('Failed to fetch hires', err);
    } finally {
      setHiresLoading(false);
    }
  };

  const handleOtpChange = (hireId, val) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 4);
    setOtpInputs((prev) => ({ ...prev, [hireId]: cleaned }));
    if (otpErrors[hireId]) {
      setOtpErrors((prev) => ({ ...prev, [hireId]: '' }));
    }
  };

  const handleVerifyOtp = async (hireId) => {
    const code = (otpInputs[hireId] || '').trim();
    if (code.length !== 4) return;
    setVerifyingId(hireId);
    setOtpErrors((prev) => ({ ...prev, [hireId]: '' }));
    setOtpSuccess((prev) => ({ ...prev, [hireId]: '' }));

    try {
      const res = await api.verifyHireOtp(hireId, code);
      setOtpSuccess((prev) => ({
        ...prev,
        [hireId]: res.message || 'OTP verified! Work marked as Completed.'
      }));
      setHires((prev) =>
        prev.map((h) => (h.id === hireId ? { ...h, status: 'completed' } : h))
      );
    } catch (err) {
      setOtpErrors((prev) => ({
        ...prev,
        [hireId]: err.message || 'Invalid OTP. Please check the 4-digit code with the customer.'
      }));
    } finally {
      setVerifyingId(null);
    }
  };

  const handleCancelHire = async (hireId) => {
    if (!window.confirm('Are you sure you want to cancel this hire request?')) {
      return;
    }
    setCancellingId(hireId);
    try {
      await api.cancelHireRequest(hireId);
      setHires((prev) =>
        prev.map((h) => (h.id === hireId ? { ...h, status: 'cancelled' } : h))
      );
    } catch (err) {
      alert(err.message || 'Failed to cancel hire request');
    } finally {
      setCancellingId(null);
    }
  };

  const handleQuickToggleSlot = async (slot) => {
    let nextSlots;
    if (availableSlots.includes(slot)) {
      nextSlots = availableSlots.filter((s) => s !== slot);
    } else {
      nextSlots = [...availableSlots, slot];
    }
    setAvailableSlots(nextSlots);
    try {
      const res = await api.updateProfile({ available_slots: nextSlots });
      setProfileData(res.user);
      setStoredUser(res.user);
      if (onUserUpdated) onUserUpdated(res.user);
    } catch (err) {
      console.error('Failed to update slot availability', err);
    }
  };

  const handleAddSkill = (e) => {
    e?.preventDefault();
    const clean = newSkillInput.trim();
    if (clean && !selectedSkills.includes(clean)) {
      setSelectedSkills([...selectedSkills, clean]);
      setNewSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skillToRemove));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const payload = {
        full_name: fullName.trim(),
        mobile_number: mobileNumber.trim(),
        address: address.trim(),
        city: city.trim(),
        state: state.trim(),
        image_url: imageUrl.trim()
      };

      if (profileData.role === 'service_provider') {
        payload.skills = selectedSkills;
        payload.experience_years = Number(experienceYears) || 1;
        payload.hourly_rate = Number(hourlyRate) || 299;
        payload.about = about.trim();
        payload.available_slots = availableSlots;
      }

      const res = await api.updateProfile(payload);
      setProfileData(res.user);
      setStoredUser(res.user);
      if (onUserUpdated) onUserUpdated(res.user);
      setIsEditing(false);
      setMessage('Profile updated successfully!');
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page-wrapper container">
      {/* Top Banner */}
      <div className="profile-hero-banner">
        <div className="profile-hero-text">
          <span className="profile-hero-tag">
            {profileData.role === 'service_provider' ? 'Service Provider Account' : 'Customer Account'}
          </span>
          <h1 className="profile-hero-title">
            {profileData.role === 'service_provider' ? 'My Professional Visiting Card' : 'Customer Profile'}
          </h1>
          <p className="profile-hero-subtitle">
            {profileData.role === 'service_provider'
              ? 'This is your official digital visiting card. Share or print this card to show clients your verified skills and contact info.'
              : 'Manage your contact information and view your service hire inquiries.'}
          </p>
        </div>

        <button
          type="button"
          className={`btn ${isEditing ? 'btn-outline' : 'btn-primary'} btn-edit-toggle`}
          onClick={() => setIsEditing(!isEditing)}
        >
          <Edit3 size={16} />
          <span>{isEditing ? 'Cancel Edit' : 'Edit Profile Details'}</span>
        </button>
      </div>

      {message && <div className="alert-success">{message}</div>}
      {error && <div className="alert-error">{error}</div>}

      <div className="profile-grid-layout">
        {/* Left Column: The Signature Professional Card */}
        <div className="profile-card-column">
          <div className="card-section-label">
            <ShieldCheck size={18} className="text-blue" />
            <span>Official Digital Card (Live Preview)</span>
          </div>

          {profileData.role === 'service_provider' ? (
            <>
              <ProfessionalCard provider={profileData} standalone={true} />

              {/* Working Slots & Availability Controller */}
              <div className="provider-live-slots-card">
                <div className="live-slots-header">
                  <div>
                    <h3 className="live-slots-title">
                      <Clock size={16} className="text-blue" />
                      <span>2-Hour Working Slots</span>
                    </h3>
                    <span className="live-slots-subtitle">Click any slot to switch Free / Busy</span>
                  </div>
                  <span className="free-slots-counter">
                    {availableSlots.length} Free
                  </span>
                </div>

                <div className="live-slots-grid">
                  {ALL_2HR_SLOTS.map((slot) => {
                    const isFree = availableSlots.includes(slot);
                    return (
                      <button
                        key={slot}
                        type="button"
                        className={`live-slot-toggle ${isFree ? 'is-free' : 'is-busy'}`}
                        onClick={() => handleQuickToggleSlot(slot)}
                        title={`Click to switch to ${isFree ? 'BUSY' : 'FREE'}`}
                      >
                        <span className="live-slot-time">{slot}</span>
                        <span className={`live-slot-status ${isFree ? 'badge-free' : 'badge-busy'}`}>
                          {isFree ? '🟢 FREE' : '🔴 BUSY'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="customer-simple-card">
              <div className="customer-card-header">
                <img
                  src={
                    profileData.profile_image ||
                    `https://api.dicebear.com/7.x/initials/svg?seed=${profileData.full_name || profileData.username}`
                  }
                  alt={profileData.full_name}
                  className="customer-avatar"
                />
                <div>
                  <h2>{profileData.full_name}</h2>
                  <span className="customer-username-tag">@{profileData.username}</span>
                  <span className="badge-customer-role">Customer / Service Seeker</span>
                </div>
              </div>

              <div className="customer-card-body">
                <div className="customer-info-line">
                  <Phone size={15} />
                  <span>+91 {profileData.mobile_number || 'Not provided'}</span>
                </div>
                <div className="customer-info-line">
                  <MapPin size={15} />
                  <span>
                    {profileData.city ? `${profileData.city}, ${profileData.state || 'India'}` : 'Location not set'}
                  </span>
                </div>
                {profileData.address && (
                  <div className="customer-info-line address-line">
                    <strong>Address:</strong> {profileData.address}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Edit Form or Activity */}
        <div className="profile-details-column">
          {isEditing ? (
            <div className="edit-profile-card">
              <h2 className="edit-card-title">Update Your Details</h2>
              <form onSubmit={handleSaveProfile} className="auth-form">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Mobile Number</label>
                    <input
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="form-control"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Profile Image URL</label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="form-control"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="form-control"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">State</label>
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="form-control"
                    />
                  </div>
                </div>

                {/* Service Provider skills manager */}
                {profileData.role === 'service_provider' && (
                  <div className="provider-skills-form-block">
                    <label className="form-label skills-section-label">
                      <span>Manage Your Skills (Multiple Skills Supported)</span>
                    </label>

                    <div className="selected-skills-container">
                      {selectedSkills.map((sk) => (
                        <span key={sk} className="skill-tag-active">
                          {sk}
                          <button
                            type="button"
                            className="skill-remove-btn"
                            onClick={() => handleRemoveSkill(sk)}
                          >
                            &times;
                          </button>
                        </span>
                      ))}
                    </div>

                    <div className="custom-skill-input-row">
                      <input
                        type="text"
                        placeholder="Add another skill..."
                        value={newSkillInput}
                        onChange={(e) => setNewSkillInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddSkill();
                          }
                        }}
                        className="form-control"
                      />
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={handleAddSkill}
                      >
                        <Plus size={16} /> Add
                      </button>
                    </div>

                    <div className="quick-skill-select-grid">
                      {DEFAULT_POPULAR_SKILLS.map((sk) => (
                        <button
                          key={sk}
                          type="button"
                          className={`skill-pick-pill ${selectedSkills.includes(sk) ? 'skill-pick-pill-selected' : ''}`}
                          onClick={() => {
                            if (selectedSkills.includes(sk)) {
                              handleRemoveSkill(sk);
                            } else {
                              setSelectedSkills([...selectedSkills, sk]);
                            }
                          }}
                        >
                          {sk}
                        </button>
                      ))}
                    </div>

                    <div className="form-row-2 mt-3">
                      <div className="form-group">
                        <label className="form-label">Experience (Years)</label>
                        <input
                          type="number"
                          value={experienceYears}
                          onChange={(e) => setExperienceYears(e.target.value)}
                          className="form-control"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Standard Rate (₹)</label>
                        <input
                          type="number"
                          value={hourlyRate}
                          onChange={(e) => setHourlyRate(e.target.value)}
                          className="form-control"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">What You Do / About You</label>
                      <textarea
                        rows="3"
                        value={about}
                        onChange={(e) => setAbout(e.target.value)}
                        className="form-control"
                      ></textarea>
                    </div>

                    {/* Working Time Slots Configuration */}
                    <div className="provider-slots-form-block mt-3">
                      <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Working Time Slots (2-Hour Differences)</span>
                        <div className="slot-quick-actions">
                          <button
                            type="button"
                            className="btn-link-action"
                            onClick={() => setAvailableSlots([...ALL_2HR_SLOTS])}
                          >
                            All Free
                          </button>
                          <span className="divider-dot">&bull;</span>
                          <button
                            type="button"
                            className="btn-link-action"
                            onClick={() => setAvailableSlots([])}
                          >
                            All Busy
                          </button>
                        </div>
                      </label>
                      <p className="slots-hint-text">
                        Configure your daily 2-hour slots: Free slots can be booked by customers, Busy slots cannot.
                      </p>

                      <div className="provider-slots-toggle-grid">
                        {ALL_2HR_SLOTS.map((slot) => {
                          const isFree = availableSlots.includes(slot);
                          return (
                            <button
                              key={slot}
                              type="button"
                              className={`slot-toggle-card ${isFree ? 'slot-toggle-free' : 'slot-toggle-busy'}`}
                              onClick={() => {
                                if (isFree) {
                                  setAvailableSlots(availableSlots.filter((s) => s !== slot));
                                } else {
                                  setAvailableSlots([...availableSlots, slot]);
                                }
                              }}
                            >
                              <div className="slot-toggle-time">
                                <Clock size={14} />
                                <span>{slot}</span>
                              </div>
                              <span className={`slot-state-badge ${isFree ? 'state-free' : 'state-busy'}`}>
                                {isFree ? 'FREE / OPEN' : 'BUSY'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                <div className="form-actions-row">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"
                  >
                    <Save size={16} />
                    <span>{loading ? 'Saving Changes...' : 'Save Profile Changes'}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Activity & Hires Section */
            <div className="hires-history-card">
              <div className="hires-header">
                <h3>
                  {profileData.role === 'service_provider'
                    ? 'Incoming Client Inquiries / Hire Requests'
                    : 'My Service Requests History'}
                </h3>
                <span className="hires-count-badge">{hires.length} Records</span>
              </div>

              {hiresLoading ? (
                <p className="loading-text">Loading requests...</p>
              ) : hires.length === 0 ? (
                <div className="empty-hires-state">
                  <Calendar size={36} className="empty-icon" />
                  <h4>No Hire Requests Yet</h4>
                  <p>
                    {profileData.role === 'service_provider'
                      ? 'When customers search for your skills and click Hire, their inquiries will appear here.'
                      : 'You have not sent any hire requests yet. Search professionals on the home page and click "Hire Now"!'}
                  </p>
                </div>
              ) : (
                <div className="hires-list">
                  {hires.map((hire) => (
                    <div key={hire.id} className="hire-item-card">
                      <div className="hire-item-top">
                        <span className="hire-service-tag">{hire.service_needed}</span>
                        <span className={`hire-status status-${hire.status}`}>{hire.status.toUpperCase()}</span>
                      </div>

                      <div className="hire-item-details">
                        {profileData.role === 'service_provider' ? (
                          <>
                            <p><strong>Customer:</strong> {hire.customer_name}</p>
                            <p><strong>Phone:</strong> <a href={`tel:${hire.phone}`}>+91 {hire.phone}</a></p>
                            <p><strong>Address:</strong> {hire.address}</p>
                            {hire.time_slot && (
                              <p className="hire-slot-line">
                                <strong>Scheduled 2-Hour Slot:</strong>{' '}
                                <span className="time-slot-pill">
                                  <Clock size={12} /> {hire.time_slot}
                                </span>
                              </p>
                            )}
                            {hire.notes && <p className="hire-notes"><strong>Notes:</strong> {hire.notes}</p>}

                            {/* Service Provider OTP Verification Section */}
                            <div className="provider-otp-verify-card">
                              {hire.status === 'completed' ? (
                                <div className="provider-otp-completed-view">
                                  <CheckCircle2 size={18} className="text-green" />
                                  <div>
                                    <strong>Work Completed & OTP Verified</strong>
                                    <p>This service job has been confirmed with customer's 4-digit OTP.</p>
                                  </div>
                                </div>
                              ) : hire.status === 'cancelled' ? (
                                <div className="provider-otp-completed-view" style={{ background: '#fef2f2', borderColor: '#fecaca', color: '#b91c1c' }}>
                                  <XCircle size={18} className="text-red" />
                                  <div>
                                    <strong>Request Cancelled</strong>
                                    <p>This service request was cancelled.</p>
                                  </div>
                                </div>
                              ) : (
                                <div className="provider-otp-action-view">
                                  <div className="provider-otp-header">
                                    <KeyRound size={15} className="text-blue" />
                                    <span>Work Completion OTP</span>
                                  </div>
                                  <p className="provider-otp-note">
                                    When the service work is finished, ask the customer for their 4-digit OTP to complete this request:
                                  </p>
                                  <div className="provider-otp-input-group">
                                    <input
                                      type="text"
                                      inputMode="numeric"
                                      maxLength={4}
                                      placeholder="4-digit OTP"
                                      className="form-input provider-otp-input"
                                      value={otpInputs[hire.id] || ''}
                                      onChange={(e) => handleOtpChange(hire.id, e.target.value)}
                                    />
                                    <button
                                      type="button"
                                      className="btn btn-primary btn-sm"
                                      disabled={verifyingId === hire.id || (otpInputs[hire.id] || '').length !== 4}
                                      onClick={() => handleVerifyOtp(hire.id)}
                                    >
                                      {verifyingId === hire.id ? 'Verifying...' : 'Verify OTP & Complete'}
                                    </button>
                                  </div>
                                  {otpErrors[hire.id] && (
                                    <div className="otp-alert-error">
                                      <AlertCircle size={14} />
                                      <span>{otpErrors[hire.id]}</span>
                                    </div>
                                  )}
                                  {otpSuccess[hire.id] && (
                                    <div className="otp-alert-success">
                                      <CheckCircle2 size={14} />
                                      <span>{otpSuccess[hire.id]}</span>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </>
                        ) : (
                          <>
                            <p><strong>Provider:</strong> {hire.provider_name} (@{hire.provider_username})</p>
                            {hire.time_slot && (
                              <p className="hire-slot-line">
                                <strong>Requested 2-Hour Slot:</strong>{' '}
                                <span className="time-slot-pill">
                                  <Clock size={12} /> {hire.time_slot}
                                </span>
                              </p>
                            )}
                            {hire.notes && <p className="hire-notes"><strong>Notes:</strong> {hire.notes}</p>}

                            {/* Customer View of Status / OTP / Actions */}
                            {hire.status === 'completed' ? (
                              <div className="customer-otp-completed-badge">
                                <CheckCircle2 size={16} className="text-green" />
                                <span>Work Completed & Verified</span>
                              </div>
                            ) : hire.status === 'cancelled' ? (
                              <div className="customer-cancelled-badge">
                                <XCircle size={15} className="text-red" />
                                <span>Request Cancelled</span>
                              </div>
                            ) : (
                              <>
                                {hire.completion_otp && (
                                  <div className="customer-otp-display-pill">
                                    <KeyRound size={16} className="text-blue" />
                                    <div>
                                      <div className="customer-otp-title">Your Work Completion OTP:</div>
                                      <div className="customer-otp-digits">{hire.completion_otp}</div>
                                      <div className="customer-otp-hint">Share this 4-digit OTP with {hire.provider_name} only after they complete the work.</div>
                                    </div>
                                  </div>
                                )}

                                <div className="customer-hire-actions">
                                  <button
                                    type="button"
                                    className="btn btn-outline-danger btn-sm"
                                    disabled={cancellingId === hire.id}
                                    onClick={() => handleCancelHire(hire.id)}
                                  >
                                    <XCircle size={14} />
                                    <span>{cancellingId === hire.id ? 'Cancelling...' : 'Cancel Request'}</span>
                                  </button>
                                </div>
                              </>
                            )}
                          </>
                        )}
                        <span className="hire-timestamp">
                          {new Date(hire.created_at).toLocaleDateString()} {new Date(hire.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
