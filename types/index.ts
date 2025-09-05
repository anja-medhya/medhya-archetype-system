// Constitution and Assessment Types
export interface ConstitutionPercentages {
  air: number
  fire: number  
  earth: number
}

export interface ConstitutionResult {
  percentages: ConstitutionPercentages
  dominant: 'air' | 'fire' | 'earth' | 'mixed'
  archetype_name: string
  interpretation: string
}

export interface AssessmentQuestion {
  id: number
  question: string
  options: AssessmentOption[]
}

export interface AssessmentOption {
  id: string
  text: string
  emoji: string
  archetype: 'air' | 'fire' | 'earth'
}

export interface AssessmentResponse {
  question_id: number
  selected_options: string[] // Multiple selection allowed
}

// User Profile Types
export interface UserContext {
  work_schedule: 'day' | 'night' | 'rotating' | 'flexible'
  living_situation: 'alone' | 'family' | 'roommates'
  current_stressors: string[]
  available_resources: {
    time: 'limited' | 'moderate' | 'flexible'
    space: 'limited' | 'home' | 'gym'
  }
}

export interface UserProfile {
  id: string
  email?: string
  name?: string
  constitution_percentages: ConstitutionPercentages
  dominant_archetype: string
  archetype_name?: string
  current_context: UserContext
  wellness_score: number
  timezone: string
  created_at: string
  updated_at: string
}

// Daily Check-in Types
export interface CheckinOptions {
  sleep_quality: string[]
  sleep_hours: string[]
  digestion: string[]
  bowel_movement: string[]
  energy_level: string[]
  mood: string[]
  skin_condition: string[]
}

export interface DailyCheckin {
  id: string
  user_id: string
  date: string
  sleep_quality: string
  sleep_hours: string
  digestion: string
  bowel_movement: string
  energy_level: string
  mood: string
  skin_condition: string
  context_notes?: string
  completed_actions: string[]
  created_at: string
}

// For analytics - convert text to numerical scores
export interface CheckinScores {
  sleep_quality: number // 1-6 scale
  sleep_hours: number
  digestion: number
  bowel_movement: number
  energy_level: number
  mood: number
  skin_condition: number
  overall_wellness: number // Calculated average
}

// Micro-action Types
export interface MicroAction {
  id: string
  action: string // Short instruction
  coach_delivery: string // Full coach-style explanation with warmth and context
  why_practical: string // Modern science explanation
  why_traditional: string // Ayurvedic explanation
  category: 'nutrition' | 'movement' | 'stress' | 'lifestyle' | 'mindfulness'
  time_minutes: number
  difficulty: 1 | 2 | 3
  archetype_focus: 'air' | 'fire' | 'earth' | 'universal'
  best_for: string[] // Conditions this action helps with
  context_adaptations?: {
    travel?: string
    office?: string
    limited_space?: string
  }
  technique_signature?: string // For deduplication - core technique identifier
}

export interface DailyPlan {
  id: string
  user_id: string
  date: string
  actions: MicroAction[]
  contextual_factors: {
    primary_focus: string // Main wellness area to address
    context_modifications: string[] // Applied adaptations
  }
  wellness_focus: string
  created_at: string
}

// Pattern Recognition Types
export interface WellnessPattern {
  category: 'energy' | 'mood' | 'digestion' | 'sleep'
  trend: 'improving' | 'stable' | 'declining'
  correlation: string // What it correlates with
  confidence: number // 0-1 confidence score
  insight: string // Human-readable insight
}

export interface WeeklyInsight {
  week_start: string
  patterns: WellnessPattern[]
  wellness_score_change: number
  top_insight: string
  recommendations: string[]
}

// Database operation result types
export interface DatabaseError {
  message: string
  details?: string
}

export interface DatabaseResult<T> {
  data?: T
  error?: DatabaseError
}