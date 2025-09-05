import { RecommendationEngine } from './recommendationEngine'
import { ConstitutionResult, DailyCheckin, UserContext, DailyPlan } from '@/types'

/**
 * Daily Planning Service - Integrates RecommendationEngine with user data
 * This service handles the practical application of the recommendation engine
 */
export class DailyPlanningService {
  /**
   * Generate today's personalized wellness plan
   */
  static async generateTodaysPlan(
    userId: string,
    constitution: ConstitutionResult,
    todaysCheckin: DailyCheckin,
    userContext: UserContext,
    recentPlans: DailyPlan[] = []
  ): Promise<DailyPlan> {
    try {
      const plan = await RecommendationEngine.generateDailyPlan(
        constitution,
        todaysCheckin,
        userContext,
        recentPlans
      )
      
      // Add any additional service-level logic here
      // e.g., logging, analytics, user preferences
      
      return plan
    } catch (error) {
      console.error('Error generating daily plan:', error)
      
      // Return fallback plan in case of errors
      return this.getFallbackPlan(userId, todaysCheckin.date, constitution)
    }
  }

  /**
   * Update plan based on user feedback
   */
  static async updatePlanBasedOnFeedback(
    currentPlan: DailyPlan,
    completedActions: string[],
    feedback: 'too_easy' | 'too_hard' | 'not_helpful' | 'perfect'
  ): Promise<DailyPlan> {
    // This would typically update user preferences and generate new recommendations
    // For now, we'll return the current plan with completed actions marked
    
    const updatedActions = currentPlan.actions.map(action => ({
      ...action,
      completed: completedActions.includes(action.id)
    }))
    
    return {
      ...currentPlan,
      actions: updatedActions as any
    }
  }

  /**
   * Get insights about plan effectiveness
   */
  static analyzePlanEffectiveness(
    plans: DailyPlan[],
    checkins: DailyCheckin[]
  ): {
    most_effective_categories: string[]
    improvement_trends: string[]
    recommendations: string[]
  } {
    // Analyze which categories of actions correlate with wellness improvements
    const categoryEffectiveness: Record<string, number> = {}
    
    // This would involve complex analysis of correlation between
    // completed actions and subsequent check-in improvements
    
    return {
      most_effective_categories: ['nutrition', 'stress', 'mindfulness'],
      improvement_trends: ['Energy levels showing steady increase', 'Sleep quality more consistent'],
      recommendations: ['Continue morning nutrition focus', 'Add more movement practices']
    }
  }

  /**
   * Fallback plan for error cases
   */
  private static getFallbackPlan(
    userId: string,
    date: string,
    constitution: ConstitutionResult
  ): DailyPlan {
    // Simple fallback based on constitution type
    const fallbackActions = this.getFallbackActionsByArchetype(constitution.dominant)
    
    return {
      id: `fallback_plan_${Date.now()}`,
      user_id: userId,
      date,
      actions: fallbackActions,
      contextual_factors: {
        primary_focus: `General wellness for ${constitution.archetype_name}`,
        context_modifications: ['fallback_mode']
      },
      wellness_focus: 'Maintaining balance with gentle daily practices',
      created_at: new Date().toISOString()
    }
  }

  /**
   * Simple fallback actions by archetype
   */
  private static getFallbackActionsByArchetype(archetype: string): any[] {
    // These would be references to actual MicroActions from ActionLibrary
    // For now, returning simplified structure
    const fallbackMap: Record<string, any[]> = {
      'air': [
        { id: 'fallback_air_1', action: 'Deep breathing for grounding', category: 'mindfulness' },
        { id: 'fallback_air_2', action: 'Warm, nourishing meal', category: 'nutrition' },
        { id: 'fallback_air_3', action: 'Gentle stretching routine', category: 'movement' }
      ],
      'fire': [
        { id: 'fallback_fire_1', action: 'Cooling breath practice', category: 'mindfulness' },
        { id: 'fallback_fire_2', action: 'Cool, fresh foods', category: 'nutrition' },
        { id: 'fallback_fire_3', action: 'Gentle walk in nature', category: 'movement' }
      ],
      'earth': [
        { id: 'fallback_earth_1', action: 'Energizing breath work', category: 'mindfulness' },
        { id: 'fallback_earth_2', action: 'Light, warming breakfast', category: 'nutrition' },
        { id: 'fallback_earth_3', action: 'Dynamic movement practice', category: 'movement' }
      ]
    }
    
    return fallbackMap[archetype] || fallbackMap['air']
  }
}

/**
 * Usage Examples and Integration Patterns
 */
export class PlanningUsageExamples {
  /**
   * Example: Morning wellness planning workflow
   */
  static async morningPlanningWorkflow(
    userId: string,
    constitution: ConstitutionResult,
    userContext: UserContext
  ) {
    // 1. User completes morning check-in
    const morningCheckin: DailyCheckin = {
      id: `checkin_${Date.now()}`,
      user_id: userId,
      date: new Date().toISOString().split('T')[0],
      sleep_quality: 'Light but adequate',
      sleep_hours: '6-7 hours',
      digestion: 'Mild bloating or discomfort',
      bowel_movement: 'Regular and well-formed',
      energy_level: 'Moderate, some afternoon dips',
      mood: 'Neutral, okay overall',
      skin_condition: 'Good, no major issues',
      context_notes: 'Busy day ahead with back-to-back meetings',
      completed_actions: [],
      created_at: new Date().toISOString()
    }
    
    // 2. System generates personalized daily plan
    const todaysPlan = await DailyPlanningService.generateTodaysPlan(
      userId,
      constitution,
      morningCheckin,
      userContext
    )
    
    // 3. User receives recommendations
    console.log('📋 Today\'s Wellness Plan:')
    console.log(`Focus: ${todaysPlan.wellness_focus}`)
    todaysPlan.actions.forEach((action, i) => {
      console.log(`${i + 1}. [${action.category}] ${action.action}`)
    })
    
    return todaysPlan
  }

  /**
   * Example: Evening reflection and plan adjustment
   */
  static async eveningReflectionWorkflow(
    currentPlan: DailyPlan,
    completedActions: string[]
  ) {
    // User marks completed actions and provides feedback
    const updatedPlan = await DailyPlanningService.updatePlanBasedOnFeedback(
      currentPlan,
      completedActions,
      'perfect'
    )
    
    // System learns from user behavior for tomorrow's recommendations
    console.log(`✅ Completed ${completedActions.length}/${currentPlan.actions.length} actions today`)
    
    return updatedPlan
  }

  /**
   * Example: Weekly insights generation
   */
  static generateWeeklyInsights(
    weeklyPlans: DailyPlan[],
    weeklyCheckins: DailyCheckin[]
  ) {
    const insights = DailyPlanningService.analyzePlanEffectiveness(
      weeklyPlans,
      weeklyCheckins
    )
    
    console.log('📊 Weekly Wellness Insights:')
    console.log('Most Effective:', insights.most_effective_categories.join(', '))
    console.log('Trends:', insights.improvement_trends.join('; '))
    console.log('Recommendations:', insights.recommendations.join('; '))
    
    return insights
  }
}