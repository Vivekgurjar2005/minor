import React, { useState } from 'react';
import { X, Star, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

export default function ReviewModal({
  isOpen,
  onClose,
  provider,
  currentUser,
  onSuccess
}) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [customerName, setCustomerName] = useState(currentUser?.full_name || 'Customer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen || !provider) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.addReview(provider.id, {
        customer_name: customerName.trim(),
        rating,
        comment: comment.trim()
      });
      setSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-window review-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        {success ? (
          <div className="hire-success-view">
            <CheckCircle2 size={44} className="text-green mb-2" />
            <h2>Thank You for Feedback!</h2>
            <p>Your rating and review for <strong>{provider.full_name}</strong> have been recorded.</p>
            <button className="btn btn-primary mt-3" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="modal-header-compact">
              <span className="hire-eyebrow">Rate & Review Experience</span>
              <h3>{provider.full_name}</h3>
              <p className="text-muted">Rate the quality of service provided</p>
            </div>

            {error && (
              <div className="alert-error">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form mt-2">
              <div className="rating-selector-center">
                <span className="form-label">Your Rating:</span>
                <div className="stars-input-row">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      className={`star-choice-btn ${star <= rating ? 'star-active' : ''}`}
                      onClick={() => setRating(star)}
                    >
                      <Star size={28} />
                    </button>
                  ))}
                </div>
                <span className="rating-label-display">
                  {rating === 5 && '⭐⭐⭐⭐⭐ Excellent'}
                  {rating === 4 && '⭐⭐⭐⭐ Very Good'}
                  {rating === 3 && '⭐⭐⭐ Good'}
                  {rating === 2 && '⭐⭐ Fair'}
                  {rating === 1 && '⭐ Poor'}
                </span>
              </div>

              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Feedback & Comments *</label>
                <textarea
                  rows="3"
                  required
                  placeholder="Share details of the work done, punctuality, pricing, and quality..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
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
                  {loading ? 'Submitting...' : 'Post Review'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
