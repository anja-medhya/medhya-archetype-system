import archetypePlans from './archetype_plans.js';

/**
 * Determines which archetype plan to show based on constitution percentages
 * @param {Object} constitution - Object with wind, flame, ground percentages
 * @param {number} constitution.wind - Wind percentage (0-100)
 * @param {number} constitution.flame - Flame percentage (0-100)
 * @param {number} constitution.ground - Ground percentage (0-100)
 * @returns {Object} The selected archetype plan
 */
export function selectArchetypePlan(constitution) {
  const { wind, flame, ground } = constitution;
  
  // Validate input
  if (!wind || !flame || !ground) {
    throw new Error('Constitution must include wind, flame, and ground percentages');
  }
  
  if (Math.abs((wind + flame + ground) - 100) > 1) {
    throw new Error('Constitution percentages must sum to approximately 100');
  }

  // Sort percentages to identify dominant and secondary archetypes
  const archetypes = [
    { name: 'wind', value: wind },
    { name: 'flame', value: flame },
    { name: 'ground', value: ground }
  ].sort((a, b) => b.value - a.value);

  const [dominant, secondary, tertiary] = archetypes;

  // Check for single archetype dominance (>45%)
  if (dominant.value > 45) {
    return {
      type: 'single',
      archetype: dominant.name,
      plan: archetypePlans[dominant.name],
      reasoning: `${dominant.name} dominance at ${dominant.value}%`
    };
  }

  // Check for tri-imbalance (all three within 10% of each other)
  const maxDifference = dominant.value - tertiary.value;
  if (maxDifference <= 10) {
    return {
      type: 'tri_imbalance',
      archetype: 'tri_imbalance',
      plan: archetypePlans.tri_imbalance,
      reasoning: `All archetypes within 10% range (${tertiary.value}%-${dominant.value}%)`
    };
  }

  // Check for mixed archetype (two within 15% difference)
  const topTwoDifference = dominant.value - secondary.value;
  if (topTwoDifference <= 15) {
    const mixedKey = getMixedArchetypeKey(dominant.name, secondary.name);
    return {
      type: 'mixed',
      archetype: mixedKey,
      plan: archetypePlans[mixedKey],
      reasoning: `${dominant.name} (${dominant.value}%) and ${secondary.name} (${secondary.value}%) within 15% difference`
    };
  }

  // Default to single dominant archetype if no other conditions met
  return {
    type: 'single',
    archetype: dominant.name,
    plan: archetypePlans[dominant.name],
    reasoning: `Default to dominant ${dominant.name} at ${dominant.value}%`
  };
}

/**
 * Gets the correct mixed archetype key for two archetypes
 * @param {string} archetype1 - First archetype name
 * @param {string} archetype2 - Second archetype name
 * @returns {string} The mixed archetype key
 */
function getMixedArchetypeKey(archetype1, archetype2) {
  const sorted = [archetype1, archetype2].sort();
  
  if (sorted[0] === 'flame' && sorted[1] === 'ground') {
    return 'flame_ground';
  }
  if (sorted[0] === 'flame' && sorted[1] === 'wind') {
    return 'wind_flame';
  }
  if (sorted[0] === 'ground' && sorted[1] === 'wind') {
    return 'wind_ground';
  }
  
  throw new Error(`Invalid archetype combination: ${archetype1}, ${archetype2}`);
}

/**
 * Helper function to get just the plan without metadata
 * @param {Object} constitution - Constitution percentages
 * @returns {Object} The archetype plan
 */
export function getArchetypePlan(constitution) {
  return selectArchetypePlan(constitution).plan;
}

export default { selectArchetypePlan, getArchetypePlan };