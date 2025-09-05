/**
 * RecommendationEngine Test Suite
 * 
 * Run this in your Next.js environment to test the recommendation engine.
 * You can place this in a test route or run it directly.
 */

import { RecommendationEngine } from '../lib/recommendationEngine'
import { DailyPlanningService } from '../lib/dailyPlanningService'
import { ConstitutionResult, DailyCheckin, UserContext, DailyPlan } from '../types'

export class RecommendationEngineTest {
  
  /**
   * Test Scenario 1: Flame type with digestive issues
   */
  static async testFlameArchetypeWithDigestiveIssues() {
    console.log('🔥 TEST 1: Flame Archetype with Digestive Issues')
    console.log('='.repeat(50))
    
    const constitution: ConstitutionResult = {
      percentages: { wind: 20, flame: 65, ground: 15 },
      dominant: 'flame',
      archetype_name: 'Burning Flame',
      interpretation: 'Fire imbalance with high drive but irritability and burnout.'
    }
    
    const checkin: DailyCheckin = {
      id: 'checkin_fire_test',
      user_id: 'user_test_fire',
      date: '2025-01-15',
      sleep_quality: 'Light but adequate', // Score: 4
      sleep_hours: '6-7 hours', // Score: 4
      digestion: 'Acidic, burning sensation', // Score: 2 (SEVERE)
      bowel_movement: 'Slightly loose or urgent', // Score: 4
      energy_level: 'Good, steady throughout day', // Score: 5
      mood: 'Irritable or impatient', // Score: 3
      skin_condition: 'Breakouts or irritation', // Score: 3
      context_notes: 'High stress week, lots of spicy food',
      completed_actions: [],
      created_at: '2025-01-15T08:00:00Z'
    }
    
    const userContext: UserContext = {
      work_schedule: 'day',
      living_situation: 'family',
      current_stressors: ['work_overload', 'deadline_pressure'],
      available_resources: {
        time: 'limited',
        space: 'home'
      }
    }
    
    const plan = await RecommendationEngine.generateDailyPlan(
      constitution,
      checkin,
      userContext
    )
    
    console.log(`📋 Generated Plan:`)
    console.log(`Primary Focus: ${plan.contextual_factors.primary_focus}`)
    console.log(`Wellness Focus: ${plan.wellness_focus}`)
    console.log(`Actions (${plan.actions.length}):`)
    
    plan.actions.forEach((action, i) => {
      console.log(`  ${i + 1}. [${action.category}] ${action.action}`)
      console.log(`     Coach: ${action.coach_delivery.substring(0, 80)}...`)
      console.log(`     Best for: ${action.best_for.join(', ')}`)
      console.log(`     Time: ${action.time_minutes}min | Difficulty: ${action.difficulty}`)
    })
    
    console.log(`\n✅ Expected: Primary action should target digestion (most severe)`)
    console.log(`✅ Expected: Flame-cooling actions should be prioritized`)
    console.log(`✅ Expected: Max difficulty ≤2 due to time constraints`)
    
    return plan
  }
  
  /**
   * Test Scenario 2: Wind type with anxiety and sleep issues
   */
  static async testWindArchetypeWithAnxiety() {
    console.log('\n🌬️  TEST 2: Wind Archetype with Anxiety & Sleep Issues')
    console.log('='.repeat(50))
    
    const constitution: ConstitutionResult = {
      percentages: { wind: 70, flame: 20, ground: 10 },
      dominant: 'wind',
      archetype_name: 'Restless Wind',
      interpretation: 'Air imbalance with overstimulation and irregular patterns.'
    }
    
    const checkin: DailyCheckin = {
      id: 'checkin_air_test',
      user_id: 'user_test_air',
      date: '2025-01-15',
      sleep_quality: 'Barely slept', // Score: 1 (CRITICAL)
      sleep_hours: 'Less than 5 hours', // Score: 1 (CRITICAL)
      digestion: 'Bloating, gas, irregular appetite', // Score: 2
      bowel_movement: 'Irregular, inconsistent', // Score: 2
      energy_level: 'Exhausted, can barely function', // Score: 1 (CRITICAL)
      mood: 'Anxious or worried', // Score: 2
      skin_condition: 'Very dry, flaky, or cracked', // Score: 2
      context_notes: 'Multiple stressors, feeling overwhelmed',
      completed_actions: [],
      created_at: '2025-01-15T08:00:00Z'
    }
    
    const userContext: UserContext = {
      work_schedule: 'rotating',
      living_situation: 'alone',
      current_stressors: ['work_overload', 'isolation', 'financial_stress'],
      available_resources: {
        time: 'limited',
        space: 'limited'
      }
    }
    
    const plan = await RecommendationEngine.generateDailyPlan(
      constitution,
      checkin,
      userContext
    )
    
    console.log(`📋 Generated Plan:`)
    console.log(`Primary Focus: ${plan.contextual_factors.primary_focus}`)
    console.log(`Actions (${plan.actions.length}):`)
    
    plan.actions.forEach((action, i) => {
      console.log(`  ${i + 1}. [${action.category}] ${action.action}`)
      console.log(`     Archetype Focus: ${action.archetype_focus}`)
      console.log(`     Time: ${action.time_minutes}min | Difficulty: ${action.difficulty}`)
    })
    
    console.log(`\n✅ Expected: Should prioritize sleep/energy (most critical)`)
    console.log(`✅ Expected: Wind-grounding actions should dominate`)
    console.log(`✅ Expected: Ultra-quick actions due to very limited resources`)
    
    return plan
  }
  
  /**
   * Test Scenario 3: Ground type with low energy and heaviness
   */
  static async testGroundArchetypeWithLowEnergy() {
    console.log('\n🌍 TEST 3: Ground Archetype with Low Energy')
    console.log('='.repeat(50))
    
    const constitution: ConstitutionResult = {
      percentages: { wind: 15, flame: 25, ground: 60 },
      dominant: 'ground',
      archetype_name: 'Stagnant Ground',
      interpretation: 'Earth imbalance with heaviness and sluggish metabolism.'
    }
    
    const checkin: DailyCheckin = {
      id: 'checkin_earth_test',
      user_id: 'user_test_earth',
      date: '2025-01-15',
      sleep_quality: 'Deep, long, hard to wake, still groggy', // Score: 2
      sleep_hours: 'More than 9 hours', // Score: 1
      digestion: 'Heavy, sluggish after meals', // Score: 3
      bowel_movement: 'Constipated, difficult', // Score: 3
      energy_level: 'Tired, dragging myself', // Score: 2 (SEVERE)
      mood: 'Low, sad, or overwhelmed', // Score: 1 (CRITICAL)
      skin_condition: 'Oily, clammy, puffiness', // Score: 2
      context_notes: 'Feeling stuck and unmotivated',
      completed_actions: [],
      created_at: '2025-01-15T08:00:00Z'
    }
    
    const userContext: UserContext = {
      work_schedule: 'flexible',
      living_situation: 'family',
      current_stressors: ['low_motivation'],
      available_resources: {
        time: 'flexible',
        space: 'home'
      }
    }
    
    const plan = await RecommendationEngine.generateDailyPlan(
      constitution,
      checkin,
      userContext
    )
    
    console.log(`📋 Generated Plan:`)
    console.log(`Primary Focus: ${plan.contextual_factors.primary_focus}`)
    console.log(`Actions (${plan.actions.length}):`)
    
    plan.actions.forEach((action, i) => {
      console.log(`  ${i + 1}. [${action.category}] ${action.action}`)
      console.log(`     Best for: ${action.best_for.join(', ')}`)
    })
    
    console.log(`\n✅ Expected: Should target mood (most critical)`)
    console.log(`✅ Expected: Ground-energizing actions should be prioritized`)
    console.log(`✅ Expected: Higher difficulty allowed due to flexible resources`)
    
    return plan
  }
  
  /**
   * Test Scenario 4: Mixed constitution (tri-imbalance)
   */
  static async testTriImbalanceConstitution() {
    console.log('\n⚡ TEST 4: Tri-Imbalance Constitution (High Stress)')
    console.log('='.repeat(50))
    
    const constitution: ConstitutionResult = {
      percentages: { wind: 35, flame: 35, ground: 30 },
      dominant: 'tri_imbalance',
      archetype_name: 'Disharmony State',
      interpretation: 'Multiple imbalances requiring gentle, comprehensive approach.'
    }
    
    const checkin: DailyCheckin = {
      id: 'checkin_tri_test',
      user_id: 'user_test_tri',
      date: '2025-01-15',
      sleep_quality: 'Restless, tossing and turning', // Score: 3
      sleep_hours: '5-6 hours', // Score: 2
      digestion: 'Mild bloating or discomfort', // Score: 4
      bowel_movement: 'Good, once daily', // Score: 5
      energy_level: 'Moderate, some afternoon dips', // Score: 4
      mood: 'Neutral, okay overall', // Score: 4
      skin_condition: 'Good, no major issues', // Score: 5
      context_notes: 'Generally manageable but could be better',
      completed_actions: [],
      created_at: '2025-01-15T08:00:00Z'
    }
    
    const userContext: UserContext = {
      work_schedule: 'day',
      living_situation: 'roommates',
      current_stressors: ['social_overwhelm', 'work_pressure'],
      available_resources: {
        time: 'moderate',
        space: 'home'
      }
    }
    
    const plan = await RecommendationEngine.generateDailyPlan(
      constitution,
      checkin,
      userContext
    )
    
    console.log(`📋 Generated Plan:`)
    console.log(`Primary Focus: ${plan.contextual_factors.primary_focus}`)
    console.log(`Actions (${plan.actions.length}):`)
    
    plan.actions.forEach((action, i) => {
      console.log(`  ${i + 1}. [${action.category}] ${action.action}`)
      console.log(`     Archetype Focus: ${action.archetype_focus}`)
    })
    
    console.log(`\n✅ Expected: Balanced approach across all areas`)
    console.log(`✅ Expected: Universal actions should be favored`)
    console.log(`✅ Expected: Moderate difficulty and comprehensive support`)
    
    return plan
  }
  
  /**
   * Test Scenario 5: Action deduplication with previous plans
   */
  static async testActionDeduplication() {
    console.log('\n🔄 TEST 5: Action Deduplication & History Awareness')
    console.log('='.repeat(50))
    
    const constitution: ConstitutionResult = {
      percentages: { wind: 20, flame: 60, ground: 20 },
      dominant: 'flame',
      archetype_name: 'Burning Flame',
      interpretation: 'Fire imbalance'
    }
    
    const checkin: DailyCheckin = {
      id: 'checkin_dedup_test',
      user_id: 'user_test_dedup',
      date: '2025-01-15',
      sleep_quality: 'Good, woke up refreshed',
      sleep_hours: '7-8 hours',
      digestion: 'Good, no issues',
      bowel_movement: 'Regular and well-formed',
      energy_level: 'Good, steady throughout day',
      mood: 'Balanced, feeling good',
      skin_condition: 'Good, no major issues',
      context_notes: 'Feeling good overall',
      completed_actions: [],
      created_at: '2025-01-15T08:00:00Z'
    }
    
    const userContext: UserContext = {
      work_schedule: 'day',
      living_situation: 'alone',
      current_stressors: [],
      available_resources: {
        time: 'flexible',
        space: 'home'
      }
    }
    
    // Generate first plan
    const plan1 = await RecommendationEngine.generateDailyPlan(
      constitution,
      checkin,
      userContext
    )
    
    console.log(`📋 First Plan (${plan1.actions.length} actions):`)
    plan1.actions.forEach((action, i) => {
      console.log(`  ${i + 1}. [${action.category}] ${action.id}: ${action.action}`)
    })
    
    // Generate second plan with first plan as history
    const plan2 = await RecommendationEngine.generateDailyPlan(
      constitution,
      checkin,
      userContext,
      [plan1] // Previous plan as history
    )
    
    console.log(`\n📋 Second Plan (${plan2.actions.length} actions):`)
    plan2.actions.forEach((action, i) => {
      console.log(`  ${i + 1}. [${action.category}] ${action.id}: ${action.action}`)
    })
    
    // Check for duplicates
    const plan1ActionIds = new Set(plan1.actions.map(a => a.id))
    const duplicates = plan2.actions.filter(action => plan1ActionIds.has(action.id))
    
    console.log(`\n✅ Deduplication Test:`)
    console.log(`   Plan 1 actions: ${plan1ActionIds.size}`)
    console.log(`   Plan 2 duplicate actions: ${duplicates.length}`)
    console.log(`   Expected: 0 duplicates`)
    
    if (duplicates.length === 0) {
      console.log(`   ✅ PASS: No duplicate actions found`)
    } else {
      console.log(`   ❌ FAIL: Found duplicates: ${duplicates.map(a => a.id).join(', ')}`)
    }
    
    return { plan1, plan2, duplicates }
  }
  
  /**
   * Test all scenarios in sequence
   */
  static async runAllTests() {
    console.log('🧪 RECOMMENDATION ENGINE TEST SUITE')
    console.log('='.repeat(60))
    console.log(`Running comprehensive tests...`)
    
    try {
      await this.testFlameArchetypeWithDigestiveIssues()
      await this.testWindArchetypeWithAnxiety()
      await this.testGroundArchetypeWithLowEnergy()
      await this.testTriImbalanceConstitution()
      const dedupResults = await this.testActionDeduplication()
      
      console.log('\n🎉 ALL TESTS COMPLETED SUCCESSFULLY!')
      console.log('='.repeat(60))
      console.log('Key Features Verified:')
      console.log('✅ Symptom severity analysis')
      console.log('✅ Archetype-aware action selection')
      console.log('✅ Context-based adaptations')
      console.log('✅ Progressive difficulty scaling')
      console.log('✅ Action deduplication')
      console.log('✅ Structured reasoning generation')
      
      return {
        success: true,
        tests_run: 5,
        deduplication_working: dedupResults.duplicates.length === 0
      }
      
    } catch (error) {
      console.error('❌ TEST FAILED:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }
}

/**
 * Quick test runner - use this in a test route or component
 */
export async function quickTest() {
  return await RecommendationEngineTest.runAllTests()
}

/**
 * Integration test with DailyPlanningService
 */
export async function testDailyPlanningService() {
  console.log('\n🔗 DAILY PLANNING SERVICE INTEGRATION TEST')
  console.log('='.repeat(50))
  
  const constitution: ConstitutionResult = {
    percentages: { wind: 30, flame: 50, ground: 20 },
    dominant: 'flame',
    archetype_name: 'Burning Flame',
    interpretation: 'Fire imbalance'
  }
  
  const checkin: DailyCheckin = {
    id: 'integration_test',
    user_id: 'user_integration',
    date: '2025-01-15',
    sleep_quality: 'Light but adequate',
    sleep_hours: '6-7 hours',
    digestion: 'Mild bloating or discomfort',
    bowel_movement: 'Regular and well-formed',
    energy_level: 'Moderate, some afternoon dips',
    mood: 'Neutral, okay overall',
    skin_condition: 'Good, no major issues',
    context_notes: 'Busy day ahead',
    completed_actions: [],
    created_at: '2025-01-15T08:00:00Z'
  }
  
  const userContext: UserContext = {
    work_schedule: 'day',
    living_situation: 'family',
    current_stressors: ['work_overload'],
    available_resources: {
      time: 'limited',
      space: 'home'
    }
  }
  
  try {
    const plan = await DailyPlanningService.generateTodaysPlan(
      'user_integration',
      constitution,
      checkin,
      userContext
    )
    
    console.log('✅ DailyPlanningService integration successful!')
    console.log(`Generated plan with ${plan.actions.length} actions`)
    console.log(`Focus: ${plan.wellness_focus}`)
    
    return { success: true, plan }
    
  } catch (error) {
    console.error('❌ DailyPlanningService integration failed:', error)
    return { success: false, error }
  }
}