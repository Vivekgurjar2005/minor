import React, { useState } from 'react';
import { X, MapPin, Briefcase, Calendar, CheckCircle2, AlertCircle, ShieldCheck, KeyRound, Clock } from 'lucide-react';
import { api } from '../services/api';

export const ALL_2HR_SLOTS = [
  '08:00 AM - 10:00 AM',
  '10:00 AM - 12:00 PM',
  '12:00 PM - 02:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM',
  '06:00 PM - 08:00 PM',
];

export default function HireModal({
  isOpen,
  onClose,
  provider,
  currentUser,
  onSuccess
}) {
  const [serviceNeeded, setServiceNeeded] = useState(
    provider?.skills_names?.[0] || 'General Service'
  );

  const providerSlots = Array.isArray(provider?.available_slots) && provider.available_slots.length > 0
    ? provider.available_slots
    : ALL_2HR_SLOTS;

  const [selectedSlot, setSelectedSlot] = useState(() => {
    const firstFree = ALL_2HR_SLOTS.find((s) => providerSlots.includes(s));
    return firstFree || ALL_2HR_SLOTS[0];
  });

  const [customerName, setCustomerName] = useState(
    currentUser?.full_name || ''
  );
  const [phone, setPhone] = useState(currentUser?.mobile_number || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isDone, setIsDone] = useState(false);
  const [createdHire, setCreatedHire] = useState(null);

  if (!isOpen || !provider) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      setError('Please login first to submit a hire request.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const res = await api.hireProvider({
        provider_id: provider.id,
        service_needed: serviceNeeded,
        time_slot: selectedSlot,
        customer_name: customerName,
        phone: phone,
        address: address,
        notes: notes
      });
      setCreatedHire(res?.hire || null);
      setIsDone(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message || 'Failed to submit hire request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-window hire-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        {isDone ? (
          <div className="hire-success-view">
            <div className="success-icon-wrap">
              <CheckCircle2 size={48} className="text-green" />
            </div>
            <h2>Hire Request Sent!</h2>
            <p>
              Your service request has been directly dispatched to <strong>{provider.full_name}</strong>.
              They will contact you shortly on <strong>+91 {phone}</strong>.
            </p>

            <div className="hire-scheduled-slot-badge">
              <Clock size={15} className="text-blue" />
              <span>Requested Time Slot: <strong>{createdHire?.time_slot || selectedSlot}</strong></span>
            </div>

            <div className="hire-otp-display-card">
              <span className="otp-display-label">4-Digit Work Completion OTP</span>
              <div className="otp-display-digits">
                {createdHire?.completion_otp || '----'}
              </div>
              <p className="otp-display-note">
                🔒 Keep this 4-digit code safe. Share it with <strong>{provider.full_name}</strong> only after the work is completed.
              </p>
            </div>

            <button className="btn btn-primary mt-3" onClick={onClose} style={{ width: '100%' }}>
              Got It / Close
            </button>
          </div>
        ) : (
          <>
            <div className="modal-header-compact">
              <div className="provider-quick-summary">
                <img
                  src={
                    provider.profile_image ||
                    `https://api.dicebear.com/7.x/initials/svg?seed=${provider.full_name || provider.username}`
                  }
                  alt={provider.full_name}
                  className="quick-avatar"
                />
                <div>
                  <span className="hire-eyebrow">Hire Service Professional</span>
                  <h3>{provider.full_name}</h3>
                  <span className="text-muted">Skills: {provider.skills_names?.join(', ')}</span>
                </div>
              </div>
            </div>

            {error && (
              <div className="alert-error">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form mt-2">
              <div className="form-group">
                <label className="form-label">Service / Job Needed *</label>
                <select
                  value={serviceNeeded}
                  onChange={(e) => setServiceNeeded(e.target.value)}
                  className="form-control"
                >
                  {provider.skills_names?.map((sk) => (
                    <option key={sk} value={sk}>
                      {sk}
                    </option>
                  ))}
                  <option value="Inspection / Consultation">Inspection / Consultation</option>
                  <option value="Emergency Repair">Emergency Repair</option>
                  <option value="Other Custom Work">Other Custom Work</option>
                </select>
              </div>

              {/* 2-Hour Time Slot Selector */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Choose 2-Hour Time Slot *</span>
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    🟢 Free &bull; 🔴 Busy
                  </span>
                </label>
                <div className="hire-slots-grid">
                  {ALL_2HR_SLOTS.map((slot) => {
                    const isFree = providerSlots.includes(slot);
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={!isFree}
                        onClick={() => setSelectedSlot(slot)}
                        className={`hire-slot-btn ${isSelected ? 'hire-slot-selected' : ''} ${!isFree ? 'hire-slot-busy' : 'hire-slot-free'}`}
                        title={isFree ? 'Available slot' : 'Provider is busy in this slot'}
                      >
                        <Clock size={12} />
                        <span>{slot}</span>
                        <span className={`slot-state-pill ${isFree ? 'pill-free' : 'pill-busy'}`}>
                          {isFree ? 'FREE' : 'BUSY'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Your Contact Phone *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Service Location / Address *</label>
                <input
                  type="text"
                  required
                  placeholder="Street, House No, Landmark"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Details / Requirements</label>
                <textarea
                  rows="2"
                  placeholder="Describe what needs repair or installation (timing, urgency, etc.)..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="form-control"
                ></textarea>
              </div>

              <div className="modal-actions-bar">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? 'Sending Request...' : 'Confirm & Send Hire Request'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
