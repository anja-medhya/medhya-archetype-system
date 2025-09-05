import { UserContext } from '@/types'

export interface ContextualModifier {
  time_available: 'very_limited' | 'limited' | 'moderate' | 'flexible'
  space_available: 'very_limited' | 'limited' | 'home' | 'gym' | 'outdoor'
  energy_timing: 'morning' | 'afternoon' | 'evening' | 'any'
  stress_level: 'low' | 'moderate' | 'high'
  social_energy: 'alone_time' | 'neutral' | 'social_connection'
}

export class ContextIntelligence {
  static analyzeContext(userContext: UserContext): ContextualModifier {
    return {
      time_available: this.assessTimeAvailability(userContext),
      space_available: this.assessSpaceAvailability(userContext), 
      energy_timing: this.assessEnergyTiming(userContext),
      stress_level: this.assessStressLevel(userContext),
      social_energy: this.assessSocialNeeds(userContext)
    }
  }
  
  private static assessTimeAvailability(context: UserContext): ContextualModifier['time_available'] {
    if (context.work_schedule === 'rotating' || (context.current_stressors && context.current_stressors.includes('work_overload'))) {
      return 'very_limited'
    }
    if (context.living_situation === 'family' && (context.current_stressors && context.current_stressors.includes('family_responsibilities'))) {
      return 'limited' 
    }
    if (context.available_resources && context.available_resources.time === 'limited') {
      return 'limited'
    }
    return (context.available_resources && context.available_resources.time) ? context.available_resources.time as ContextualModifier['time_available'] : 'moderate'
  }
  
  private static assessSpaceAvailability(context: UserContext): ContextualModifier['space_available'] {
    if (context.available_resources && context.available_resources.space === 'limited') {
      return 'very_limited'
    }
    return (context.available_resources && context.available_resources.space) ? context.available_resources.space as ContextualModifier['space_available'] : 'home'
  }
  
  private static assessEnergyTiming(context: UserContext): ContextualModifier['energy_timing'] {
    if (context.work_schedule === 'night') return 'afternoon'
    if (context.work_schedule === 'day') return 'morning'
    return 'any'
  }
  
  private static assessStressLevel(context: UserContext): ContextualModifier['stress_level'] {
    const stressCount = context.current_stressors ? context.current_stressors.length : 0
    if (stressCount >= 3) return 'high'
    if (stressCount >= 1) return 'moderate' 
    return 'low'
  }
  
  private static assessSocialNeeds(context: UserContext): ContextualModifier['social_energy'] {
    if (context.living_situation === 'alone' && (context.current_stressors && context.current_stressors.includes('isolation'))) {
      return 'social_connection'
    }
    if (context.living_situation === 'family' || (context.current_stressors && context.current_stressors.includes('social_overwhelm'))) {
      return 'alone_time'
    }
    return 'neutral'
  }
  
  // Generate contextual adaptations for recommendations
  static getContextualAdaptations(context: UserContext): string[] {
    const modifiers = this.analyzeContext(context)
    const adaptations: string[] = []
    
    if (modifiers.time_available === 'very_limited') {
      adaptations.push('ultra_quick') // 1-2 minute actions only
    }
    
    if (modifiers.space_available === 'very_limited') {
      adaptations.push('minimal_space') // Desk/chair/bed only
    }
    
    if (context.work_schedule === 'night') {
      adaptations.push('night_shift') // Schedule-appropriate timing
    }
    
    if (modifiers.stress_level === 'high') {
      adaptations.push('stress_focused') // Prioritize calming actions
    }
    
    if (context.living_situation === 'family') {
      adaptations.push('family_friendly') // Quiet, private actions
    }
    
    return adaptations
  }
}