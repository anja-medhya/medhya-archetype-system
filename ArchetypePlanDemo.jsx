import React, { useState } from 'react';
import ArchetypePlanDisplay from './ArchetypePlanDisplay.jsx';
import { selectArchetypePlan } from './archetype_selector.js';

const ArchetypePlanDemo = () => {
  const [selectedDemo, setSelectedDemo] = useState('wind_dominant');

  // Demo constitution examples
  const demoConstitutions = {
    wind_dominant: { 
      wind: 55, flame: 25, ground: 20,
      label: 'Wind Dominant (55%)',
      description: 'High Wind energy with scattered, anxious traits'
    },
    flame_dominant: { 
      wind: 20, flame: 60, ground: 20,
      label: 'Flame Dominant (60%)',
      description: 'High Flame energy with intense, driven traits'
    },
    ground_dominant: { 
      wind: 15, flame: 30, ground: 55,
      label: 'Ground Dominant (55%)',
      description: 'High Ground energy with steady, grounded traits'
    },
    wind_flame_mixed: { 
      wind: 42, flame: 38, ground: 20,
      label: 'Wind + Flame Mixed',
      description: 'Overextended achiever with storm energy'
    },
    flame_ground_mixed: { 
      wind: 25, flame: 40, ground: 35,
      label: 'Flame + Ground Mixed',
      description: 'Pressured stabilizer with volcano energy'
    },
    wind_ground_mixed: { 
      wind: 42, flame: 21, ground: 37,
      label: 'Wind + Ground Mixed',
      description: 'Heavy drifter with cloud energy'
    },
    tri_imbalance: { 
      wind: 34, flame: 33, ground: 33,
      label: 'Tri-imbalance',
      description: 'All three energies in disharmony'
    }
  };

  const currentConstitution = demoConstitutions[selectedDemo];
  const planData = selectArchetypePlan({
    wind: currentConstitution.wind,
    flame: currentConstitution.flame,
    ground: currentConstitution.ground
  });

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      {/* Demo Controls */}
      <div style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'white',
        padding: '16px 20px',
        borderBottom: '1px solid #e5e7eb',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ margin: '0 0 12px 0', fontSize: '18px', color: '#1f2937' }}>
          Archetype Plan Demo
        </h2>
        <div style={{ marginBottom: '12px' }}>
          <select
            value={selectedDemo}
            onChange={(e) => setSelectedDemo(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '14px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              backgroundColor: 'white'
            }}
          >
            {Object.entries(demoConstitutions).map(([key, config]) => (
              <option key={key} value={key}>
                {config.label} - {config.description}
              </option>
            ))}
          </select>
        </div>
        <div style={{ 
          fontSize: '13px', 
          color: '#6b7280',
          background: '#f9fafb',
          padding: '8px 12px',
          borderRadius: '6px'
        }}>
          Constitution: Wind {currentConstitution.wind}% • Flame {currentConstitution.flame}% • Ground {currentConstitution.ground}%
        </div>
      </div>

      {/* Plan Display */}
      <ArchetypePlanDisplay planData={planData} isPreview={true} />
    </div>
  );
};

export default ArchetypePlanDemo;