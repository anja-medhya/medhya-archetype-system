import { MicroAction, DailyPlan, ConstitutionResult, DailyCheckin, UserContext } from '@/types'
import { ActionLibrary } from './actionLibrary'
import { CheckinAnalyzer } from './checkin'
import { ContextIntelligence } from './context'

// Symptom severity analysis
interface SymptomAnalysis {
  primary_concern: string
  severity_score: number
  affected_areas: string[]
  urgency: 'low' | 'moderate' | 'high'
}

// Action selection strategy
interface SelectionStrategy {
  primary_action: MicroAction
  supporting_actions: MicroAction[]
  root_cause_action: MicroAction
  context_action?: MicroAction
  confidence_score: number
}

// Recommendation reasoning
interface RecommendationReasoning {
  primary_focus: string
  why_selected: string
  context_considerations: string[]
  expected_outcomes: string[]
}

export class RecommendationEngine {
  private static readonly SYMPTOM_WEIGHTS = {
    energy_level: 0.25,
    mood: 0.20,
    sleep_quality: 0.20,
    digestion: 0.15,
    bowel_movement: 0.10,
    skin_condition: 0.05,
    sleep_hours: 0.05
  }

  private static readonly SEVERITY_THRESHOLDS = {
    critical: 2,    // Score 1-2 (very poor)
    moderate: 4,    // Score 3-4 (below average)
    mild: 5         // Score 5+ (acceptable)
  }

  /**
   * Generate personalized daily recommendations
   */
  static async generateDailyPlan(
    constitution: ConstitutionResult,
    checkin: DailyCheckin,
    userContext: UserContext,
    previousPlans?: DailyPlan[]
  ): Promise<DailyPlan> {
    // 1. Analyze current symptoms and severity
    const symptomAnalysis = this.analyzeSymptoms(checkin)
    
    // 2. Get contextual adaptations
    const contextModifiers = ContextIntelligence.analyzeContext(userContext)
    const adaptations = ContextIntelligence.getContextualAdaptations(userContext)
    
    // 3. Select actions using intelligent algorithm
    const strategy = this.selectActions(
      constitution,
      symptomAnalysis,
      contextModifiers,
      adaptations,
      previousPlans
    )
    
    // 4. Generate reasoning and explanations
    const reasoning = this.generateReasoning(
      constitution,
      symptomAnalysis,
      strategy
    )
    
    // 5. Construct daily plan
    const plan: DailyPlan = {
      id: `plan_${Date.now()}`,
      user_id: checkin.user_id,
      date: checkin.date,
      actions: [
        strategy.primary_action,
        ...strategy.supporting_actions,
        strategy.root_cause_action,
        ...(strategy.context_action ? [strategy.context_action] : [])
      ],
      contextual_factors: {
        primary_focus: reasoning.primary_focus,
        context_modifications: adaptations
      },
      wellness_focus: reasoning.why_selected,
      created_at: new Date().toISOString()
    }
    
    return plan
  }

  /**
   * Analyze check-in data to identify primary concerns and severity
   */
  private static analyzeSymptoms(checkin: DailyCheckin): SymptomAnalysis {
    const scores = CheckinAnalyzer.convertCheckinToScores(checkin)
    
    // Find the lowest scoring (most problematic) area
    const symptoms = Object.entries(scores)
      .filter(([key]) => key !== 'overall_wellness')
      .map(([area, score]) => ({
        area: area.replace('_', ' '),
        score: score as number,
        weight: this.SYMPTOM_WEIGHTS[area as keyof typeof this.SYMPTOM_WEIGHTS] || 0.1
      }))
      .sort((a, b) => (a.score * a.weight) - (b.score * b.weight))
    
    const primarySymptom = symptoms[0]
    const severityScore = primarySymptom.score
    
    // Determine urgency based on severity and affected areas
    const criticalAreas = symptoms.filter(s => s.score <= this.SEVERITY_THRESHOLDS.critical)
    const moderateAreas = symptoms.filter(s => 
      s.score <= this.SEVERITY_THRESHOLDS.moderate && 
      s.score > this.SEVERITY_THRESHOLDS.critical
    )
    
    let urgency: 'low' | 'moderate' | 'high' = 'low'
    if (criticalAreas.length >= 2) urgency = 'high'
    else if (criticalAreas.length >= 1 || moderateAreas.length >= 3) urgency = 'moderate'
    
    return {
      primary_concern: primarySymptom.area,
      severity_score: severityScore,
      affected_areas: [...criticalAreas, ...moderateAreas.slice(0, 2)].map(s => s.area),
      urgency
    }
  }

  /**
   * Intelligent action selection algorithm
   */
  private static selectActions(
    constitution: ConstitutionResult,
    symptoms: SymptomAnalysis,
    contextModifiers: any,
    adaptations: string[],
    previousPlans?: DailyPlan[]
  ): SelectionStrategy {
    const maxDifficulty = this.getDifficultyLimit(contextModifiers, symptoms.urgency)
    const usedActionIds = this.getRecentlyUsedActions(previousPlans)
    
    // 1. PRIMARY ACTION: Address most severe symptom
    const primaryConditions = this.mapSymptomToConditions(symptoms.primary_concern)
    const primaryCandidates = ActionLibrary.getRecommendedActions(
      constitution.dominant as any,
      10,
      primaryConditions,
      maxDifficulty
    ).filter(action => !usedActionIds.has(action.id))
    
    const primaryAction = primaryCandidates[0] || this.getFallbackAction('stress', constitution.dominant, maxDifficulty)
    
    // 2. SUPPORTING ACTIONS: Balance across wellness areas
    const supportingActions = this.selectSupportingActions(
      constitution,
      symptoms,
      maxDifficulty,
      usedActionIds,
      [primaryAction.id]
    )
    
    // 3. ROOT CAUSE ACTION: Constitution-specific for underlying imbalance
    const rootCauseAction = this.selectRootCauseAction(
      constitution,
      maxDifficulty,
      usedActionIds,
      [primaryAction.id, ...supportingActions.map(a => a.id)]
    )
    
    // 4. CONTEXT ACTION: Adapted for current life situation (optional)
    const contextAction = this.selectContextAction(
      contextModifiers,
      adaptations,
      maxDifficulty,
      usedActionIds,
      [primaryAction.id, ...supportingActions.map(a => a.id), rootCauseAction.id]
    )
    
    // 5. Calculate confidence score
    const confidenceScore = this.calculateConfidenceScore(
      primaryAction,
      supportingActions,
      constitution,
      symptoms
    )
    
    return {
      primary_action: primaryAction,
      supporting_actions: supportingActions,
      root_cause_action: rootCauseAction,
      context_action: contextAction,
      confidence_score: confidenceScore
    }
  }

  /**
   * Map symptom areas to actionable conditions
   */
  private static mapSymptomToConditions(symptom: string): string[] {
    const symptomMap: Record<string, string[]> = {
      'energy level': ['fatigue', 'low_energy', 'energy_swings'],
      'mood': ['irritability', 'anxiety', 'mood_swings', 'stress'],
      'sleep quality': ['insomnia', 'restless_sleep', 'sleep_issues'],
      'digestion': ['bloating', 'gas', 'weak_appetite', 'digestive_issues'],
      'bowel movement': ['constipation', 'irregular_bowel', 'digestive_issues'],
      'skin condition': ['dry_skin', 'breakouts', 'inflammation']
    }
    
    return symptomMap[symptom] || ['general_wellness']
  }

  /**
   * Select supporting actions for balanced approach
   */
  private static selectSupportingActions(
    constitution: ConstitutionResult,
    symptoms: SymptomAnalysis,
    maxDifficulty: 1 | 2 | 3,
    usedActionIds: Set<string>,
    excludeIds: string[]
  ): MicroAction[] {
    const supportingActions: MicroAction[] = []
    const targetCategories = this.getBalancedCategories(symptoms.affected_areas)
    const exclude = new Set([...excludeIds])
    
    for (const category of targetCategories) {
      const candidates = ActionLibrary.getActionsByCategory(category as any)
        .filter(action => 
          action.difficulty <= maxDifficulty &&
          !usedActionIds.has(action.id) &&
          !exclude.has(action.id) &&
          (action.archetype_focus === constitution.dominant || action.archetype_focus === 'universal')
        )
      
      if (candidates.length > 0) {
        const selected = candidates[0]
        supportingActions.push(selected)
        exclude.add(selected.id)
        
        if (supportingActions.length >= 2) break
      }
    }
    
    return supportingActions
  }

  /**
   * Select root cause action based on constitution imbalance
   */
  private static selectRootCauseAction(
    constitution: ConstitutionResult,
    maxDifficulty: 1 | 2 | 3,
    usedActionIds: Set<string>,
    excludeIds: string[]
  ): MicroAction {
    const rootCauseConditions = this.getConstitutionRootCauses(constitution.dominant)
    const candidates = ActionLibrary.getRecommendedActions(
      constitution.dominant as any,
      5,
      rootCauseConditions,
      maxDifficulty
    ).filter(action => 
      !usedActionIds.has(action.id) && 
      !excludeIds.includes(action.id)
    )
    
    return candidates[0] || this.getFallbackAction('lifestyle', constitution.dominant, maxDifficulty)
  }

  /**
   * Select context-specific action when relevant
   */
  private static selectContextAction(
    contextModifiers: any,
    adaptations: string[],
    maxDifficulty: 1 | 2 | 3,
    usedActionIds: Set<string>,
    excludeIds: string[]
  ): MicroAction | undefined {
    // Only add context action for specific high-impact situations
    if (contextModifiers.stress_level === 'high') {
      const candidates = ActionLibrary.getActionsByCategory('stress')
        .filter(action => 
          action.difficulty <= maxDifficulty &&
          !usedActionIds.has(action.id) &&
          !excludeIds.includes(action.id) &&
          action.time_minutes <= 3 // Quick stress relief
        )
      
      return candidates[0]
    }
    
    if (adaptations.includes('ultra_quick')) {
      const candidates = ActionLibrary.getAllActions()
        .filter(action => 
          action.time_minutes <= 2 &&
          action.difficulty <= maxDifficulty &&
          !usedActionIds.has(action.id) &&
          !excludeIds.includes(action.id)
        )
      
      return candidates[0]
    }
    
    return undefined
  }

  /**
   * Get difficulty limit based on context and urgency
   */
  private static getDifficultyLimit(contextModifiers: any, urgency: string): 1 | 2 | 3 {
    if (contextModifiers.time_available === 'very_limited') return 1
    if (urgency === 'high') return 2 // Keep it simple when urgent
    if (contextModifiers.stress_level === 'high') return 2
    return 3
  }

  /**
   * Get recently used action IDs to avoid repetition
   */
  private static getRecentlyUsedActions(previousPlans?: DailyPlan[]): Set<string> {
    if (!previousPlans || previousPlans.length === 0) return new Set()
    
    // Look at last 3 days to avoid immediate repetition
    const recentPlans = previousPlans.slice(-3)
    const usedIds = new Set<string>()
    
    recentPlans.forEach(plan => {
      plan.actions.forEach(action => usedIds.add(action.id))
    })
    
    return usedIds
  }

  /**
   * Get balanced categories for supporting actions
   */
  private static getBalancedCategories(affectedAreas: string[]): string[] {
    const categoryMap: Record<string, string[]> = {
      'energy level': ['movement', 'nutrition'],
      'mood': ['mindfulness', 'stress'],
      'sleep quality': ['lifestyle', 'mindfulness'],
      'digestion': ['nutrition', 'movement'],
      'skin condition': ['lifestyle', 'nutrition']
    }
    
    const categories = new Set<string>()
    affectedAreas.forEach(area => {
      const areaCats = categoryMap[area] || ['lifestyle']
      areaCats.forEach(cat => categories.add(cat))
    })
    
    return Array.from(categories).slice(0, 3)
  }

  /**
   * Get root cause conditions for each constitution type
   */
  private static getConstitutionRootCauses(dominant: string): string[] {
    const rootCauseMap: Record<string, string[]> = {
      'wind': ['nervous_tension', 'irregular_routine', 'anxiety'],
      'flame': ['irritability', 'overheating', 'inflammation'],
      'ground': ['sluggish_metabolism', 'heaviness', 'low_motivation'],
      'wind_flame': ['nervous_tension', 'irritability'],
      'flame_ground': ['inflammation', 'sluggish_metabolism'],
      'wind_ground': ['anxiety', 'heaviness'],
      'tri_imbalance': ['stress', 'general_imbalance']
    }
    
    return rootCauseMap[dominant] || ['general_wellness']
  }

  /**
   * Get fallback action for edge cases
   */
  private static getFallbackAction(category: string, archetype: string, maxDifficulty: 1 | 2 | 3): MicroAction {
    const fallbacks = ActionLibrary.getActionsByCategory(category as any)
      .filter(action => 
        action.difficulty <= maxDifficulty &&
        (action.archetype_focus === 'universal' || action.archetype_focus === archetype)
      )
    
    return fallbacks[0] || ActionLibrary.getAllActions()[0] // Ultimate fallback
  }

  /**
   * Calculate confidence score for recommendation quality
   */
  private static calculateConfidenceScore(
    primaryAction: MicroAction,
    supportingActions: MicroAction[],
    constitution: ConstitutionResult,
    symptoms: SymptomAnalysis
  ): number {
    let confidence = 0.5 // Base confidence
    
    // Boost confidence for archetype match
    if (primaryAction.archetype_focus === constitution.dominant) confidence += 0.2
    
    // Boost for clear symptom targeting
    const primaryConditions = this.mapSymptomToConditions(symptoms.primary_concern)
    if (primaryAction.best_for.some(benefit => 
      primaryConditions.some(condition => benefit.includes(condition))
    )) {
      confidence += 0.2
    }
    
    // Boost for balanced action selection
    const categories = new Set([primaryAction.category, ...supportingActions.map(a => a.category)])
    confidence += Math.min(categories.size * 0.05, 0.15)
    
    // Reduce confidence for high urgency (less certainty)
    if (symptoms.urgency === 'high') confidence -= 0.1
    
    return Math.max(0.1, Math.min(1.0, confidence))
  }

  /**
   * Generate reasoning for recommendation choices
   */
  private static generateReasoning(
    constitution: ConstitutionResult,
    symptoms: SymptomAnalysis,
    strategy: SelectionStrategy
  ): RecommendationReasoning {
    const archetypeName = constitution.archetype_name
    const primaryConcern = symptoms.primary_concern
    
    const primary_focus = `Addressing ${primaryConcern} (severity: ${6 - symptoms.severity_score}/5) for ${archetypeName}`
    
    const why_selected = symptoms.urgency === 'high'
      ? `Your ${primaryConcern} needs immediate attention. These actions provide quick relief while supporting your ${archetypeName} constitution.`
      : `Today's focus balances your ${primaryConcern} concerns with your ${archetypeName} needs for sustained wellness.`
    
    const context_considerations = [
      `Tailored for ${archetypeName} constitution`,
      `Addresses current ${primaryConcern} imbalance`,
      `Balanced approach across ${strategy.supporting_actions.length + 2} wellness areas`
    ]
    
    const expected_outcomes = [
      `Improved ${primaryConcern} within 1-3 days`,
      'Better overall energy and mood balance',
      'Stronger constitutional resilience over time'
    ]
    
    return {
      primary_focus,
      why_selected,
      context_considerations,
      expected_outcomes
    }
  }

  /**
   * Seasonal and environmental considerations (future enhancement)
   */
  private static applySeasonalConsiderations(actions: MicroAction[], season?: string): MicroAction[] {
    // TODO: Implement seasonal adjustments
    // - Summer: More cooling actions for all types
    // - Winter: More warming actions for all types  
    // - Rainy season: More grounding actions for Wind types
    return actions
  }

  /**
   * Progressive difficulty scaling (future enhancement)
   */
  private static applyProgressiveScaling(actions: MicroAction[], userHistory?: any): MicroAction[] {
    // TODO: Implement progressive difficulty
    // - Start with difficulty 1 actions for new users
    // - Gradually increase difficulty based on completion rates
    // - Adapt to user's demonstrated capacity
    return actions
  }
}