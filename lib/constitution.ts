import { AssessmentQuestion, AssessmentOption, AssessmentResponse, ConstitutionResult } from '@/types'

// Exact questionnaire from specification
export const CONSTITUTION_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 1,
    question: "Your energy lately feels:",
    options: [
      { id: 'wind_1', text: "Restless, wired but tired, inconsistent", emoji: "🌬", archetype: 'wind' },
      { id: 'flame_1', text: "Intense, easily agitated, burn out quickly", emoji: "🔥", archetype: 'flame' },
      { id: 'ground_1', text: "Heavy, slow, hard to get going", emoji: "🌍", archetype: 'ground' }
    ]
  },
  {
    id: 2,
    question: "Your sleep over the past 2 weeks:",
    options: [
      { id: 'wind_2', text: "Hard to fall/stay asleep, very light", emoji: "🌬", archetype: 'wind' },
      { id: 'flame_2', text: "Short but intense, wake hot/sweaty, vivid dreams", emoji: "🔥", archetype: 'flame' },
      { id: 'ground_2', text: "Deep, long, hard to wake, still groggy", emoji: "🌍", archetype: 'ground' }
    ]
  },
  {
    id: 3,
    question: "Your digestion is mostly:",
    options: [
      { id: 'wind_3', text: "Bloating, gas, irregular appetite", emoji: "🌬", archetype: 'wind' },
      { id: 'flame_3', text: "Strong hunger, acidity/heartburn, loose stools", emoji: "🔥", archetype: 'flame' },
      { id: 'ground_3', text: "Heavy after meals, slow, tendency to constipation", emoji: "🌍", archetype: 'ground' }
    ]
  },
  {
    id: 4,
    question: "Your skin & body temperature lately:",
    options: [
      { id: 'wind_4', text: "Dry, rough, cracking, feeling cold", emoji: "🌬", archetype: 'wind' },
      { id: 'flame_4', text: "Redness, heat, breakouts, sweating easily", emoji: "🔥", archetype: 'flame' },
      { id: 'ground_4', text: "Oily, clammy, puffiness", emoji: "🌍", archetype: 'ground' }
    ]
  },
  {
    id: 5,
    question: "Your mood has been:",
    options: [
      { id: 'wind_5', text: "Anxious, worried, scattered", emoji: "🌬", archetype: 'wind' },
      { id: 'flame_5', text: "Irritable, impatient, critical", emoji: "🔥", archetype: 'flame' },
      { id: 'ground_5', text: "Low, indifferent, unmotivated", emoji: "🌍", archetype: 'ground' }
    ]
  },
  {
    id: 6,
    question: "Your cravings lately:",
    options: [
      { id: 'wind_6', text: "Dry snacks, crunchy foods, stimulants", emoji: "🌬", archetype: 'wind' },
      { id: 'flame_6', text: "Spicy, salty, coffee, strong flavors", emoji: "🔥", archetype: 'flame' },
      { id: 'ground_6', text: "Sweet, heavy, creamy, fried foods", emoji: "🌍", archetype: 'ground' }
    ]
  },
  {
    id: 7,
    question: "Your body feels:",
    options: [
      { id: 'wind_7', text: "Stiff, cracking joints, variable strength", emoji: "🌬", archetype: 'wind' },
      { id: 'flame_7', text: "Warm, tense, inflammation, tight muscles", emoji: "🔥", archetype: 'flame' },
      { id: 'ground_7', text: "Heavy, swollen, sluggish circulation", emoji: "🌍", archetype: 'ground' }
    ]
  },
  {
    id: 8,
    question: "Your stress response has been:",
    options: [
      { id: 'wind_8', text: "Worrying, overthinking, can't switch off", emoji: "🌬", archetype: 'wind' },
      { id: 'flame_8', text: "Snapping at others, overworking, anger", emoji: "🔥", archetype: 'flame' },
      { id: 'ground_8', text: "Shutting down, procrastinating, comfort eating", emoji: "🌍", archetype: 'ground' }
    ]
  },
  {
    id: 9,
    question: "Your concentration is mostly:",
    options: [
      { id: 'wind_9', text: "Restless, hard to focus, too many tabs open", emoji: "🌬", archetype: 'wind' },
      { id: 'flame_9', text: "Laser focus but perfectionist, impatient", emoji: "🔥", archetype: 'flame' },
      { id: 'ground_9', text: "Foggy, dull, slow to start", emoji: "🌍", archetype: 'ground' }
    ]
  },
  {
    id: 10,
    question: "Your body weight & changes lately:",
    options: [
      { id: 'wind_10', text: "Unpredictable, sudden drops, hard to gain", emoji: "🌬", archetype: 'wind' },
      { id: 'flame_10', text: "Stable but stress adds belly weight", emoji: "🔥", archetype: 'flame' },
      { id: 'ground_10', text: "Gradual weight gain, water retention", emoji: "🌍", archetype: 'ground' }
    ]
  }
]

// Archetype interpretations from specification
const ARCHETYPE_INTERPRETATIONS = {
  wind: "Your results show a Wind imbalance (Restless Wind). This often feels like being overstimulated yet depleted at the same time — mind racing, irregular sleep, and variable digestion. When Wind is unsettled, your body and mind lack rhythm and stability. The next steps will focus on calming, grounding, and creating nourishing consistency in food, movement, and rest.",
  
  flame: "Your results show a Flame imbalance (Burning Flame). This often feels like being 'always on' — sharp focus and drive but with irritability, inflammation, or burnout creeping in. Signs like overheating, heartburn, and restless sleep show Flame is running too high. The next steps will focus on cooling and soothing your system while supporting your natural drive in a sustainable way.",
  
  ground: "Your results show a Ground imbalance (Stagnant Ground). This often feels like heaviness — slow energy, sluggish digestion, and difficulty getting momentum. It may show up as weight gain, water retention, or emotional comfort-eating. The next steps will focus on lightening and energizing your system — stimulating movement, metabolism, and clarity without pushing too hard.",
  
  // Mixed combinations
  wind_flame: "Your current state shows both Wind (Restless Wind) and Flame (Burning Flame) imbalances. This often feels like being overstimulated, anxious, and driven at the same time. You may notice scattered energy with irritability or digestive swings (bloating + acidity). The focus will be on cooling, grounding, and steadying your routines.",
  
  flame_ground: "Your results show Flame (Burning Flame) mixed with Ground (Stagnant Ground) imbalances. This often shows up as inner heat building under heaviness — inflammation, fatigue, irritability, and stubborn weight shifts. The focus will be on lightening, cooling, and energizing circulation.",
  
  wind_ground: "Your state reflects a mix of Wind (Restless Wind) and Ground (Stagnant Ground) imbalances. This often feels like being both scattered and stuck — fatigue mixed with anxiety, sluggish digestion but also bloating, and disrupted sleep. Your plan will focus on gentle stimulation with grounding clarity.",
  
  tri_imbalance: "Your results show imbalances across Wind, Flame, and Ground energies. This means your system is currently under higher stress, showing signs of instability on multiple levels — scattered energy, heat/inflammation, and heaviness. The goal will be to simplify, calm, and restore one step at a time, starting with small daily habits."
}

const ARCHETYPE_NAMES = {
  wind: "Restless Wind",
  flame: "Burning Flame", 
  ground: "Stagnant Ground",
  wind_flame: "Storm Energy",
  flame_ground: "Volcano Energy",
  wind_ground: "Cloud Energy",
  tri_imbalance: "Disharmony State"
}

export class ConstitutionAnalyzer {
  static calculateConstitution(responses: AssessmentResponse[]): ConstitutionResult {
    // Count archetype points
    const counts = { wind: 0, flame: 0, ground: 0 }
    
    responses.forEach(response => {
      response.selected_options.forEach(optionId => {
        // Extract archetype from option ID (e.g., 'air_1' -> 'air')
        const archetype = optionId.split('_')[0] as keyof typeof counts
        if (archetype && counts.hasOwnProperty(archetype)) {
          counts[archetype]++
        }
      })
    })
    
    // Convert to percentages
    const total = counts.wind + counts.flame + counts.ground
    const percentages = {
      wind: total > 0 ? Math.round((counts.wind / total) * 100) : 33,
      flame: total > 0 ? Math.round((counts.flame / total) * 100) : 33,
      ground: total > 0 ? Math.round((counts.ground / total) * 100) : 34
    }
    
    // Determine dominant type
    const dominant = this.getDominantType(percentages)
    const archetype_name = ARCHETYPE_NAMES[dominant as keyof typeof ARCHETYPE_NAMES]
    const interpretation = ARCHETYPE_INTERPRETATIONS[dominant as keyof typeof ARCHETYPE_INTERPRETATIONS]
    
    return {
      percentages,
      dominant,
      archetype_name,
      interpretation
    }
  }
  
  private static getDominantType(percentages: { wind: number; flame: number; ground: number }): string {
    const { wind, flame, ground } = percentages
    
    // Check for tri-imbalance (all relatively equal and high stress)
    if (Math.abs(wind - flame) < 15 && Math.abs(flame - ground) < 15 && Math.abs(wind - ground) < 15) {
      return 'tri_imbalance'
    }
    
    // Sort to find highest values
    const sorted = Object.entries(percentages).sort(([,a], [,b]) => b - a)
    const highest = sorted[0][1]
    const secondHighest = sorted[1][1]
    
    // If top two are close (within 10%), it's a mixed type
    if (highest - secondHighest <= 10) {
      const topTwo = sorted.slice(0, 2).map(([type]) => type).sort()
      if (topTwo.includes('wind') && topTwo.includes('flame')) return 'wind_flame'
      if (topTwo.includes('flame') && topTwo.includes('ground')) return 'flame_ground'
      if (topTwo.includes('wind') && topTwo.includes('ground')) return 'wind_ground'
    }
    
    // Single dominant type
    return sorted[0][0]
  }
  
  static getArchetypeName(dominant: string): string {
    return ARCHETYPE_NAMES[dominant as keyof typeof ARCHETYPE_NAMES] || 'Mixed Constitution'
  }
  
  static shouldSuggestRetake(lastAssessment: Date, recentCheckins: any[]): boolean {
    // Suggest retake if:
    // - More than 3 months since last assessment
    // - Major pattern changes detected in check-ins
    const monthsSinceAssessment = (Date.now() - lastAssessment.getTime()) / (1000 * 60 * 60 * 24 * 30)
    
    if (monthsSinceAssessment > 3) return true
    
    // TODO: Add pattern-based suggestion logic using recent check-ins
    return false
  }
}

// Regulatory compliance
export const CONSTITUTION_DISCLAIMER = "This assessment is for self-awareness and wellness guidance only. It is not a medical diagnosis or substitute for professional healthcare advice. Please consult a qualified practitioner for medical concerns."