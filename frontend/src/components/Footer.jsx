import React from 'react';
import { Briefcase, Heart, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ onSelectCategory, onOpenAuth }) {
  const topServices = [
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

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col brand-col">
          <div className="footer-brand">
            <div className="brand-logo-icon">
              <Briefcase size={22} color="#fff" />
            </div>
            <span className="brand-title">v2c<span className="highlight">skillkart</span></span>
          </div>
          <p className="footer-tagline">
            SkillKart connects skilled local craftsmen and service professionals with clients who need quality on-demand services.
          </p>
          <div className="footer-contact-info">
            <div className="contact-row">
              <Mail size={15} />
              <span>support@v2cskillkart.com</span>
            </div>
            <div className="contact-row">
              <Phone size={15} />
              <span>+91 98260 00000 (Helpline)</span>
            </div>
            <div className="contact-row">
              <MapPin size={15} />
              <span>Madhya Pradesh, India</span>
            </div>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Top 10 Skilled Trades</h4>
          <ul className="footer-links-list">
            {topServices.map((sk) => (
              <li key={sk}>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onSelectCategory(sk)}
                >
                  {sk}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">For Service Providers</h4>
          <ul className="footer-links-list">
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => onOpenAuth('register', 'service_provider')}
              >
                Create Professional Card
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => onOpenAuth('login')}
              >
                Provider Login
              </button>
            </li>
            <li>
              <span className="footer-text-badge">
                <ShieldCheck size={14} /> Free Verified Digital Pro Card
              </span>
            </li>
          </ul>

          <h4 className="footer-col-title mt-3">Help & Feedback</h4>
          <p className="footer-small-desc">
            Encountered any issue or have ideas to improve v2cskillkart? We are dedicated to empowering local blue-collar workers.
          </p>
        </div>
      </div>

      <div className="footer-bottom container">
        <p className="copyright-text">
          &copy; {new Date().getFullYear()} <strong>v2cskillkart</strong> &bull; All Rights Reserved. Built with React & Django.
        </p>
        <div className="footer-sub-links">
          <span>Safe & Secure Platform</span>
          <span>&bull;</span>
          <span>Verified Local Karigars</span>
        </div>
      </div>
    </footer>
  );
}
