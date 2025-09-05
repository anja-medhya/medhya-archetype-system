import { DailyCheckin, CheckinScores, WeeklyInsight, WellnessPattern, ConstitutionResult, DailyPlan, MicroAction } from '@/types'
import { CheckinAnalyzer } from './checkin'

// Enhanced pattern analysis types
interface TrendAnalysis {
  category: keyof CheckinScores
  trend: 'improving' | 'stable' | 'declining'
  magnitude: number // How much change (0-5 scale)
  confidence: number // 0-1 confidence score
  data_points: number
  weekly_average: number
  previous_average: number
  trend_description: string
}

interface CorrelationInsight {
  primary_factor: string
  correlated_factor: string
  correlation_strength: number // -1 to 1
  confidence: number
  insight_text: string
  examples: string[]
}

interface ActionEffectiveness {
  action_id: string
  action_name: string
  completion_rate: number // 0-1
  wellness_impact: number // Average wellness improvement when completed
  category: string
  best_for_areas: string[]
  effectiveness_description: string
}

interface ArchetypePatternProfile {
  constitution: string
  variability_threshold: number // How much variation is normal
  key_indicators: string[] // Most important metrics for this type
  seasonal_sensitivity: boolean
  stress_pattern: 'spikes' | 'gradual' | 'cyclical'
}

export class PatternRecognizer {
  private static readonly ARCHETYPE_PROFILES: Record<string, ArchetypePatternProfile> = {
    'wind': {
      constitution: 'wind',
      variability_threshold: 1.5, // Higher variability tolerance
      key_indicators: ['sleep_quality', 'energy_level', 'mood'],
      seasonal_sensitivity: true,
      stress_pattern: 'spikes'
    },
    'flame': {
      constitution: 'flame',
      variability_threshold: 1.0, // Moderate variability
      key_indicators: ['digestion', 'mood', 'skin_condition'],
      seasonal_sensitivity: false,
      stress_pattern: 'spikes'
    },
    'ground': {
      constitution: 'ground',
      variability_threshold: 0.8, // Lower variability, slower changes
      key_indicators: ['energy_level', 'bowel_movement', 'overall_wellness'],
      seasonal_sensitivity: true,
      stress_pattern: 'gradual'
    },
    'wind_flame': {
      constitution: 'wind_flame',
      variability_threshold: 1.3,
      key_indicators: ['sleep_quality', 'digestion', 'mood'],
      seasonal_sensitivity: true,
      stress_pattern: 'spikes'
    },
    'flame_ground': {
      constitution: 'flame_ground',
      variability_threshold: 0.9,
      key_indicators: ['digestion', 'energy_level', 'skin_condition'],
      seasonal_sensitivity: false,
      stress_pattern: 'gradual'
    },
    'wind_ground': {
      constitution: 'wind_ground',
      variability_threshold: 1.4,
      key_indicators: ['sleep_quality', 'energy_level', 'bowel_movement'],
      seasonal_sensitivity: true,
      stress_pattern: 'cyclical'
    },
    'tri_imbalance': {
      constitution: 'tri_imbalance',
      variability_threshold: 1.2,
      key_indicators: ['overall_wellness', 'mood', 'energy_level'],
      seasonal_sensitivity: true,
      stress_pattern: 'cyclical'
    }
  }

  /**
   * Generate comprehensive weekly insights from check-in data
   */
  static generateWeeklyInsight(
    weeklyCheckins: DailyCheckin[],
    completedPlans: DailyPlan[],
    constitution: ConstitutionResult,
    previousInsights?: WeeklyInsight[]
  ): WeeklyInsight {
    if (weeklyCheckins.length < 3) {
      return this.generateMinimalInsight(weeklyCheckins[0]?.date || new Date().toISOString())
    }

    // Convert check-ins to scores for analysis
    const weeklyScores = weeklyCheckins.map(checkin => ({
      date: checkin.date,
      scores: CheckinAnalyzer.convertCheckinToScores(checkin),
      completed_actions: checkin.completed_actions || []
    }))

    // 1. Analyze trends for each wellness area
    const trends = this.analyzeTrends(weeklyScores, constitution, previousInsights)
    
    // 2. Find correlations between different wellness areas
    const correlations = this.findCorrelations(weeklyScores, constitution)
    
    // 3. Analyze action effectiveness
    const actionEffectiveness = this.analyzeActionEffectiveness(weeklyScores, completedPlans)
    
    // 4. Calculate overall wellness score change
    const wellnessScoreChange = this.calculateWellnessScoreChange(weeklyScores)
    
    // 5. Generate insights and recommendations
    const insights = this.generateInsights(trends, correlations, actionEffectiveness, constitution)
    
    // 6. Create recommendations for next week
    const recommendations = this.generateRecommendations(trends, actionEffectiveness, constitution)

    return {
      week_start: this.getWeekStart(weeklyCheckins),
      patterns: this.convertTrendsToPatterns(trends),
      wellness_score_change: wellnessScoreChange,
      top_insight: insights.primary_insight,
      recommendations
    }
  }

  /**
   * Analyze trends across all wellness areas
   */
  private static analyzeTrends(
    weeklyScores: Array<{ date: string; scores: CheckinScores; completed_actions: string[] }>,
    constitution: ConstitutionResult,
    previousInsights?: WeeklyInsight[]
  ): TrendAnalysis[] {
    const profile = this.ARCHETYPE_PROFILES[constitution.dominant] || this.ARCHETYPE_PROFILES['tri_imbalance']
    const trends: TrendAnalysis[] = []
    
    const categories: (keyof CheckinScores)[] = ['sleep_quality', 'energy_level', 'mood', 'digestion', 'bowel_movement', 'skin_condition', 'overall_wellness']
    
    categories.forEach(category => {
      const values = weeklyScores.map(day => day.scores[category] as number)
      const trend = this.calculateTrendDirection(values, profile.variability_threshold)
      const magnitude = this.calculateTrendMagnitude(values)
      const confidence = this.calculateTrendConfidence(values, weeklyScores.length)
      
      // Get previous week's average for comparison
      const currentAverage = values.reduce((sum, val) => sum + val, 0) / values.length
      const previousAverage = this.getPreviousAverage(category, previousInsights) || currentAverage
      
      trends.push({
        category,
        trend: trend.direction,
        magnitude,
        confidence,
        data_points: values.length,
        weekly_average: currentAverage,
        previous_average: previousAverage,
        trend_description: this.generateTrendDescription(category, trend.direction, magnitude, currentAverage)
      })
    })

    return trends.sort((a, b) => b.confidence * b.magnitude - a.confidence * a.magnitude)
  }

  /**
   * Find correlations between wellness areas
   */
  private static findCorrelations(
    weeklyScores: Array<{ date: string; scores: CheckinScores; completed_actions: string[] }>,
    constitution: ConstitutionResult
  ): CorrelationInsight[] {
    const correlations: CorrelationInsight[] = []
    const scores = weeklyScores.map(day => day.scores)
    
    // Define correlation pairs to analyze
    const correlationPairs = [
      ['sleep_quality', 'energy_level'],
      ['sleep_quality', 'mood'],
      ['digestion', 'energy_level'],
      ['digestion', 'mood'],
      ['energy_level', 'mood'],
      ['mood', 'overall_wellness'],
      ['bowel_movement', 'digestion'],
      ['skin_condition', 'digestion']
    ]
    
    correlationPairs.forEach(([factor1, factor2]) => {
      const values1 = scores.map(s => s[factor1 as keyof CheckinScores] as number)
      const values2 = scores.map(s => s[factor2 as keyof CheckinScores] as number)
      
      const correlation = this.calculateCorrelation(values1, values2)
      const confidence = this.calculateCorrelationConfidence(correlation, values1.length)
      
      if (Math.abs(correlation) > 0.4 && confidence > 0.6) { // Only significant correlations
        correlations.push({
          primary_factor: factor1,
          correlated_factor: factor2,
          correlation_strength: correlation,
          confidence,
          insight_text: this.generateCorrelationInsight(factor1, factor2, correlation, constitution),
          examples: this.generateCorrelationExamples(factor1, factor2, correlation)
        })
      }
    })
    
    return correlations.sort((a, b) => Math.abs(b.correlation_strength) * b.confidence - Math.abs(a.correlation_strength) * a.confidence)
  }

  /**
   * Analyze effectiveness of completed actions
   */
  private static analyzeActionEffectiveness(
    weeklyScores: Array<{ date: string; scores: CheckinScores; completed_actions: string[] }>,
    completedPlans: DailyPlan[]
  ): ActionEffectiveness[] {
    const actionMap = new Map<string, { completions: number; wellness_impacts: number[]; action_details?: MicroAction }>()
    
    // Track action completions and their wellness impacts
    weeklyScores.forEach((day, index) => {
      const nextDay = weeklyScores[index + 1]
      if (!nextDay) return
      
      const todaysWellness = day.scores.overall_wellness as number
      const tomorrowsWellness = nextDay.scores.overall_wellness as number
      const wellnessChange = tomorrowsWellness - todaysWellness
      
      day.completed_actions.forEach(actionId => {
        if (!actionMap.has(actionId)) {
          actionMap.set(actionId, { completions: 0, wellness_impacts: [] })
        }
        const actionData = actionMap.get(actionId)!
        actionData.completions++
        actionData.wellness_impacts.push(wellnessChange)
      })
    })
    
    // Get action details from completed plans
    const allActions = new Map<string, MicroAction>()
    completedPlans.forEach(plan => {
      plan.actions.forEach(action => {
        allActions.set(action.id, action)
      })
    })
    
    // Calculate effectiveness metrics
    const effectiveness: ActionEffectiveness[] = []
    actionMap.forEach((data, actionId) => {
      if (data.completions >= 2) { // Need at least 2 completions for meaningful analysis
        const action = allActions.get(actionId)
        const avgImpact = data.wellness_impacts.reduce((sum, impact) => sum + impact, 0) / data.wellness_impacts.length
        const totalOpportunities = weeklyScores.length // Could complete once per day
        const completionRate = data.completions / Math.max(totalOpportunities, data.completions)
        
        effectiveness.push({
          action_id: actionId,
          action_name: action?.action || 'Unknown Action',
          completion_rate: Math.min(completionRate, 1),
          wellness_impact: avgImpact,
          category: action?.category || 'unknown',
          best_for_areas: action?.best_for || [],
          effectiveness_description: this.generateEffectivenessDescription(
            action?.action || 'this action',
            avgImpact,
            data.completions
          )
        })
      }
    })
    
    return effectiveness.sort((a, b) => b.wellness_impact * b.completion_rate - a.wellness_impact * a.completion_rate)
  }

  /**
   * Calculate overall wellness score change
   */
  private static calculateWellnessScoreChange(
    weeklyScores: Array<{ date: string; scores: CheckinScores; completed_actions: string[] }>
  ): number {
    if (weeklyScores.length < 2) return 0
    
    const firstHalf = weeklyScores.slice(0, Math.floor(weeklyScores.length / 2))
    const secondHalf = weeklyScores.slice(Math.floor(weeklyScores.length / 2))
    
    const firstHalfAvg = firstHalf.reduce((sum, day) => sum + (day.scores.overall_wellness as number), 0) / firstHalf.length
    const secondHalfAvg = secondHalf.reduce((sum, day) => sum + (day.scores.overall_wellness as number), 0) / secondHalf.length
    
    return Math.round((secondHalfAvg - firstHalfAvg) * 100) / 100 // Round to 2 decimal places
  }

  /**
   * Generate insights from analysis
   */
  private static generateInsights(
    trends: TrendAnalysis[],
    correlations: CorrelationInsight[],
    actionEffectiveness: ActionEffectiveness[],
    constitution: ConstitutionResult
  ): { primary_insight: string; supporting_insights: string[] } {
    const significantTrends = trends.filter(t => t.confidence > 0.6 && t.magnitude > 0.5)
    const topCorrelation = correlations[0]
    const topAction = actionEffectiveness[0]
    
    let primaryInsight = ''
    
    if (significantTrends.length > 0) {
      const topTrend = significantTrends[0]
      const percentage = Math.round(((topTrend.weekly_average - topTrend.previous_average) / topTrend.previous_average) * 100)
      
      if (topTrend.trend === 'improving') {
        primaryInsight = `Great progress! Your ${topTrend.category.replace('_', ' ')} improved ${Math.abs(percentage)}% this week. `
      } else if (topTrend.trend === 'declining') {
        primaryInsight = `Your ${topTrend.category.replace('_', ' ')} needs attention - it declined ${Math.abs(percentage)}% this week. `
      } else {
        primaryInsight = `Your ${topTrend.category.replace('_', ' ')} remained stable this week. `
      }
    }
    
    if (topAction && topAction.wellness_impact > 0.3) {
      primaryInsight += `${topAction.action_name} has been your most effective practice this week.`
    } else if (topCorrelation) {
      primaryInsight += topCorrelation.insight_text
    }
    
    if (!primaryInsight) {
      primaryInsight = `You're building consistency in your wellness journey. Keep tracking to unlock deeper insights!`
    }
    
    return {
      primary_insight: primaryInsight,
      supporting_insights: []
    }
  }

  /**
   * Generate recommendations for next week
   */
  private static generateRecommendations(
    trends: TrendAnalysis[],
    actionEffectiveness: ActionEffectiveness[],
    constitution: ConstitutionResult
  ): string[] {
    const recommendations: string[] = []
    const profile = this.ARCHETYPE_PROFILES[constitution.dominant] || this.ARCHETYPE_PROFILES['tri_imbalance']
    
    // Address declining trends
    const decliningTrends = trends.filter(t => t.trend === 'declining' && t.confidence > 0.6)
    if (decliningTrends.length > 0) {
      const worstTrend = decliningTrends[0]
      recommendations.push(this.generateTrendRecommendation(worstTrend, constitution))
    }
    
    // Promote effective actions
    const effectiveActions = actionEffectiveness.filter(a => a.wellness_impact > 0.2 && a.completion_rate < 0.8)
    if (effectiveActions.length > 0) {
      recommendations.push(`Continue ${effectiveActions[0].action_name.toLowerCase()} - it's showing great results for you`)
    }
    
    // Constitution-specific recommendations
    recommendations.push(this.generateConstitutionRecommendation(constitution, trends))
    
    // Seasonal or general wellness recommendation
    recommendations.push(this.generateGeneralRecommendation(trends, constitution))
    
    return recommendations.filter(rec => rec.length > 0).slice(0, 4)
  }

  /**
   * Helper methods for calculations and text generation
   */
  private static calculateTrendDirection(values: number[], variabilityThreshold: number): { direction: 'improving' | 'stable' | 'declining'; strength: number } {
    if (values.length < 3) return { direction: 'stable', strength: 0 }
    
    // Linear regression to find trend
    const n = values.length
    const sumX = (n * (n - 1)) / 2 // Sum of indices 0,1,2,...,n-1
    const sumY = values.reduce((sum, val) => sum + val, 0)
    const sumXY = values.reduce((sum, val, i) => sum + i * val, 0)
    const sumXX = (n * (n - 1) * (2 * n - 1)) / 6 // Sum of squares of indices
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX)
    const magnitude = Math.abs(slope)
    
    if (magnitude < variabilityThreshold * 0.1) {
      return { direction: 'stable', strength: magnitude }
    } else if (slope > 0) {
      return { direction: 'improving', strength: magnitude }
    } else {
      return { direction: 'declining', strength: magnitude }
    }
  }

  private static calculateTrendMagnitude(values: number[]): number {
    if (values.length < 2) return 0
    const range = Math.max(...values) - Math.min(...values)
    const average = values.reduce((sum, val) => sum + val, 0) / values.length
    return range / average // Normalized magnitude
  }

  private static calculateTrendConfidence(values: number[], dataPoints: number): number {
    const sampleSizeConfidence = Math.min(dataPoints / 7, 1) // Higher confidence with more data
    const variance = this.calculateVariance(values)
    const consistencyConfidence = 1 / (1 + variance) // Less variance = higher confidence
    
    return (sampleSizeConfidence * 0.6 + consistencyConfidence * 0.4)
  }

  private static calculateCorrelation(values1: number[], values2: number[]): number {
    if (values1.length !== values2.length || values1.length < 3) return 0
    
    const n = values1.length
    const sumX = values1.reduce((sum, val) => sum + val, 0)
    const sumY = values2.reduce((sum, val) => sum + val, 0)
    const sumXY = values1.reduce((sum, val, i) => sum + val * values2[i], 0)
    const sumXX = values1.reduce((sum, val) => sum + val * val, 0)
    const sumYY = values2.reduce((sum, val) => sum + val * val, 0)
    
    const numerator = n * sumXY - sumX * sumY
    const denominator = Math.sqrt((n * sumXX - sumX * sumX) * (n * sumYY - sumY * sumY))
    
    return denominator === 0 ? 0 : numerator / denominator
  }

  private static calculateCorrelationConfidence(correlation: number, dataPoints: number): number {
    const strengthConfidence = Math.abs(correlation) // Stronger correlations are more confident
    const sampleSizeConfidence = Math.min(dataPoints / 7, 1)
    return (strengthConfidence * 0.7 + sampleSizeConfidence * 0.3)
  }

  private static calculateVariance(values: number[]): number {
    const mean = values.reduce((sum, val) => sum + val, 0) / values.length
    const squareDiffs = values.map(val => Math.pow(val - mean, 2))
    return squareDiffs.reduce((sum, diff) => sum + diff, 0) / values.length
  }

  private static generateTrendDescription(category: string, trend: string, magnitude: number, average: number): string {
    const categoryName = category.replace('_', ' ')
    const intensityWord = magnitude > 1 ? 'significantly' : magnitude > 0.5 ? 'noticeably' : 'slightly'
    const scoreDescription = average > 4 ? 'good' : average > 3 ? 'moderate' : 'needs attention'
    
    return `Your ${categoryName} is ${trend} ${intensityWord} (${scoreDescription} range)`
  }

  private static generateCorrelationInsight(factor1: string, factor2: string, correlation: number, constitution: ConstitutionResult): string {
    const strength = Math.abs(correlation) > 0.7 ? 'strongly' : Math.abs(correlation) > 0.5 ? 'moderately' : 'somewhat'
    const direction = correlation > 0 ? 'improves' : 'affects'
    const factor1Name = factor1.replace('_', ' ')
    const factor2Name = factor2.replace('_', ' ')
    
    return `Your ${factor1Name} ${strength} ${direction} your ${factor2Name}`
  }

  private static generateCorrelationExamples(factor1: string, factor2: string, correlation: number): string[] {
    // This could be enhanced with actual data examples
    return [`When ${factor1.replace('_', ' ')} is high, ${factor2.replace('_', ' ')} tends to be ${correlation > 0 ? 'higher' : 'lower'}`]
  }

  private static generateEffectivenessDescription(actionName: string, impact: number, completions: number): string {
    const impactWord = impact > 0.5 ? 'significantly helps' : impact > 0.2 ? 'helps' : impact > 0 ? 'slightly helps' : 'needs more data'
    return `${actionName} ${impactWord} your overall wellness (completed ${completions} times)`
  }

  private static generateTrendRecommendation(trend: TrendAnalysis, constitution: ConstitutionResult): string {
    const categoryName = trend.category.replace('_', ' ')
    const profile = this.ARCHETYPE_PROFILES[constitution.dominant] || this.ARCHETYPE_PROFILES['tri_imbalance']
    
    const recommendations = {
      'sleep_quality': `Focus on consistent sleep routine - crucial for ${profile.constitution} types`,
      'energy_level': `Prioritize energizing practices that match your ${constitution.archetype_name} constitution`,
      'mood': `Consider stress management techniques - especially important when ${categoryName} declines`,
      'digestion': `Return to gentle digestive support - your constitution responds well to consistent routine`,
      'bowel_movement': `Focus on fiber-rich foods and gentle movement to support regularity`,
      'skin_condition': `Address skin health through both internal balance and external care`
    }
    
    return recommendations[trend.category as keyof typeof recommendations] || `Focus on improving your ${categoryName} through targeted daily practices`
  }

  private static generateConstitutionRecommendation(constitution: ConstitutionResult, trends: TrendAnalysis[]): string {
    const recommendations = {
      'wind': 'Maintain grounding routines - consistency is key for Wind types',
      'flame': 'Keep cool, balanced practices to prevent overheating your system',
      'ground': 'Continue energizing practices to support your natural steady pace',
      'wind_flame': 'Balance grounding with cooling practices for your mixed constitution',
      'flame_ground': 'Blend energizing and cooling practices to support both aspects',
      'wind_ground': 'Focus on consistent, gently energizing practices',
      'tri_imbalance': 'Keep practices simple and consistent while your system rebalances'
    }
    
    return recommendations[constitution.dominant as keyof typeof recommendations] || 'Continue practices that support your unique constitutional balance'
  }

  private static generateGeneralRecommendation(trends: TrendAnalysis[], constitution: ConstitutionResult): string {
    const improvingTrends = trends.filter(t => t.trend === 'improving' && t.confidence > 0.6)
    
    if (improvingTrends.length >= 2) {
      return 'You\'re building great momentum - maintain your current approach'
    } else {
      return 'Consider adding one new supportive practice to accelerate your progress'
    }
  }

  private static convertTrendsToPatterns(trends: TrendAnalysis[]): WellnessPattern[] {
    return trends
      .filter(trend => trend.confidence > 0.5)
      .slice(0, 4) // Top 4 most significant patterns
      .map(trend => ({
        category: trend.category as 'energy' | 'mood' | 'digestion' | 'sleep',
        trend: trend.trend,
        correlation: trend.trend_description,
        confidence: trend.confidence,
        insight: this.generatePatternInsight(trend)
      }))
  }

  private static generatePatternInsight(trend: TrendAnalysis): string {
    const categoryName = trend.category.replace('_', ' ')
    const changeDirection = trend.trend === 'improving' ? 'improving' : trend.trend === 'declining' ? 'declining' : 'remaining stable'
    const encouragement = trend.trend === 'improving' ? ' Keep up the great work!' : 
                         trend.trend === 'declining' ? ' Focus here for better balance.' : 
                         ' Consistency is key for continued progress.'
    
    return `Your ${categoryName} has been ${changeDirection} this week.${encouragement}`
  }

  private static getWeekStart(checkins: DailyCheckin[]): string {
    if (checkins.length === 0) return new Date().toISOString().split('T')[0]
    
    const dates = checkins.map(c => new Date(c.date)).sort((a, b) => a.getTime() - b.getTime())
    return dates[0].toISOString().split('T')[0]
  }

  private static getPreviousAverage(category: keyof CheckinScores, previousInsights?: WeeklyInsight[]): number | null {
    // This would typically look up previous week's data from database
    // For now, return null to use current week as baseline
    return null
  }

  private static generateMinimalInsight(currentDate: string): WeeklyInsight {
    return {
      week_start: currentDate,
      patterns: [],
      wellness_score_change: 0,
      top_insight: 'Keep tracking your wellness journey! More insights will unlock with additional data.',
      recommendations: [
        'Complete daily check-ins consistently for better pattern recognition',
        'Try different types of wellness actions to see what works best for you',
        'Focus on building sustainable daily routines'
      ]
    }
  }

  /**
   * Check if constitution assessment should be retaken based on pattern shifts
   */
  static shouldSuggestConstitutionReassessment(
    weeklyInsights: WeeklyInsight[],
    constitution: ConstitutionResult,
    monthsSinceLastAssessment: number
  ): { shouldRetake: boolean; reason: string } {
    // Suggest retake after 3 months minimum
    if (monthsSinceLastAssessment >= 3) {
      return {
        shouldRetake: true,
        reason: 'Regular reassessment helps refine your constitutional understanding'
      }
    }

    // Analyze recent pattern shifts
    if (weeklyInsights.length >= 4) {
      const recentInsights = weeklyInsights.slice(-4)
      const significantShifts = recentInsights.filter(insight => 
        Math.abs(insight.wellness_score_change) > 1
      ).length

      if (significantShifts >= 3) {
        return {
          shouldRetake: true,
          reason: 'Your wellness patterns show significant shifts that might indicate constitutional changes'
        }
      }
    }

    return {
      shouldRetake: false,
      reason: 'Your current constitutional profile appears stable'
    }
  }
}