import React from 'react';
import {
  ShieldCheck,
  MapPin,
  Star,
  Award,
  Clock,
  Printer,
  CheckCircle2,
  Briefcase,
  Share2
} from 'lucide-react';
import { ALL_2HR_SLOTS } from './HireModal';

export default function ProfessionalCard({
  provider,
  onHire,
  onOpenReview,
  standalone = false
}) {
  if (!provider) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${provider.full_name} - Professional on v2cskillkart`,
        text: `Hire ${provider.full_name} (${provider.skills_names?.join(', ')}) on v2cskillkart! City: ${provider.city}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(
        `Professional: ${provider.full_name}\nSkills: ${provider.skills_names?.join(', ')}\nCity: ${provider.city}`
      );
      alert('Card details copied to clipboard!');
    }
  };

  return (
    <div className={`pro-card-container ${standalone ? 'standalone-pro-card' : ''}`}>
      <div className="pro-visiting-card" id={`pro-card-${provider.id}`}>
        {/* Top Header Strip */}
        <div className="pro-card-header">
          <div className="pro-card-brand">
            <div className="pro-mini-logo">
              <Briefcase size={16} color="#fff" />
            </div>
            <span>v2c<strong>skillkart</strong></span>
          </div>
          <div className="pro-card-badge">
            <ShieldCheck size={14} className="pro-verified-icon" />
            <span>VERIFIED PROFESSIONAL</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="pro-card-main">
          {/* Avatar and Primary Info */}
          <div className="pro-card-top-row">
            <div className="pro-avatar-frame">
              <img
                src={
                  provider.profile_image ||
                  `https://api.dicebear.com/7.x/initials/svg?seed=${provider.full_name || provider.username}`
                }
                alt={provider.full_name}
                className="pro-avatar-img"
              />
              <span className="online-indicator" title="Available for work"></span>
            </div>

            <div className="pro-identity">
              <h2 className="pro-name">{provider.full_name}</h2>
              <div className="pro-username-chip">
                <span>@{provider.username}</span>
              </div>
              <div className="pro-rating-chip">
                <Star size={14} className="star-filled" />
                <strong>{provider.rating || '4.8'}</strong>
                <span className="pro-reviews-count">({provider.reviews_count || 12} reviews)</span>
              </div>
            </div>
          </div>

          {/* Multiple Skills Badges */}
          <div className="pro-skills-box">
            <span className="pro-label">Skills & Specializations:</span>
            <div className="pro-skills-list">
              {provider.skills_names && provider.skills_names.length > 0 ? (
                provider.skills_names.map((skillName, idx) => (
                  <span key={idx} className="pro-skill-badge">
                    <CheckCircle2 size={12} />
                    {skillName}
                  </span>
                ))
              ) : (
                <span className="pro-skill-badge">General Service</span>
              )}
            </div>
          </div>

          {/* Description / Bio */}
          {provider.about && (
            <div className="pro-about-box">
              <p className="pro-about-text">"{provider.about}"</p>
            </div>
          )}

          {/* Contact Details & Location Grid */}
          <div className="pro-contact-grid">
            <div className="pro-contact-item">
              <ShieldCheck size={15} className="contact-icon text-green" />
              <div>
                <span className="contact-label">Profile Status:</span>
                <span className="contact-value text-green">
                  Verified Professional
                </span>
              </div>
            </div>

            <div className="pro-contact-item">
              <MapPin size={15} className="contact-icon text-blue" />
              <div>
                <span className="contact-label">Location:</span>
                <span className="contact-value">
                  {provider.city ? `${provider.city}, ${provider.state || 'India'}` : 'Local Region'}
                </span>
              </div>
            </div>

            <div className="pro-contact-item">
              <Award size={15} className="contact-icon text-amber" />
              <div>
                <span className="contact-label">Experience:</span>
                <span className="contact-value">{provider.experience_years || 1}+ Years Working</span>
              </div>
            </div>

            <div className="pro-contact-item">
              <Clock size={15} className="contact-icon text-purple" />
              <div>
                <span className="contact-label">Standard Rate:</span>
                <span className="contact-value rate-value">
                  ₹{provider.hourly_rate || 299} <small>/ service</small>
                </span>
              </div>
            </div>
          </div>

          {provider.address && (
            <div className="pro-address-note">
              <strong>Address:</strong> {provider.address}
            </div>
          )}

          {/* Working Time Slots Preview */}
          <div className="pro-slots-box">
            <span className="pro-label">
              <Clock size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Available 2-Hour Working Slots:
            </span>
            <div className="pro-slots-chips">
              {(provider.available_slots && provider.available_slots.length > 0
                ? provider.available_slots
                : ['08:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '12:00 PM - 02:00 PM', '02:00 PM - 04:00 PM', '04:00 PM - 06:00 PM', '06:00 PM - 08:00 PM']
              ).slice(0, 4).map((slot, idx) => (
                <span key={idx} className="pro-slot-badge-free">
                  🟢 {slot}
                </span>
              ))}
              {(provider.available_slots?.length || 6) > 4 && (
                <span className="pro-slot-badge-more">
                  +{(provider.available_slots?.length || 6) - 4} more
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="pro-card-footer no-print">
          <div className="pro-actions-left">
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={handlePrint}
              title="Print Professional Card"
            >
              <Printer size={14} />
              <span>Print Card</span>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={handleShare}
              title="Share Card"
            >
              <Share2 size={14} />
              <span>Share</span>
            </button>
          </div>

          <div className="pro-actions-right">
            {onOpenReview && (
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => onOpenReview(provider)}
              >
                <Star size={14} />
                <span>Rate & Review</span>
              </button>
            )}

            {onHire && (
              <button
                type="button"
                className="btn btn-sm btn-primary btn-hire"
                onClick={() => onHire(provider)}
              >
                <Briefcase size={14} />
                <span>Hire Now</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
