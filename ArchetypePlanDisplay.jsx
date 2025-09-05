import React from 'react';
import './ArchetypePlanDisplay.css';

const ArchetypePlanDisplay = ({ planData, isPreview = true }) => {
  if (!planData || !planData.plan) {
    return (
      <div className="archetype-error">
        <p>No plan data available</p>
      </div>
    );
  }

  const { type, archetype, plan, reasoning } = planData;
  const dayPlan = plan.day1;

  // Get archetype theme colors
  const getArchetypeTheme = (archetypeKey) => {
    const themes = {
      wind: { primary: '#3B82F6', secondary: '#93C5FD', gradient: 'from-blue-400 to-blue-600' },
      flame: { primary: '#F97316', secondary: '#FDBA74', gradient: 'from-orange-400 to-orange-600' },
      ground: { primary: '#16A34A', secondary: '#86EFAC', gradient: 'from-green-400 to-green-600' },
      wind_flame: { primary: '#F97316', secondary: '#3B82F6', gradient: 'from-blue-400 via-purple-500 to-orange-500' },
      flame_ground: { primary: '#F97316', secondary: '#16A34A', gradient: 'from-orange-400 via-yellow-500 to-green-500' },
      wind_ground: { primary: '#3B82F6', secondary: '#16A34A', gradient: 'from-blue-400 via-teal-500 to-green-500' },
      tri_imbalance: { primary: '#8B5CF6', secondary: '#C4B5FD', gradient: 'from-blue-400 via-purple-500 via-orange-400 to-green-500' }
    };
    return themes[archetypeKey] || themes.wind;
  };

  const theme = getArchetypeTheme(archetype);

  // Get theme class for container
  const getThemeClass = (archetypeKey) => {
    if (archetypeKey === 'wind') return 'wind-theme';
    if (archetypeKey === 'flame') return 'flame-theme';
    if (archetypeKey === 'ground') return 'ground-theme';
    if (archetypeKey === 'tri_imbalance') return 'tri-theme';
    return 'mixed-theme'; // for all mixed types
  };

  const themeClass = getThemeClass(archetype);

  // Section icons mapping
  const sectionIcons = {
    morning_ritual: '🌅',
    breakfast: '🍽️',
    midday_reset: '☀️',
    lunch: '🥗',
    afternoon_support: '🍵',
    dinner: '🌙',
    evening_ritual: '✨'
  };

  // Section display names
  const sectionNames = {
    morning_ritual: 'Morning Ritual',
    breakfast: 'Breakfast',
    midday_reset: 'Midday Reset',
    lunch: 'Lunch', 
    afternoon_support: 'Afternoon Support',
    dinner: 'Dinner',
    evening_ritual: 'Evening Ritual'
  };

  const renderSection = (sectionKey, sectionData) => {
    if (!sectionData) return null;

    return (
      <div key={sectionKey} className="plan-section">
        <div className="section-header">
          <span className="section-icon">{sectionIcons[sectionKey]}</span>
          <h3 className="section-title">{sectionNames[sectionKey]}</h3>
        </div>
        
        <div className="section-content">
          {sectionData.actions && (
            <div className="actions-list">
              {sectionData.actions.map((action, index) => (
                <div key={index} className="action-item">
                  <span className="action-bullet">•</span>
                  <span className="action-text">{action}</span>
                </div>
              ))}
            </div>
          )}
          
          {sectionData.mindfulness_action && (
            <div className="mindfulness-action">
              <div className="mindfulness-header">
                <span className="mindfulness-icon">🧘</span>
                <span className="mindfulness-label">Mindfulness</span>
              </div>
              <p className="mindfulness-text">{sectionData.mindfulness_action}</p>
            </div>
          )}
          
          {sectionData.coaching_note && (
            <div className="coaching-note">
              <div className="coaching-header">
                <span className="coaching-icon">💡</span>
                <span className="coaching-label">Coach's Note</span>
              </div>
              <p className="coaching-text">{sectionData.coaching_note}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`archetype-plan-container ${themeClass}`}>
      {/* Preview Banner */}
      {isPreview && (
        <div className="preview-banner">
          <span className="preview-icon">👁️</span>
          <span className="preview-text">This is your free preview</span>
        </div>
      )}

      {/* Archetype Header */}
      <div className={`archetype-header bg-gradient-to-r ${theme.gradient}`}>
        <div className="header-content">
          <h1 className="archetype-name">{plan.name}</h1>
          <p className="archetype-description">{plan.description}</p>
          <div className="selection-reasoning">
            <span className="reasoning-icon">🎯</span>
            <span className="reasoning-text">{reasoning}</span>
          </div>
        </div>
        <div className="header-decoration">
          <div className="archetype-symbol">
            {type === 'single' && archetype === 'wind' && '🌬️'}
            {type === 'single' && archetype === 'flame' && '🔥'}
            {type === 'single' && archetype === 'ground' && '🌍'}
            {type === 'mixed' && '⚡'}
            {type === 'tri_imbalance' && '🌪️'}
          </div>
        </div>
      </div>

      {/* Day 1 Plan */}
      <div className="plan-content">
        <div className="day-header">
          <h2 className="day-title">Day 1 Plan</h2>
          <p className="day-subtitle">Your personalized daily routine</p>
        </div>

        <div className="sections-container">
          {Object.entries(dayPlan).map(([sectionKey, sectionData]) => 
            renderSection(sectionKey, sectionData)
          )}
        </div>
      </div>

      {/* Upgrade Call-to-Action */}
      {isPreview && (
        <div className="upgrade-cta">
          <div className="cta-content">
            <div className="cta-header">
              <h3 className="cta-title">Unlock Your Complete Journey</h3>
              <p className="cta-subtitle">Get 30 days of personalized plans + progress tracking</p>
            </div>
            
            <div className="cta-features">
              <div className="cta-feature">
                <span className="feature-icon">📅</span>
                <span className="feature-text">30-day progressive plan</span>
              </div>
              <div className="cta-feature">
                <span className="feature-icon">📊</span>
                <span className="feature-text">Daily progress tracking</span>
              </div>
              <div className="cta-feature">
                <span className="feature-icon">🎯</span>
                <span className="feature-text">Personalized adjustments</span>
              </div>
              <div className="cta-feature">
                <span className="feature-icon">💬</span>
                <span className="feature-text">Coach guidance</span>
              </div>
            </div>
            
            <button className={`upgrade-button bg-gradient-to-r ${theme.gradient}`}>
              <span className="button-text">Unlock Full Plan</span>
              <span className="button-icon">🚀</span>
            </button>
            
            <p className="cta-guarantee">7-day free trial • Cancel anytime</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArchetypePlanDisplay;