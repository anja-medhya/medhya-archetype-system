import { PatternRecognizer } from './patternRecognition'
import { DailyCheckin, DailyPlan, ConstitutionResult, WeeklyInsight } from '@/types'

/**
 * Weekly Analysis Service - High-level interface for pattern recognition
 */
export class WeeklyAnalysisService {
  /**
   * Generate comprehensive weekly insights for a user
   */
  static async generateWeeklyInsights(
    userId: string,
    weeklyCheckins: DailyCheckin[],
    completedPlans: DailyPlan[],
    constitution: ConstitutionResult,
    previousInsights?: WeeklyInsight[]
  ): Promise<WeeklyInsight> {
    try {
      return PatternRecognizer.generateWeeklyInsight(
        weeklyCheckins,
        completedPlans,
        constitution,
        previousInsights
      )
    } catch (error) {
      console.error('Error generating weekly insights:', error)
      
      // Return fallback insight
      return this.getFallbackInsight(userId, weeklyCheckins)
    }
  }

  /**
   * Check if user should retake constitution assessment
   */
  static checkConstitutionReassessment(
    recentInsights: WeeklyInsight[],
    constitution: ConstitutionResult,
    lastAssessmentDate: Date
  ): { shouldRetake: boolean; reason: string; urgency: 'low' | 'medium' | 'high' } {
    const monthsSince = (Date.now() - lastAssessmentDate.getTime()) / (1000 * 60 * 60 * 24 * 30)
    
    const result = PatternRecognizer.shouldSuggestConstitutionReassessment(
      recentInsights,
      constitution,
      monthsSince
    )

    let urgency: 'low' | 'medium' | 'high' = 'low'
    if (monthsSince >= 6) urgency = 'high'
    else if (monthsSince >= 4) urgency = 'medium'
    
    return {
      ...result,
      urgency
    }
  }

  /**
   * Get personalized wellness summary
   */
  static getWellnessSummary(
    recentInsights: WeeklyInsight[],
    constitution: ConstitutionResult
  ): {
    overall_trend: 'improving' | 'stable' | 'declining'
    key_strengths: string[]
    areas_for_focus: string[]
    constitution_alignment: number // 0-1 score
  } {
    if (recentInsights.length === 0) {
      return {
        overall_trend: 'stable',
        key_strengths: [],
        areas_for_focus: ['Start with consistent daily check-ins'],
        constitution_alignment: 0.5
      }
    }

    const latestInsight = recentInsights[recentInsights.length - 1]
    const improvingPatterns = latestInsight.patterns.filter(p => p.trend === 'improving')
    const decliningPatterns = latestInsight.patterns.filter(p => p.trend === 'declining')
    
    let overall_trend: 'improving' | 'stable' | 'declining' = 'stable'
    if (latestInsight.wellness_score_change > 0.3) overall_trend = 'improving'
    else if (latestInsight.wellness_score_change < -0.3) overall_trend = 'declining'

    const key_strengths = improvingPatterns.map(p => 
      `${p.category} improvements: ${p.insight}`
    ).slice(0, 3)

    const areas_for_focus = decliningPatterns.length > 0 
      ? decliningPatterns.map(p => `${p.category} needs attention`)
      : latestInsight.recommendations.slice(0, 2)

    // Calculate constitution alignment based on pattern stability
    const stablePatterns = latestInsight.patterns.filter(p => p.trend === 'stable').length
    const totalPatterns = latestInsight.patterns.length
    const constitution_alignment = totalPatterns > 0 ? 0.5 + (stablePatterns / totalPatterns) * 0.5 : 0.5

    return {
      overall_trend,
      key_strengths,
      areas_for_focus,
      constitution_alignment
    }
  }

  /**
   * Get action recommendations based on patterns
   */
  static getPersonalizedActionRecommendations(
    weeklyInsight: WeeklyInsight,
    constitution: ConstitutionResult
  ): {
    priority_actions: string[]
    constitution_actions: string[]
    pattern_based_actions: string[]
  } {
    const decliningPatterns = weeklyInsight.patterns.filter(p => p.trend === 'declining')
    
    // Priority actions for declining areas
    const priority_actions = decliningPatterns.map(pattern => {
      const actionMap = {
        'energy': 'Focus on sleep quality and gentle energizing practices',
        'mood': 'Prioritize stress management and mindfulness practices', 
        'digestion': 'Return to gentle digestive support and warm foods',
        'sleep': 'Establish consistent sleep routine and calming evening practices'
      }
      return actionMap[pattern.category] || `Address ${pattern.category} imbalances`
    }).slice(0, 2)

    // Constitution-specific actions
    const constitution_actions = this.getConstitutionActions(constitution)

    // Pattern-based actions
    const improvingPatterns = weeklyInsight.patterns.filter(p => p.trend === 'improving')
    const pattern_based_actions = improvingPatterns.length > 0
      ? [`Continue practices that support ${improvingPatterns[0].category} - they're working well!`]
      : ['Maintain consistency with current wellness practices']

    return {
      priority_actions,
      constitution_actions,
      pattern_based_actions
    }
  }

  /**
   * Generate monthly wellness report
   */
  static generateMonthlyReport(
    monthlyInsights: WeeklyInsight[],
    constitution: ConstitutionResult
  ): {
    monthly_trends: Record<string, 'improving' | 'stable' | 'declining'>
    top_achievements: string[]
    growth_opportunities: string[]
    constitution_evolution: string
  } {
    if (monthlyInsights.length < 2) {
      return {
        monthly_trends: {},
        top_achievements: ['Started wellness tracking journey'],
        growth_opportunities: ['Continue consistent daily check-ins'],
        constitution_evolution: 'Building baseline data for constitutional insights'
      }
    }

    // Analyze trends across the month
    const categories = ['energy', 'mood', 'digestion', 'sleep'] as const
    const monthly_trends: Record<string, 'improving' | 'stable' | 'declining'> = {}

    categories.forEach(category => {
      const categoryPatterns = monthlyInsights.flatMap(insight => 
        insight.patterns.filter(p => p.category === category)
      )
      
      if (categoryPatterns.length > 0) {
        const improvingCount = categoryPatterns.filter(p => p.trend === 'improving').length
        const decliningCount = categoryPatterns.filter(p => p.trend === 'declining').length
        
        if (improvingCount > decliningCount) monthly_trends[category] = 'improving'
        else if (decliningCount > improvingCount) monthly_trends[category] = 'declining'
        else monthly_trends[category] = 'stable'
      }
    })

    // Identify achievements
    const top_achievements = Object.entries(monthly_trends)
      .filter(([_, trend]) => trend === 'improving')
      .map(([category, _]) => `Significant improvement in ${category}`)
      .slice(0, 3)

    if (top_achievements.length === 0) {
      top_achievements.push('Maintained consistent wellness tracking')
    }

    // Growth opportunities
    const growth_opportunities = Object.entries(monthly_trends)
      .filter(([_, trend]) => trend === 'declining')
      .map(([category, _]) => `Focus on ${category} stability`)
      .slice(0, 2)

    if (growth_opportunities.length === 0) {
      growth_opportunities.push('Explore new wellness practices to accelerate growth')
    }

    // Constitution evolution assessment
    const avgWellnessChange = monthlyInsights.reduce((sum, insight) => sum + insight.wellness_score_change, 0) / monthlyInsights.length
    let constitution_evolution = ''
    
    if (avgWellnessChange > 0.5) {
      constitution_evolution = `Your ${constitution.archetype_name} constitution is finding better balance through consistent practices`
    } else if (avgWellnessChange < -0.3) {
      constitution_evolution = `Consider reassessing your constitution - your patterns may be shifting`
    } else {
      constitution_evolution = `Your ${constitution.archetype_name} constitution remains stable with room for fine-tuning`
    }

    return {
      monthly_trends,
      top_achievements,
      growth_opportunities,
      constitution_evolution
    }
  }

  /**
   * Helper methods
   */
  private static getFallbackInsight(userId: string, checkins: DailyCheckin[]): WeeklyInsight {
    const weekStart = checkins.length > 0 ? checkins[0].date : new Date().toISOString().split('T')[0]
    
    return {
      week_start: weekStart,
      patterns: [],
      wellness_score_change: 0,
      top_insight: 'Building your wellness data foundation. Keep tracking for personalized insights!',
      recommendations: [
        'Complete daily check-ins consistently',
        'Try different wellness actions to find what works best',
        'Focus on one area at a time for sustainable progress'
      ]
    }
  }

  private static getConstitutionActions(constitution: ConstitutionResult): string[] {
    const actionMap = {
      'air': ['Maintain grounding routines and consistent schedules', 'Focus on warm, nourishing practices'],
      'fire': ['Keep cooling practices to prevent overheating', 'Prioritize stress management techniques'],
      'earth': ['Continue energizing and stimulating practices', 'Support metabolism with active routines'],
      'air_fire': ['Balance grounding with cooling techniques', 'Maintain consistent yet flexible routines'],
      'fire_earth': ['Blend cooling with energizing practices', 'Focus on balanced stimulation'],
      'air_earth': ['Gentle energizing with grounding stability', 'Build consistent, sustainable routines'],
      'tri_imbalance': ['Keep practices simple and well-rounded', 'Focus on foundational wellness habits']
    }
    
    return actionMap[constitution.dominant as keyof typeof actionMap] || ['Focus on balanced, constitutional wellness practices']
  }
}

/**
 * Usage Examples and Integration Patterns
 */
export class WeeklyAnalysisExamples {
  /**
   * Example: Generate weekly insights workflow
   */
  static async weeklyInsightWorkflow(
    userId: string,
    constitution: ConstitutionResult
  ) {
    console.log('📊 Weekly Analysis Workflow Example')
    console.log('===================================')
    
    // Mock weekly data
    const mockWeeklyCheckins: DailyCheckin[] = [
      {
        id: 'checkin_1', user_id: userId, date: '2025-01-08',
        sleep_quality: 'Light but adequate', sleep_hours: '6-7 hours',
        digestion: 'Good, no issues', bowel_movement: 'Regular and well-formed',
        energy_level: 'Good, steady throughout day', mood: 'Balanced, feeling good',
        skin_condition: 'Good, no major issues', context_notes: '', completed_actions: ['action1', 'action2'],
        created_at: '2025-01-08T08:00:00Z'
      },
      {
        id: 'checkin_2', user_id: userId, date: '2025-01-09',
        sleep_quality: 'Good, woke up refreshed', sleep_hours: '7-8 hours',
        digestion: 'Strong and comfortable', bowel_movement: 'Regular and well-formed',
        energy_level: 'Vibrant and sustained', mood: 'Calm and positive',
        skin_condition: 'Clear and glowing', context_notes: '', completed_actions: ['action1', 'action3'],
        created_at: '2025-01-09T08:00:00Z'
      },
      {
        id: 'checkin_3', user_id: userId, date: '2025-01-10',
        sleep_quality: 'Deep and restful', sleep_hours: '8-9 hours',
        digestion: 'Strong and comfortable', bowel_movement: 'Regular and well-formed',
        energy_level: 'Vibrant and sustained', mood: 'Calm and positive',
        skin_condition: 'Clear and glowing', context_notes: '', completed_actions: ['action1', 'action2', 'action3'],
        created_at: '2025-01-10T08:00:00Z'
      }
    ]
    
    const mockCompletedPlans: DailyPlan[] = [] // Would contain actual plans
    
    // Generate insights
    const weeklyInsight = await WeeklyAnalysisService.generateWeeklyInsights(
      userId,
      mockWeeklyCheckins,
      mockCompletedPlans,
      constitution
    )
    
    console.log('📋 Weekly Insight Generated:')
    console.log(`Top Insight: ${weeklyInsight.top_insight}`)
    console.log(`Wellness Score Change: ${weeklyInsight.wellness_score_change > 0 ? '+' : ''}${weeklyInsight.wellness_score_change}`)
    console.log(`Patterns Detected: ${weeklyInsight.patterns.length}`)
    weeklyInsight.patterns.forEach((pattern, i) => {
      console.log(`  ${i + 1}. ${pattern.category}: ${pattern.trend} (confidence: ${Math.round(pattern.confidence * 100)}%)`)
    })
    console.log(`Recommendations: ${weeklyInsight.recommendations.length}`)
    weeklyInsight.recommendations.forEach((rec, i) => {
      console.log(`  ${i + 1}. ${rec}`)
    })
    
    return weeklyInsight
  }

  /**
   * Example: Monthly reporting workflow
   */
  static generateMonthlyReportExample(constitution: ConstitutionResult) {
    console.log('\n📈 Monthly Report Example')
    console.log('=========================')
    
    // Mock 4 weeks of insights
    const mockMonthlyInsights: WeeklyInsight[] = [
      {
        week_start: '2025-01-01',
        patterns: [
          { category: 'energy', trend: 'improving', correlation: 'sleep related', confidence: 0.8, insight: 'Energy improving' },
          { category: 'mood', trend: 'stable', correlation: 'consistent', confidence: 0.7, insight: 'Mood stable' }
        ],
        wellness_score_change: 0.5,
        top_insight: 'Week 1 progress',
        recommendations: ['Continue sleep focus']
      },
      {
        week_start: '2025-01-08',
        patterns: [
          { category: 'energy', trend: 'improving', correlation: 'sleep related', confidence: 0.9, insight: 'Energy strong' },
          { category: 'digestion', trend: 'improving', correlation: 'nutrition related', confidence: 0.7, insight: 'Digestion better' }
        ],
        wellness_score_change: 0.7,
        top_insight: 'Week 2 growth',
        recommendations: ['Maintain current practices']
      }
    ]
    
    const monthlyReport = WeeklyAnalysisService.generateMonthlyReport(mockMonthlyInsights, constitution)
    
    console.log('🏆 Monthly Achievements:')
    monthlyReport.top_achievements.forEach((achievement, i) => {
      console.log(`  ${i + 1}. ${achievement}`)
    })
    
    console.log('📊 Monthly Trends:')
    Object.entries(monthlyReport.monthly_trends).forEach(([category, trend]) => {
      const emoji = trend === 'improving' ? '📈' : trend === 'declining' ? '📉' : '➡️'
      console.log(`  ${emoji} ${category}: ${trend}`)
    })
    
    console.log('🎯 Growth Opportunities:')
    monthlyReport.growth_opportunities.forEach((opportunity, i) => {
      console.log(`  ${i + 1}. ${opportunity}`)
    })
    
    console.log(`🧬 Constitution Evolution: ${monthlyReport.constitution_evolution}`)
    
    return monthlyReport
  }
}