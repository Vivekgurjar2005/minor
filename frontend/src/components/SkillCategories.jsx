import React from 'react';
import {
  Hammer,
  Wrench,
  Zap,
  Paintbrush,
  HardHat,
  Utensils,
  Sparkles,
  Sparkle,
  PartyPopper,
  Cpu,
  ArrowRight
} from 'lucide-react';

const iconMap = {
  'Carpenter': Hammer,
  'Plumber': Wrench,
  'Electrician': Zap,
  'Painter': Paintbrush,
  'Labour & Helper': HardHat,
  'Caterer & Halwai': Utensils,
  'Mehndi Artist': Sparkles,
  'Cleaning Service': Sparkle,
  'Event Decorator & Tent': PartyPopper,
  'AC & Appliance Repair': Cpu,
};

export default function SkillCategories({
  skills,
  selectedCategory,
  onSelectCategory
}) {
  return (
    <section className="categories-section container">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">Top 10 Specialized Trades</span>
          <h2 className="section-title">Explore Services by Category</h2>
        </div>
        <p className="section-desc">
          Choose a job or trade below to instantly view all certified and experienced service providers in that field.
        </p>
      </div>

      <div className="categories-grid">
        {skills.map((skill) => {
          const IconComponent = iconMap[skill.name] || Wrench;
          const isSelected = selectedCategory === skill.name;

          return (
            <div
              key={skill.id || skill.name}
              className={`category-card ${isSelected ? 'category-card-active' : ''}`}
              onClick={() => onSelectCategory(skill.name)}
            >
              <div className="category-image-wrap">
                <img
                  src={skill.image || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500'}
                  alt={skill.name}
                  className="category-image"
                />
                <div className="category-overlay"></div>
                <div className="category-icon-badge">
                  <IconComponent size={20} color="#fff" />
                </div>
              </div>

              <div className="category-body">
                <h3 className="category-title">{skill.name}</h3>
                <p className="category-desc">{skill.description}</p>
                <div className="category-footer">
                  <span className="category-count">
                    {skill.providers_count || 1}+ Active Pros
                  </span>
                  <span className="category-link">
                    View Providers <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
