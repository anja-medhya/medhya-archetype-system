import { selectArchetypePlan, getArchetypePlan } from './archetype_selector.js';

// Example usage of the archetype selector

console.log('=== Archetype Plan Selector Examples ===\n');

// Example 1: Single Wind dominance
const windDominant = { wind: 55, flame: 25, ground: 20 };
console.log('1. Wind Dominant Constitution:', windDominant);
const windResult = selectArchetypePlan(windDominant);
console.log(`   → Selected: ${windResult.plan.name}`);
console.log(`   → Type: ${windResult.type}`);
console.log(`   → Reasoning: ${windResult.reasoning}`);
console.log(`   → Morning ritual: ${windResult.plan.day1.morning_ritual.actions[0]}\n`);

// Example 2: Mixed Wind+Flame
const windFlame = { wind: 42, flame: 38, ground: 20 };
console.log('2. Wind+Flame Mixed Constitution:', windFlame);
const windFlameResult = selectArchetypePlan(windFlame);
console.log(`   → Selected: ${windFlameResult.plan.name}`);
console.log(`   → Type: ${windFlameResult.type}`);
console.log(`   → Reasoning: ${windFlameResult.reasoning}`);
console.log(`   → Mindfulness action: ${windFlameResult.plan.day1.morning_ritual.mindfulness_action}\n`);

// Example 3: Tri-imbalance
const triBalance = { wind: 34, flame: 33, ground: 33 };
console.log('3. Tri-imbalance Constitution:', triBalance);
const triResult = selectArchetypePlan(triBalance);
console.log(`   → Selected: ${triResult.plan.name}`);
console.log(`   → Type: ${triResult.type}`);
console.log(`   → Reasoning: ${triResult.reasoning}`);
console.log(`   → Description: ${triResult.plan.description}\n`);

// Example 4: Using the helper function to get just the plan
console.log('4. Getting just the plan (without metadata):');
const simplePlan = getArchetypePlan({ wind: 30, flame: 50, ground: 20 });
console.log(`   → Plan Name: ${simplePlan.name}`);
console.log(`   → Breakfast options: ${simplePlan.day1.breakfast.actions.length} options`);
console.log(`   → First breakfast option: ${simplePlan.day1.breakfast.actions[0]}\n`);

// Example 5: Edge case - exactly at thresholds
console.log('5. Edge Cases:');

// Exactly 45% (should be mixed, not single)
const edge45 = { wind: 45, flame: 30, ground: 25 };
const edge45Result = selectArchetypePlan(edge45);
console.log(`   45% Wind: ${edge45Result.type} → ${edge45Result.archetype}`);

// Just over 45% (should be single)
const over45 = { wind: 46, flame: 30, ground: 24 };
const over45Result = selectArchetypePlan(over45);
console.log(`   46% Wind: ${over45Result.type} → ${over45Result.archetype}`);

// Exactly 15% difference (should be mixed)
const edge15 = { wind: 40, flame: 25, ground: 35 };
const edge15Result = selectArchetypePlan(edge15);
console.log(`   15% diff: ${edge15Result.type} → ${edge15Result.archetype}`);

// Just over 15% difference (should be single)
const over15 = { wind: 41, flame: 25, ground: 34 };
const over15Result = selectArchetypePlan(over15);
console.log(`   16% diff: ${over15Result.type} → ${over15Result.archetype}\n`);

// Example 6: All possible mixed combinations
console.log('6. All Mixed Archetype Combinations:');
const windFlameEx = { wind: 40, flame: 35, ground: 25 };
const flameGroundEx = { wind: 25, flame: 40, ground: 35 };
const windGroundEx = { wind: 42, flame: 21, ground: 37 };

console.log(`   Wind+Flame: ${selectArchetypePlan(windFlameEx).archetype}`);
console.log(`   Flame+Ground: ${selectArchetypePlan(flameGroundEx).archetype}`);
console.log(`   Wind+Ground: ${selectArchetypePlan(windGroundEx).archetype}\n`);

// Example 7: Detailed plan structure
console.log('7. Complete Day 1 Plan Structure for Wind Dominant:');
const detailedPlan = getArchetypePlan({ wind: 50, flame: 25, ground: 25 });
console.log(JSON.stringify(detailedPlan.day1, null, 2));

// Example error handling
console.log('\n8. Error Handling Examples:');
try {
  selectArchetypePlan({ wind: 50, flame: 30 });
} catch (error) {
  console.log(`   Missing percentage error: ${error.message}`);
}

try {
  selectArchetypePlan({ wind: 50, flame: 30, ground: 30 });
} catch (error) {
  console.log(`   Invalid sum error: ${error.message}`);
}