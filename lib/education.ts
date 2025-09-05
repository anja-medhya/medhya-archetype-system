import { ConstitutionResult, MicroAction, DailyCheckin, WeeklyInsight } from '@/types'

// Educational content types
export interface EducationalContent {
  id: string
  title: string
  level: 1 | 2 | 3
  category: 'constitution' | 'action_explanation' | 'pattern_insight' | 'seasonal' | 'lifestyle' | 'science'
  constitution_focus?: 'wind' | 'flame' | 'ground' | 'universal'
  content: {
    simple: string // Level 1 content
    detailed: string // Level 2 content  
    advanced: string // Level 3 content
  }
  examples: {
    wind?: string
    flame?: string
    ground?: string
    universal?: string
  }
  related_actions?: string[] // Action IDs
  prerequisites?: string[] // Other content IDs needed first
  engagement_triggers: string[] // What triggers this content
  seasonal_relevance?: 'spring' | 'summer' | 'fall' | 'winter' | 'year-round'
}

export interface UserEngagement {
  user_id: string
  content_interactions: Map<string, {
    views: number
    time_spent: number // seconds
    depth_reached: 1 | 2 | 3
    last_viewed: string
    completed: boolean
  }>
  current_learning_level: 1 | 2 | 3
  constitution_understanding_score: number // 0-1
  preferred_learning_style: 'visual' | 'detailed' | 'practical'
  engagement_consistency: number // 0-1 based on regular learning
  advanced_unlocked: boolean
}

export class EducationalContentSystem {
  private static readonly CONTENT_LIBRARY: EducationalContent[] = [
    // Constitution Education
    {
      id: 'constitution_wind_basics',
      title: 'Understanding Your Wind Constitution',
      level: 1,
      category: 'constitution',
      constitution_focus: 'wind',
      content: {
        simple: 'Your Wind constitution means you have qualities like movement, creativity, and changeability. When balanced, you\'re energetic and adaptable. When imbalanced, you may feel scattered, anxious, or irregular.',
        detailed: 'Wind constitution (Vata dosha) governs movement, communication, and nervous system function. Your Wind nature makes you quick-thinking and adaptable, but also prone to variability in energy, mood, and routine. Imbalances often show as anxiety, insomnia, irregular digestion, and difficulty maintaining consistent habits.',
        advanced: 'Vata dosha is composed of Wind and Space elements, governing all movement in the body - from breath and circulation to nerve impulses and elimination. Your Wind constitution creates natural tendencies toward: catabolism (breakdown), variable appetite and digestion, quick mental processing, and sensitivity to environmental changes. Understanding these patterns helps you choose grounding, warming practices that support your natural constitution while preventing excess mobility and depletion.'
      },
      examples: {
        wind: 'Like wind, you\'re naturally changeable - this is your strength when directed, but creates chaos when scattered.',
        universal: 'Wind types thrive with routine and grounding practices, like consistent meal times and calming evening rituals.'
      },
      engagement_triggers: ['constitution_assessment_completed', 'wind_dominant_result'],
      seasonal_relevance: 'year-round'
    },
    {
      id: 'constitution_flame_basics', 
      title: 'Understanding Your Flame Constitution',
      level: 1,
      category: 'constitution',
      constitution_focus: 'flame',
      content: {
        simple: 'Your Flame constitution gives you intensity, focus, and strong digestion. When balanced, you\'re driven and sharp. When imbalanced, you may feel irritable, overheated, or burned out.',
        detailed: 'Flame constitution (Pitta dosha) governs transformation, metabolism, and intelligence. Your Flame nature makes you naturally focused and goal-oriented, but also prone to overheating - physically and emotionally. Imbalances often appear as irritability, acidity, inflammation, and perfectionist tendencies that lead to burnout.',
        advanced: 'Pitta dosha combines Flame and Water elements, governing all transformation in the body - from digestion and metabolism to enzymatic processes and cellular intelligence. Your Flame constitution creates natural tendencies toward: strong metabolism and appetite, sharp mental discrimination, leadership qualities, and sensitivity to heat and intensity. Balancing practices focus on cooling, moderating intensity, and preventing the accumulation of heat that leads to inflammation and irritability.'
      },
      examples: {
        flame: 'Like a focused flame, you can accomplish much, but need cooling practices to prevent burning too hot.',
        universal: 'Flame types benefit from cooling foods, moderate exercise, and stress management to channel their intensity constructively.'
      },
      engagement_triggers: ['constitution_assessment_completed', 'flame_dominant_result'],
      seasonal_relevance: 'year-round'
    },
    {
      id: 'constitution_ground_basics',
      title: 'Understanding Your Ground Constitution', 
      level: 1,
      category: 'constitution',
      constitution_focus: 'ground',
      content: {
        simple: 'Your Ground constitution provides stability, strength, and endurance. When balanced, you\'re calm and steady. When imbalanced, you may feel heavy, sluggish, or stuck.',
        detailed: 'Ground constitution (Kapha dosha) governs structure, immunity, and emotional stability. Your Ground nature makes you naturally calm and enduring, but also prone to inertia and accumulation. Imbalances often manifest as weight gain, lethargy, congestion, and resistance to change or new routines.',
        advanced: 'Kapha dosha combines Ground and Water elements, governing all structure and cohesion in the body - from bones and tissues to immune function and emotional resilience. Your Ground constitution creates natural tendencies toward: stable metabolism (but slow when imbalanced), strong immunity, emotional steadiness, and resistance to change. Balancing practices emphasize stimulation, warmth, and movement to prevent stagnation while honoring your natural need for stability and routine.'
      },
      examples: {
        ground: 'Like rich soil, you provide stability and nourishment, but need stimulation to prevent stagnation.',
        universal: 'Ground types thrive with energizing practices, lighter foods, and activities that create gentle momentum and warmth.'
      },
      engagement_triggers: ['constitution_assessment_completed', 'ground_dominant_result'],
      seasonal_relevance: 'year-round'
    },

    // Action Explanations
    {
      id: 'breathing_science',
      title: 'Why Breathing Exercises Work',
      level: 1,
      category: 'action_explanation',
      constitution_focus: 'universal',
      content: {
        simple: 'Deep breathing activates your body\'s relaxation response. It sends a signal to your brain that you\'re safe, which reduces stress hormones and calms your nervous system.',
        detailed: 'Controlled breathing stimulates the vagus nerve, which activates the parasympathetic nervous system - your body\'s "rest and digest" mode. This decreases cortisol, lowers blood pressure, and improves heart rate variability. Different breathing patterns have different effects: slow exhales increase relaxation, while rhythmic breathing can boost focus and energy.',
        advanced: 'Pranayama (breath control) works through multiple mechanisms: mechanically stimulating the vagus nerve through diaphragmatic movement, biochemically altering CO2/O2 ratios to influence brain chemistry, and energetically directing prana (life force) through the body\'s subtle channels (nadis). Different techniques target specific imbalances: Nadi Shodhana (alternate nostril) balances nervous system, Bhramari (humming breath) stimulates nitric oxide production, and Kapalabhati (fire breath) increases metabolic fire and mental clarity.'
      },
      examples: {
        wind: 'For Wind types, longer exhales (like 4-count in, 8-count out) are especially calming and grounding.',
        flame: 'Flame types benefit from cooling breaths like Sheetali (tongue curl breathing) to reduce internal heat.',
        ground: 'Ground types can use energizing breaths like Bhastrika (bellows breath) to stimulate circulation and motivation.'
      },
      related_actions: ['diaphragmatic_breathing', 'humming_breath', 'cooling_breath'],
      engagement_triggers: ['breathing_action_completed', 'stress_management_interest'],
      seasonal_relevance: 'year-round'
    },

    {
      id: 'digestion_timing_science',
      title: 'The Science of Meal Timing',
      level: 2,
      category: 'action_explanation', 
      constitution_focus: 'universal',
      content: {
        simple: 'Your digestive system has natural rhythms. Eating your largest meal when digestion is strongest (around noon) and lighter meals when it\'s weaker helps your body process food more efficiently.',
        detailed: 'Digestive fire (Agni) follows circadian rhythms, peaking around midday when stomach acid production and enzyme activity are highest. Your liver\'s detox functions are most active at night, so late eating interferes with this process. Meal timing also affects blood sugar stability, insulin sensitivity, and the gut microbiome\'s daily cycles.',
        advanced: 'Agni (digestive fire) has four main states: balanced (sama), irregular (vishama), intense (tikshna), and slow (manda). Each constitution has different Agni tendencies - Wind types tend toward irregular, Flame types toward intense, Ground types toward slow. Optimal meal timing considers not just circadian biology but individual Agni patterns: Wind types need regular meal timing for stability, Flame types need cooling foods at peak digestion times, Ground types need lighter breakfasts to stimulate sluggish morning Agni.'
      },
      examples: {
        wind: 'Regular meal timing is crucial for Wind types - skipping meals can increase anxiety and destabilize energy.',
        flame: 'Flame types can handle larger meals at noon but should avoid spicy foods when Agni is naturally high.',
        ground: 'Ground types often feel better skipping breakfast or having something very light to allow digestive fire to build.'
      },
      related_actions: ['meal_timing', 'digestive_prep', 'light_dinner'],
      engagement_triggers: ['digestion_issues_noted', 'meal_timing_actions_completed'],
      prerequisites: ['constitution_basics'],
      seasonal_relevance: 'year-round'
    },

    // Pattern Insights
    {
      id: 'sleep_energy_connection',
      title: 'How Sleep Quality Affects Your Energy',
      level: 2,
      category: 'pattern_insight',
      constitution_focus: 'universal',
      content: {
        simple: 'Poor sleep doesn\'t just make you tired - it affects your mood, digestion, and ability to handle stress. Good sleep is like charging your battery; it gives you energy for everything else.',
        detailed: 'Sleep is when your body repairs tissues, consolidates memories, and resets neurotransmitter levels. Poor sleep disrupts cortisol rhythms, making you feel wired but tired. It also affects leptin and ghrelin (hunger hormones), explaining why bad sleep leads to cravings. Your constitution influences your natural sleep patterns and what disrupts them most.',
        advanced: 'Sleep governs the restoration of Ojas (vital essence) and the processing of Ama (toxins accumulated during daily activity). Each constitution has different sleep vulnerabilities: Wind types are prone to racing minds and light sleep due to excess mental movement; Flame types may experience hot, restless sleep and vivid dreams from excess mental fire; Ground types may oversleep or have difficulty waking due to excess heaviness. Understanding your constitutional sleep patterns helps you choose appropriate sleep hygiene practices.'
      },
      examples: {
        wind: 'Wind types often notice that poor sleep makes their anxiety and scattered thinking much worse the next day.',
        flame: 'Flame types may find that sleep problems increase their irritability and digestive heat significantly.',
        ground: 'Ground types might notice that poor sleep makes them feel much heavier and more sluggish than other types.'
      },
      engagement_triggers: ['sleep_energy_correlation_detected', 'sleep_issues_pattern'],
      prerequisites: ['constitution_basics'],
      seasonal_relevance: 'year-round'
    },

    // Seasonal Content
    {
      id: 'seasonal_flame_summer',
      title: 'Managing Flame Constitution in Summer',
      level: 2,
      category: 'seasonal',
      constitution_focus: 'flame',
      content: {
        simple: 'Summer naturally increases heat in everyone, but Flame types feel it most. Focus on cooling foods, avoiding midday sun, and gentle exercise to stay balanced.',
        detailed: 'Summer is Pitta season - hot, bright, and intense. Flame constitutions are most likely to experience aggravation during this time through increased irritability, skin problems, and digestive issues. The key is reducing internal heat through diet (sweet, bitter tastes), lifestyle (early morning exercise, afternoon rest), and environment (cool, peaceful spaces).',
        advanced: 'Summer represents peak solar energy and Pitta accumulation in nature. Flame constitutions must balance their natural solar affinity with cooling practices to prevent Pitta vitiation. This includes: consuming naturally cooling foods (not ice-cold, which impairs Agni), timing activities for cooler parts of the day, practicing moon-gazing or other cooling visual practices, and emphasizing bitter and astringent tastes that naturally reduce internal heat. The goal is maintaining Flame\'s positive qualities (focus, metabolism, leadership) while preventing overheating.'
      },
      examples: {
        flame: 'You might notice you\'re more irritable or get skin breakouts more easily in hot weather - this is your Flame nature responding to external heat.',
        universal: 'Even non-Flame types can benefit from cooling practices in summer, but Flame types need them most consistently.'
      },
      engagement_triggers: ['summer_season', 'flame_constitution', 'heat_related_symptoms'],
      prerequisites: ['constitution_flame_basics'],
      seasonal_relevance: 'summer'
    },

    // Advanced Concepts
    {
      id: 'constitutional_evolution',
      title: 'How Your Constitution Can Evolve',
      level: 3,
      category: 'constitution',
      constitution_focus: 'universal',
      content: {
        simple: 'While your basic constitution stays the same, your current balance can shift based on life circumstances, stress, and habits. Understanding these shifts helps you adapt your wellness practices.',
        detailed: 'Your Prakriti (birth constitution) remains constant, but your Vikriti (current state) fluctuates based on lifestyle, stress, age, and environment. Major life changes, chronic stress, or sustained imbalanced habits can create long-term shifts that may require different approaches. Regular assessment helps you distinguish between temporary imbalances and deeper constitutional shifts.',
        advanced: 'Prakriti represents your constitutional blueprint established at conception, while Vikriti reflects your current doshic state influenced by Kala (time/age), Desha (place/environment), and Ahara-Vihara (diet and lifestyle). Advanced practitioners learn to distinguish between: acute Vikriti (temporary imbalances requiring immediate correction), chronic Vikriti (long-term patterns requiring sustained intervention), and apparent Prakriti shifts (which may indicate need for constitutional reassessment). Understanding these layers allows for precise, individualized treatment protocols.'
      },
      examples: {
        universal: 'Someone with Wind constitution might develop Flame-like symptoms during high-stress periods, requiring temporary Flame-balancing practices while maintaining underlying Wind-supporting routines.'
      },
      engagement_triggers: ['long_term_pattern_shifts', 'advanced_interest', 'reassessment_suggested'],
      prerequisites: ['constitution_basics', 'pattern_recognition_familiarity'],
      seasonal_relevance: 'year-round'
    }
  ]

  /**
   * Get educational content appropriate for user's level and constitution
   */
  static getPersonalizedContent(
    contentId: string,
    userEngagement: UserEngagement,
    constitution: ConstitutionResult,
    currentSeason?: string
  ): {
    content: string
    examples: string[]
    level: 1 | 2 | 3
    canAdvance: boolean
    relatedContent: string[]
  } {
    const contentItem = this.CONTENT_LIBRARY.find(item => item.id === contentId)
    if (!contentItem) {
      return {
        content: 'Content not found',
        examples: [],
        level: 1,
        canAdvance: false,
        relatedContent: []
      }
    }

    // Determine appropriate level
    const userLevel = this.determineContentLevel(contentItem, userEngagement)
    
    // Get level-appropriate content
    const content = userLevel === 1 ? contentItem.content.simple :
                   userLevel === 2 ? contentItem.content.detailed :
                   contentItem.content.advanced

    // Get constitution-specific examples
    const examples = this.getConstitutionExamples(contentItem, constitution)

    // Check if user can advance to next level
    const canAdvance = userLevel < 3 && this.canUserAdvanceLevel(contentItem.id, userEngagement)

    // Get related content recommendations
    const relatedContent = this.getRelatedContent(contentItem, constitution, userEngagement)

    return {
      content,
      examples,
      level: userLevel,
      canAdvance,
      relatedContent
    }
  }

  /**
   * Get content triggered by user actions or patterns
   */
  static getTriggeredContent(
    trigger: string,
    constitution: ConstitutionResult,
    userEngagement: UserEngagement,
    currentSeason?: string
  ): EducationalContent[] {
    return this.CONTENT_LIBRARY.filter(content => {
      // Check if trigger matches
      const triggerMatch = content.engagement_triggers.includes(trigger)
      
      // Check constitution relevance
      const constitutionMatch = !content.constitution_focus || 
                               content.constitution_focus === constitution.dominant ||
                               content.constitution_focus === 'universal'
      
      // Check seasonal relevance
      const seasonalMatch = !content.seasonal_relevance ||
                           content.seasonal_relevance === 'year-round' ||
                           content.seasonal_relevance === currentSeason
      
      // Check if prerequisites are met
      const prerequisitesMet = !content.prerequisites ||
                              content.prerequisites.every(prereq => 
                                userEngagement.content_interactions.has(prereq) &&
                                userEngagement.content_interactions.get(prereq)?.completed
                              )
      
      // Check if level is appropriate
      const levelAppropriate = content.level <= userEngagement.current_learning_level ||
                              (content.level === 2 && userEngagement.constitution_understanding_score > 0.6) ||
                              (content.level === 3 && userEngagement.advanced_unlocked)

      return triggerMatch && constitutionMatch && seasonalMatch && prerequisitesMet && levelAppropriate
    })
  }

  /**
   * Generate contextual educational content for daily plans
   */
  static generateDailyEducation(
    actions: MicroAction[],
    constitution: ConstitutionResult,
    userEngagement: UserEngagement,
    recentInsights?: WeeklyInsight[]
  ): {
    action_explanations: Array<{action_id: string, explanation: string, level: number}>
    pattern_insights: string[]
    constitution_tips: string[]
  } {
    // Generate action explanations
    const action_explanations = actions.map(action => {
      const explanation = this.generateActionExplanation(action, constitution, userEngagement)
      return {
        action_id: action.id,
        explanation: explanation.content,
        level: explanation.level
      }
    })

    // Generate pattern insights from recent data
    const pattern_insights = recentInsights ? 
      this.generatePatternEducation(recentInsights, constitution, userEngagement) : []

    // Generate constitution-specific tips
    const constitution_tips = this.generateDailyConstitutionTips(constitution, userEngagement)

    return {
      action_explanations,
      pattern_insights,
      constitution_tips
    }
  }

  /**
   * Track user engagement with content
   */
  static trackEngagement(
    userId: string,
    contentId: string,
    timeSpent: number,
    depthReached: 1 | 2 | 3,
    completed: boolean,
    userEngagement: UserEngagement
  ): UserEngagement {
    const interaction = userEngagement.content_interactions.get(contentId) || {
      views: 0,
      time_spent: 0,
      depth_reached: 1,
      last_viewed: new Date().toISOString(),
      completed: false
    }

    // Update interaction data
    interaction.views++
    interaction.time_spent += timeSpent
    interaction.depth_reached = Math.max(interaction.depth_reached, depthReached) as 1 | 2 | 3
    interaction.last_viewed = new Date().toISOString()
    interaction.completed = completed || interaction.completed

    userEngagement.content_interactions.set(contentId, interaction)

    // Update user's overall learning metrics
    userEngagement = this.updateLearningMetrics(userEngagement)

    return userEngagement
  }

  /**
   * Determine if user should advance to next learning level
   */
  static shouldAdvanceLevel(userEngagement: UserEngagement): {
    shouldAdvance: boolean
    newLevel?: 1 | 2 | 3
    reason: string
  } {
    const totalInteractions = Array.from(userEngagement.content_interactions.values())
    const completedContent = totalInteractions.filter(i => i.completed).length
    const avgTimePerContent = totalInteractions.length > 0 ?
      totalInteractions.reduce((sum, i) => sum + i.time_spent, 0) / totalInteractions.length : 0

    // Advance to Level 2
    if (userEngagement.current_learning_level === 1) {
      if (completedContent >= 3 && 
          userEngagement.constitution_understanding_score > 0.7 &&
          avgTimePerContent > 60) { // At least 1 minute average engagement
        return {
          shouldAdvance: true,
          newLevel: 2,
          reason: 'You\'ve shown consistent engagement and understanding of basic concepts'
        }
      }
    }

    // Advance to Level 3
    if (userEngagement.current_learning_level === 2) {
      if (completedContent >= 8 && 
          userEngagement.engagement_consistency > 0.8 &&
          avgTimePerContent > 120) { // At least 2 minutes average engagement
        return {
          shouldAdvance: true,
          newLevel: 3,
          reason: 'You\'ve demonstrated deep interest and consistent learning - advanced concepts unlocked!'
        }
      }
    }

    return {
      shouldAdvance: false,
      reason: userEngagement.current_learning_level === 3 ? 
        'You\'re already at the advanced level' : 
        'Keep exploring to unlock deeper concepts'
    }
  }

  /**
   * Helper methods
   */
  private static determineContentLevel(
    contentItem: EducationalContent,
    userEngagement: UserEngagement
  ): 1 | 2 | 3 {
    // If user has interacted with this content before, use their reached depth
    const previousInteraction = userEngagement.content_interactions.get(contentItem.id)
    if (previousInteraction && previousInteraction.depth_reached > 1) {
      return Math.min(previousInteraction.depth_reached, userEngagement.current_learning_level) as 1 | 2 | 3
    }

    // Otherwise use user's current level, but not higher than content's max level
    return Math.min(userEngagement.current_learning_level, contentItem.level) as 1 | 2 | 3
  }

  private static getConstitutionExamples(
    contentItem: EducationalContent,
    constitution: ConstitutionResult
  ): string[] {
    const examples: string[] = []
    
    // Add constitution-specific example
    const constitutionExample = contentItem.examples[constitution.dominant as keyof typeof contentItem.examples]
    if (constitutionExample) {
      examples.push(constitutionExample)
    }
    
    // Add universal example if available and different
    if (contentItem.examples.universal && contentItem.examples.universal !== constitutionExample) {
      examples.push(contentItem.examples.universal)
    }

    return examples
  }

  private static canUserAdvanceLevel(contentId: string, userEngagement: UserEngagement): boolean {
    const interaction = userEngagement.content_interactions.get(contentId)
    return !!(interaction && interaction.time_spent > 30 && interaction.views >= 2)
  }

  private static getRelatedContent(
    contentItem: EducationalContent,
    constitution: ConstitutionResult,
    userEngagement: UserEngagement
  ): string[] {
    // Find content with similar categories, constitution focus, or related actions
    return this.CONTENT_LIBRARY
      .filter(item => 
        item.id !== contentItem.id &&
        (item.category === contentItem.category ||
         item.constitution_focus === constitution.dominant ||
         item.related_actions?.some(action => contentItem.related_actions?.includes(action)))
      )
      .filter(item => item.level <= userEngagement.current_learning_level)
      .slice(0, 3)
      .map(item => item.id)
  }

  private static generateActionExplanation(
    action: MicroAction,
    constitution: ConstitutionResult,
    userEngagement: UserEngagement
  ): { content: string, level: number } {
    const level = userEngagement.current_learning_level
    
    if (level === 1) {
      return {
        content: action.why_practical,
        level: 1
      }
    } else if (level === 2) {
      return {
        content: `${action.why_practical} From a traditional perspective: ${action.why_traditional}`,
        level: 2
      }
    } else {
      // Level 3 - combine practical, traditional, and constitution-specific insights
      const constitutionInsight = this.getConstitutionSpecificInsight(action, constitution)
      return {
        content: `${action.why_practical} Traditional wisdom: ${action.why_traditional} For your ${constitution.archetype_name} constitution: ${constitutionInsight}`,
        level: 3
      }
    }
  }

  private static getConstitutionSpecificInsight(action: MicroAction, constitution: ConstitutionResult): string {
    const insights = {
      wind: `This practice helps ground your naturally mobile Wind energy and creates the stability your constitution needs.`,
      flame: `This practice provides the cooling and moderation that helps balance your naturally intense Flame energy.`,
      ground: `This practice offers the gentle stimulation and warmth that supports your naturally stable but sometimes sluggish Ground energy.`
    }

    return insights[constitution.dominant as keyof typeof insights] || 
           `This practice supports balance for your ${constitution.archetype_name} constitution.`
  }

  private static generatePatternEducation(
    insights: WeeklyInsight[],
    constitution: ConstitutionResult,
    userEngagement: UserEngagement
  ): string[] {
    const education: string[] = []
    
    if (insights.length > 0) {
      const latestInsight = insights[insights.length - 1]
      
      // Generate education based on patterns
      latestInsight.patterns.forEach(pattern => {
        if (pattern.trend === 'improving') {
          education.push(`Your ${pattern.category} is improving - this shows your ${constitution.archetype_name} constitution is finding better balance.`)
        } else if (pattern.trend === 'declining') {
          education.push(`The decline in ${pattern.category} may indicate your ${constitution.archetype_name} constitution needs more targeted support in this area.`)
        }
      })
    }

    return education.slice(0, 2) // Limit to 2 insights
  }

  private static generateDailyConstitutionTips(
    constitution: ConstitutionResult,
    userEngagement: UserEngagement
  ): string[] {
    const level = userEngagement.current_learning_level
    
    const tips = {
      wind: {
        1: ['Stay consistent with your routines - your Wind nature thrives on regularity'],
        2: ['Your Wind constitution benefits most from warm, grounding practices that counteract natural variability'],
        3: ['As a Wind type, you\'re naturally catabolic - focus on nourishing, building practices to maintain strength']
      },
      flame: {
        1: ['Take breaks to cool down - your Flame nature can overheat with too much intensity'],
        2: ['Your Flame constitution excels with moderate, cooling practices that channel your natural drive constructively'],
        3: ['Your Pitta nature transforms everything efficiently - be mindful of what you consume mentally and physically']
      },
      ground: {
        1: ['Keep moving gently - your Ground nature can become stuck without regular activity'],
        2: ['Your Ground constitution responds well to stimulating, warming practices that prevent stagnation'],
        3: ['Your Kapha nature builds and maintains - use this strength while preventing excess accumulation']
      }
    }

    const constitutionTips = tips[constitution.dominant as keyof typeof tips] || tips['wind']
    return constitutionTips[level as keyof typeof constitutionTips] || constitutionTips[1]
  }

  private static updateLearningMetrics(userEngagement: UserEngagement): UserEngagement {
    const interactions = Array.from(userEngagement.content_interactions.values())
    
    // Calculate constitution understanding score
    const constitutionInteractions = interactions.filter(i => 
      this.CONTENT_LIBRARY.find(c => c.id === i.last_viewed)?.category === 'constitution'
    )
    userEngagement.constitution_understanding_score = Math.min(
      constitutionInteractions.length * 0.2, 1
    )

    // Calculate engagement consistency (based on regular interaction over time)
    const recentInteractions = interactions.filter(i => {
      const daysSince = (Date.now() - new Date(i.last_viewed).getTime()) / (1000 * 60 * 60 * 24)
      return daysSince <= 7
    })
    userEngagement.engagement_consistency = Math.min(recentInteractions.length * 0.2, 1)

    // Check if advanced content should be unlocked
    if (!userEngagement.advanced_unlocked && 
        userEngagement.current_learning_level >= 2 &&
        userEngagement.engagement_consistency > 0.7) {
      userEngagement.advanced_unlocked = true
    }

    return userEngagement
  }

  /**
   * Create initial user engagement profile
   */
  static createUserEngagement(userId: string): UserEngagement {
    return {
      user_id: userId,
      content_interactions: new Map(),
      current_learning_level: 1,
      constitution_understanding_score: 0,
      preferred_learning_style: 'practical',
      engagement_consistency: 0,
      advanced_unlocked: false
    }
  }

  /**
   * Get learning path recommendations for user
   */
  static getLearningPath(
    constitution: ConstitutionResult,
    userEngagement: UserEngagement
  ): {
    next_recommended: string[]
    prerequisites_needed: string[]
    advanced_available: string[]
  } {
    const appropriate_content = this.CONTENT_LIBRARY.filter(content => {
      const levelMatch = content.level <= userEngagement.current_learning_level
      const constitutionMatch = !content.constitution_focus ||
                               content.constitution_focus === constitution.dominant ||
                               content.constitution_focus === 'universal'
      return levelMatch && constitutionMatch
    })

    const completed = new Set(
      Array.from(userEngagement.content_interactions.entries())
        .filter(([_, interaction]) => interaction.completed)
        .map(([id, _]) => id)
    )

    const next_recommended = appropriate_content
      .filter(content => !completed.has(content.id))
      .slice(0, 3)
      .map(content => content.id)

    const prerequisites_needed = this.CONTENT_LIBRARY
      .filter(content => 
        content.prerequisites && 
        !content.prerequisites.every(prereq => completed.has(prereq))
      )
      .map(content => content.id)

    const advanced_available = userEngagement.advanced_unlocked ?
      this.CONTENT_LIBRARY
        .filter(content => content.level === 3)
        .map(content => content.id) : []

    return {
      next_recommended,
      prerequisites_needed,
      advanced_available
    }
  }
}