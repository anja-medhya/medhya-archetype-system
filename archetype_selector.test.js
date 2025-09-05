import { selectArchetypePlan, getArchetypePlan } from './archetype_selector.js';

// Test cases for archetype selection logic
const testCases = [
  // Single archetype dominance (>45%)
  {
    name: 'Wind dominance >45%',
    constitution: { wind: 50, flame: 25, ground: 25 },
    expected: { type: 'single', archetype: 'wind' }
  },
  {
    name: 'Flame dominance >45%',
    constitution: { wind: 20, flame: 60, ground: 20 },
    expected: { type: 'single', archetype: 'flame' }
  },
  {
    name: 'Ground dominance >45%',
    constitution: { wind: 15, flame: 35, ground: 50 },
    expected: { type: 'single', archetype: 'ground' }
  },

  // Mixed archetypes (two within 15% difference)
  {
    name: 'Wind+Flame mixed (5% difference)',
    constitution: { wind: 45, flame: 40, ground: 15 },
    expected: { type: 'mixed', archetype: 'wind_flame' }
  },
  {
    name: 'Flame+Ground mixed (10% difference)',
    constitution: { wind: 20, flame: 45, ground: 35 },
    expected: { type: 'mixed', archetype: 'flame_ground' }
  },
  {
    name: 'Wind+Ground mixed (15% difference)',
    constitution: { wind: 42, flame: 21, ground: 37 },
    expected: { type: 'mixed', archetype: 'wind_ground' }
  },

  // Tri-imbalance (all three within 10%)
  {
    name: 'Tri-imbalance (10% range)',
    constitution: { wind: 35, flame: 33, ground: 32 },
    expected: { type: 'tri_imbalance', archetype: 'tri_imbalance' }
  },
  {
    name: 'Tri-imbalance (5% range)',
    constitution: { wind: 34, flame: 33, ground: 33 },
    expected: { type: 'tri_imbalance', archetype: 'tri_imbalance' }
  },

  // Edge cases
  {
    name: 'Exactly 45% dominance (should be mixed)',
    constitution: { wind: 45, flame: 30, ground: 25 },
    expected: { type: 'mixed', archetype: 'wind_flame' }
  },
  {
    name: 'Exactly 15% difference for mixed',
    constitution: { wind: 45, flame: 30, ground: 25 },
    expected: { type: 'mixed', archetype: 'wind_flame' }
  },
  {
    name: 'Just over 15% difference (16%)',
    constitution: { wind: 46, flame: 30, ground: 24 },
    expected: { type: 'single', archetype: 'wind' }
  }
];

// Run tests
function runTests() {
  console.log('Running Archetype Selector Tests...\n');
  
  let passed = 0;
  let failed = 0;

  testCases.forEach((testCase, index) => {
    try {
      const result = selectArchetypePlan(testCase.constitution);
      
      const typeMatch = result.type === testCase.expected.type;
      const archetypeMatch = result.archetype === testCase.expected.archetype;
      
      if (typeMatch && archetypeMatch) {
        console.log(`✅ Test ${index + 1}: ${testCase.name}`);
        console.log(`   Result: ${result.type} - ${result.archetype}`);
        console.log(`   Reasoning: ${result.reasoning}\n`);
        passed++;
      } else {
        console.log(`❌ Test ${index + 1}: ${testCase.name}`);
        console.log(`   Expected: ${testCase.expected.type} - ${testCase.expected.archetype}`);
        console.log(`   Got: ${result.type} - ${result.archetype}`);
        console.log(`   Reasoning: ${result.reasoning}\n`);
        failed++;
      }
    } catch (error) {
      console.log(`❌ Test ${index + 1}: ${testCase.name}`);
      console.log(`   Error: ${error.message}\n`);
      failed++;
    }
  });

  // Test error cases
  console.log('Testing error cases...\n');
  
  // Invalid input
  try {
    selectArchetypePlan({ wind: 50, flame: 30 });
    console.log('❌ Should throw error for missing ground percentage');
    failed++;
  } catch (error) {
    console.log('✅ Correctly throws error for missing percentage');
    passed++;
  }

  // Invalid sum
  try {
    selectArchetypePlan({ wind: 50, flame: 30, ground: 30 });
    console.log('❌ Should throw error for invalid sum');
    failed++;
  } catch (error) {
    console.log('✅ Correctly throws error for invalid sum');
    passed++;
  }

  console.log(`\nTest Results: ${passed} passed, ${failed} failed`);
  
  if (failed === 0) {
    console.log('🎉 All tests passed!');
  } else {
    console.log('⚠️  Some tests failed. Review the logic.');
  }
}

// Example usage demonstrations
function demonstrateUsage() {
  console.log('\n--- Usage Examples ---\n');

  const examples = [
    { wind: 60, flame: 25, ground: 15 },
    { wind: 40, flame: 35, ground: 25 },
    { wind: 34, flame: 33, ground: 33 }
  ];

  examples.forEach((constitution, index) => {
    console.log(`Example ${index + 1}:`, constitution);
    const result = selectArchetypePlan(constitution);
    console.log(`→ Plan: ${result.plan.name}`);
    console.log(`→ Type: ${result.type}`);
    console.log(`→ Reasoning: ${result.reasoning}\n`);
  });
}

// Export for use in other files or run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runTests();
  demonstrateUsage();
}

export { runTests, demonstrateUsage };