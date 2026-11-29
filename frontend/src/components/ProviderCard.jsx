import React from 'react';
import {
  Star,
  MapPin,
  ShieldCheck,
  Award,
  CreditCard,
  Briefcase
} from 'lucide-react';

export default function ProviderCard({
  provider,
  onViewCard,
  onHire,
  onOpenReview
}) {
  return (
    <div className="provider-grid-card">
      <div className="provider-card-top">
        <div className="provider-avatar-wrap">
          <img
            src={
              provider.profile_image ||
              `https://api.dicebear.com/7.x/initials/svg?seed=${provider.full_name || provider.username}`
            }
            alt={provider.full_name}
            className="provider-avatar"
          />
          <div className="verified-badge-mini" title="Verified Provider">
            <ShieldCheck size={14} color="#fff" />
          </div>
        </div>

        <div className="provider-header-text">
          <div className="provider-name-row">
            <h3 className="provider-name">{provider.full_name}</h3>
          </div>
          <span className="provider-username">@{provider.username}</span>

          <div className="provider-rating-row">
            <div className="rating-pill">
              <Star size={13} className="star-icon" />
              <span>{provider.rating || '4.8'}</span>
            </div>
            <span className="reviews-text">({provider.reviews_count || 12} reviews)</span>
          </div>
        </div>
      </div>

      {/* Multiple Skills Badges */}
      <div className="provider-skills-container">
        {provider.skills_names && provider.skills_names.length > 0 ? (
          provider.skills_names.map((skill, index) => (
            <span key={index} className="skill-chip">
              {skill}
            </span>
          ))
        ) : (
          <span className="skill-chip">General Technician</span>
        )}
      </div>

      {/* Bio / What they do */}
      {provider.about && (
        <p className="provider-about-snippet">
          {provider.about.length > 105 ? `${provider.about.slice(0, 105)}...` : provider.about}
        </p>
      )}

      {/* Details Row: Location & Verified Status */}
      <div className="provider-meta-rows">
        <div className="provider-meta-item">
          <MapPin size={14} className="meta-icon" />
          <span>{provider.city ? `${provider.city}, ${provider.state || 'India'}` : 'Location Available'}</span>
        </div>

        <div className="provider-meta-item">
          <Award size={14} className="meta-icon" />
          <span>{provider.experience_years || 1}+ Years Experience</span>
        </div>

        <div className="provider-meta-item">
          <ShieldCheck size={14} className="meta-icon text-green" />
          <span style={{ color: '#047857', fontWeight: 600 }}>Verified Professional</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="provider-card-actions">
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => onViewCard(provider)}
        >
          <CreditCard size={14} />
          <span>Pro Card</span>
        </button>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onHire(provider)}
        >
          <Briefcase size={14} />
          <span>Hire Now</span>
        </button>
      </div>
    </div>
  );
}
