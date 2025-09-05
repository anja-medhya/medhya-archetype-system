import { EducationalContentSystem, UserEngagement } from './education'
import { ConstitutionResult, MicroAction, DailyPlan, WeeklyInsight } from '@/types'

/**
 * Educational Service - High-level interface for progressive learning system
 */
export class EducationalService {
  /**
   * Initialize learning journey for new user
   */
  static async initializeUserLearning(
    userId: string,
    constitution: ConstitutionResult
  ): Promise<{
    userEngagement: UserEngagement
    welcomeContent: Array<{ contentId: string, content: string, examples: string[] }>
    learningPath: string[]
  }> {
    // Create initial engagement profile
    const userEngagement = EducationalContentSystem.createUserEngagement(userId)
    
    // Get welcome content based on constitution
    const welcomeTrigger = `${constitution.dominant}_dominant_result`
    const welcomeContentItems = EducationalContentSystem.getTriggeredContent(
      welcomeTrigger,
      constitution,
      userEngagement
    )
    
    const welcomeContent = welcomeContentItems.slice(0, 3).map(item => {
      const content = EducationalContentSystem.getPersonalizedContent(
        item.id,
        userEngagement,
        constitution
      )
      return {
        contentId: item.id,
        content: content.content,
        examples: content.examples
      }
    })
    
    // Get initial learning path
    const learningPath = EducationalContentSystem.getLearningPath(constitution, userEngagement)
    
    return {
      userEngagement,
      welcomeContent,
      learningPath: learningPath.next_recommended
    }
  }

  /**
   * Get educational content for daily wellness plan
   */
  static getDailyEducationalContent(
    dailyPlan: DailyPlan,
    constitution: ConstitutionResult,
    userEngagement: UserEngagement,
    recentInsights?: WeeklyInsight[]
  ): {
    actionEducation: Array<{
      actionId: string
      title: string
      explanation: string
      level: number
      canLearnMore: boolean
    }>
    todaysInsight: string | null
    constitutionTip: string
    learningOpportunity?: {
      contentId: string
      title: string
      preview: string
    }
  } {
    // Generate action-specific education
    const dailyEducation = EducationalContentSystem.generateDailyEducation(
      dailyPlan.actions,
      constitution,
      userEngagement,
      recentInsights
    )
    
    const actionEducation = dailyEducation.action_explanations.map((explanation, index) => {
      const action = dailyPlan.actions[index]
      return {
        actionId: action.id,
        title: `Why ${action.action} Works`,
        explanation: explanation.explanation,
        level: explanation.level,
        canLearnMore: userEngagement.current_learning_level < 3
      }
    })
    
    // Get today's main insight
    const todaysInsight = dailyEducation.pattern_insights.length > 0 ?
      dailyEducation.pattern_insights[0] : null
    
    // Get constitution tip for today
    const constitutionTip = dailyEducation.constitution_tips[0] || 
      `Remember: your ${constitution.archetype_name} constitution thrives with consistent, personalized practices.`
    
    // Suggest learning opportunity
    const learningPath = EducationalContentSystem.getLearningPath(constitution, userEngagement)
    const learningOpportunity = learningPath.next_recommended.length > 0 ? {
      contentId: learningPath.next_recommended[0],
      title: this.getContentTitle(learningPath.next_recommended[0]),
      preview: this.getContentPreview(learningPath.next_recommended[0], constitution, userEngagement)
    } : undefined
    
    return {
      actionEducation,
      todaysInsight,
      constitutionTip,
      learningOpportunity
    }
  }

  /**
   * Handle user engaging with educational content
   */
  static async engageWithContent(
    userId: string,
    contentId: string,
    constitution: ConstitutionResult,
    userEngagement: UserEngagement,
    engagementData: {
      timeSpent: number // seconds
      requestedLevel?: 1 | 2 | 3
      completed?: boolean
    }
  ): Promise<{
    content: string
    examples: string[]
    level: 1 | 2 | 3
    canAdvance: boolean
    relatedContent: string[]
    levelUpgrade?: {
      newLevel: 1 | 2 | 3
      message: string
      unlockedContent: string[]
    }
    updatedEngagement: UserEngagement
  }> {
    // Get content at appropriate level
    const personalizedContent = EducationalContentSystem.getPersonalizedContent(
      contentId,
      userEngagement,
      constitution
    )
    
    // Use requested level if specified and appropriate
    const targetLevel = engagementData.requestedLevel && 
      engagementData.requestedLevel <= userEngagement.current_learning_level ?
      engagementData.requestedLevel : personalizedContent.level
    
    // Track engagement
    const updatedEngagement = EducationalContentSystem.trackEngagement(
      userId,
      contentId,
      engagementData.timeSpent,
      targetLevel,
      engagementData.completed || false,
      userEngagement
    )
    
    // Check for level advancement
    const advancement = EducationalContentSystem.shouldAdvanceLevel(updatedEngagement)
    let levelUpgrade = undefined
    
    if (advancement.shouldAdvance && advancement.newLevel) {
      updatedEngagement.current_learning_level = advancement.newLevel
      const unlockedContent = this.getNewlyUnlockedContent(advancement.newLevel, constitution)
      
      levelUpgrade = {
        newLevel: advancement.newLevel,
        message: advancement.reason,
        unlockedContent
      }
    }
    
    return {
      content: personalizedContent.content,
      examples: personalizedContent.examples,
      level: personalizedContent.level,
      canAdvance: personalizedContent.canAdvance,
      relatedContent: personalizedContent.relatedContent,
      levelUpgrade,
      updatedEngagement
    }
  }

  /**
   * Get learning suggestions based on user patterns
   */
  static getPersonalizedLearning(
    constitution: ConstitutionResult,
    userEngagement: UserEngagement,
    recentActions: MicroAction[],
    patterns?: WeeklyInsight[]
  ): {
    priorityContent: string[]
    seasonalContent: string[]
    patternBasedContent: string[]
    nextLevelPreview?: {
      level: number
      availableContent: string[]
      requirements: string
    }
  } {
    // Get priority content based on constitution and engagement
    const learningPath = EducationalContentSystem.getLearningPath(constitution, userEngagement)
    
    // Get seasonal content
    const currentSeason = this.getCurrentSeason()
    const seasonalContent = EducationalContentSystem.getTriggeredContent(
      'seasonal_relevance',
      constitution,
      userEngagement,
      currentSeason
    ).map(content => content.id)
    
    // Get pattern-based content
    let patternBasedContent: string[] = []
    if (patterns && patterns.length > 0) {
      const latestPatterns = patterns[patterns.length - 1]
      if (latestPatterns.wellness_score_change < -0.5) {
        patternBasedContent = EducationalContentSystem.getTriggeredContent(
          'pattern_decline_detected',
          constitution,
          userEngagement
        ).map(content => content.id)
      } else if (latestPatterns.wellness_score_change > 0.5) {
        patternBasedContent = EducationalContentSystem.getTriggeredContent(
          'pattern_improvement_detected',
          constitution,
          userEngagement
        ).map(content => content.id)
      }
    }
    
    // Preview next level if user is close to advancing
    let nextLevelPreview = undefined
    if (userEngagement.current_learning_level < 3) {
      const nextLevel = (userEngagement.current_learning_level + 1) as 1 | 2 | 3
      const advancement = EducationalContentSystem.shouldAdvanceLevel(userEngagement)
      
      nextLevelPreview = {
        level: nextLevel,
        availableContent: this.getContentForLevel(nextLevel, constitution),
        requirements: advancement.reason
      }
    }
    
    return {
      priorityContent: learningPath.next_recommended,
      seasonalContent,
      patternBasedContent,
      nextLevelPreview
    }
  }

  /**
   * Generate learning summary for user dashboard
   */
  static getLearningProgress(
    userEngagement: UserEngagement,
    constitution: ConstitutionResult
  ): {
    currentLevel: number
    progressToNextLevel: number // 0-1
    completedContent: number
    totalAvailableContent: number
    strengths: string[]
    focusAreas: string[]
    achievements: string[]
    nextMilestone: string
  } {
    const interactions = Array.from(userEngagement.content_interactions.values())
    const completedContent = interactions.filter(i => i.completed).length
    
    // Calculate available content for user's level and constitution
    const availableContent = EducationalContentSystem.getLearningPath(constitution, userEngagement)
    const totalAvailableContent = availableContent.next_recommended.length + completedContent
    
    // Calculate progress to next level
    const advancement = EducationalContentSystem.shouldAdvanceLevel(userEngagement)
    const progressToNextLevel = userEngagement.current_learning_level === 3 ? 1 :
      Math.min(userEngagement.engagement_consistency * 0.5 + userEngagement.constitution_understanding_score * 0.5, 1)
    
    // Identify strengths and focus areas
    const strengths: string[] = []
    const focusAreas: string[] = []
    
    if (userEngagement.engagement_consistency > 0.7) {
      strengths.push('Consistent learner')
    } else {
      focusAreas.push('Try to engage with content more regularly')
    }
    
    if (userEngagement.constitution_understanding_score > 0.8) {
      strengths.push('Strong constitutional understanding')
    } else {
      focusAreas.push('Explore more about your constitution type')
    }
    
    // Generate achievements
    const achievements: string[] = []
    if (completedContent >= 3) achievements.push('Knowledge Seeker - Completed 3+ topics')
    if (userEngagement.current_learning_level >= 2) achievements.push('Advanced Learner - Unlocked deeper concepts')
    if (userEngagement.advanced_unlocked) achievements.push('Wellness Expert - Advanced content unlocked')
    
    // Next milestone
    const nextMilestone = advancement.shouldAdvance ? 
      `Ready to advance to Level ${advancement.newLevel}!` :
      advancement.reason
    
    return {
      currentLevel: userEngagement.current_learning_level,
      progressToNextLevel,
      completedContent,
      totalAvailableContent,
      strengths,
      focusAreas,
      achievements,
      nextMilestone
    }
  }

  /**
   * Helper methods
   */
  private static getContentTitle(contentId: string): string {
    const content = EducationalContentSystem['CONTENT_LIBRARY'].find(c => c.id === contentId)
    return content?.title || 'Learning Content'
  }

  private static getContentPreview(
    contentId: string,
    constitution: ConstitutionResult,
    userEngagement: UserEngagement
  ): string {
    const personalizedContent = EducationalContentSystem.getPersonalizedContent(
      contentId,
      userEngagement,
      constitution
    )
    return personalizedContent.content.substring(0, 100) + '...'
  }

  private static getNewlyUnlockedContent(level: 1 | 2 | 3, constitution: ConstitutionResult): string[] {
    return EducationalContentSystem['CONTENT_LIBRARY']
      .filter(content => 
        content.level === level &&
        (!content.constitution_focus || 
         content.constitution_focus === constitution.dominant || 
         content.constitution_focus === 'universal')
      )
      .map(content => content.id)
  }

  private static getCurrentSeason(): string {
    const month = new Date().getMonth()
    if (month >= 2 && month <= 4) return 'spring'
    if (month >= 5 && month <= 7) return 'summer'  
    if (month >= 8 && month <= 10) return 'fall'
    return 'winter'
  }

  private static getContentForLevel(level: 1 | 2 | 3, constitution: ConstitutionResult): string[] {
    return EducationalContentSystem['CONTENT_LIBRARY']
      .filter(content => 
        content.level === level &&
        (!content.constitution_focus || 
         content.constitution_focus === constitution.dominant || 
         content.constitution_focus === 'universal')
      )
      .map(content => content.id)
  }
}

/**
 * Usage Examples and Integration Patterns
 */
export class EducationalUsageExamples {
  /**
   * Example: Initialize learning for new user
   */
  static async newUserLearningJourney(constitution: ConstitutionResult) {
    console.log('📚 New User Learning Journey Example')
    console.log('====================================')
    
    const userId = 'user_example'
    
    // Initialize learning
    const initialization = await EducationalService.initializeUserLearning(userId, constitution)
    
    console.log(`🎯 Learning Level: ${initialization.userEngagement.current_learning_level}`)
    console.log(`📋 Constitution: ${constitution.archetype_name}`)
    console.log(`🎓 Welcome Content (${initialization.welcomeContent.length} items):`)
    
    initialization.welcomeContent.forEach((content, i) => {
      console.log(`  ${i + 1}. ${content.content.substring(0, 80)}...`)
      if (content.examples.length > 0) {
        console.log(`     Example: ${content.examples[0]}`)
      }
    })
    
    console.log(`🗺️  Learning Path: ${initialization.learningPath.join(', ')}`)
    
    return initialization
  }

  /**
   * Example: Daily educational integration
   */
  static dailyEducationIntegration(
    dailyPlan: any, // Mock DailyPlan
    constitution: ConstitutionResult,
    userEngagement: UserEngagement
  ) {
    console.log('\n📖 Daily Education Integration Example')
    console.log('=====================================')
    
    const dailyEducation = EducationalService.getDailyEducationalContent(
      dailyPlan,
      constitution,
      userEngagement
    )
    
    console.log(`📚 Action Education (${dailyEducation.actionEducation.length} explanations):`)
    dailyEducation.actionEducation.forEach((education, i) => {
      console.log(`  ${i + 1}. ${education.title} (Level ${education.level})`)
      console.log(`     ${education.explanation.substring(0, 100)}...`)
    })
    
    if (dailyEducation.todaysInsight) {
      console.log(`💡 Today's Insight: ${dailyEducation.todaysInsight}`)
    }
    
    console.log(`🎯 Constitution Tip: ${dailyEducation.constitutionTip}`)
    
    if (dailyEducation.learningOpportunity) {
      console.log(`🚀 Learning Opportunity: ${dailyEducation.learningOpportunity.title}`)
      console.log(`   ${dailyEducation.learningOpportunity.preview}`)
    }
    
    return dailyEducation
  }

  /**
   * Example: Content engagement workflow
   */
  static async contentEngagementWorkflow(
    userEngagement: UserEngagement,
    constitution: ConstitutionResult
  ) {
    console.log('\n🎓 Content Engagement Workflow Example')
    console.log('=====================================')
    
    const contentId = 'constitution_fire_basics'
    const engagementData = {
      timeSpent: 90, // 1.5 minutes
      requestedLevel: 2,
      completed: true
    }
    
    const result = await EducationalService.engageWithContent(
      'user_example',
      contentId,
      constitution,
      userEngagement,
      engagementData
    )
    
    console.log(`📚 Content Level: ${result.level}`)
    console.log(`📖 Content: ${result.content.substring(0, 150)}...`)
    
    if (result.examples.length > 0) {
      console.log(`💡 Examples:`)
      result.examples.forEach((example, i) => {
        console.log(`   ${i + 1}. ${example}`)
      })
    }
    
    console.log(`🔗 Related Content: ${result.relatedContent.join(', ')}`)
    
    if (result.levelUpgrade) {
      console.log(`🎉 LEVEL UP! Advanced to Level ${result.levelUpgrade.newLevel}`)
      console.log(`   ${result.levelUpgrade.message}`)
      console.log(`   Unlocked: ${result.levelUpgrade.unlockedContent.join(', ')}`)
    }
    
    return result
  }

  /**
   * Example: Learning progress dashboard
   */
  static learningProgressExample(
    userEngagement: UserEngagement,
    constitution: ConstitutionResult
  ) {
    console.log('\n📊 Learning Progress Dashboard Example')
    console.log('=====================================')
    
    const progress = EducationalService.getLearningProgress(userEngagement, constitution)
    
    console.log(`🎯 Current Level: ${progress.currentLevel}/3`)
    console.log(`📈 Progress to Next Level: ${Math.round(progress.progressToNextLevel * 100)}%`)
    console.log(`✅ Completed Content: ${progress.completedContent}/${progress.totalAvailableContent}`)
    
    if (progress.strengths.length > 0) {
      console.log(`💪 Strengths: ${progress.strengths.join(', ')}`)
    }
    
    if (progress.focusAreas.length > 0) {
      console.log(`🎯 Focus Areas: ${progress.focusAreas.join(', ')}`)
    }
    
    if (progress.achievements.length > 0) {
      console.log(`🏆 Achievements: ${progress.achievements.join(', ')}`)
    }
    
    console.log(`🚀 Next Milestone: ${progress.nextMilestone}`)
    
    return progress
  }
}