import { CheckinOptions, DailyCheckin, CheckinScores, WellnessPattern, WellnessCheckin } from '@/types'

// Text options for user-friendly check-ins
export const CHECKIN_OPTIONS: CheckinOptions = {
  sleep_quality: [
    "Deep and restful",
    "Good, woke up refreshed", 
    "Light but adequate",
    "Restless, tossing and turning",
    "Broken, woke up multiple times",
    "Barely slept"
  ],
  sleep_hours: [
    "Less than 5 hours",
    "5-6 hours",
    "6-7 hours", 
    "7-8 hours",
    "8-9 hours",
    "More than 9 hours"
  ],
  digestion: [
    "Strong and comfortable",
    "Good, no issues",
    "Mild bloating or discomfort", 
    "Heavy, sluggish after meals",
    "Acidic, burning sensation",
    "Very uncomfortable, painful"
  ],
  bowel_movement: [
    "Regular and well-formed",
    "Good, once daily",
    "Slightly loose or urgent",
    "Constipated, difficult", 
    "Irregular, inconsistent",
    "Very loose or multiple times"
  ],
  energy_level: [
    "Vibrant and sustained",
    "Good, steady throughout day",
    "Moderate, some afternoon dips",
    "Low but manageable",
    "Tired, dragging myself", 
    "Exhausted, can barely function"
  ],
  mood: [
    "Calm and positive",
    "Balanced, feeling good",
    "Neutral, okay overall",
    "Irritable or impatient",
    "Anxious or worried",
    "Low, sad, or overwhelmed"
  ],
  skin_condition: [
    "Clear and glowing",
    "Good, no major issues", 
    "Slightly dry or oily",
    "Breakouts or irritation",
    "Very dry, flaky, or cracked",
    "Inflamed, red, or very problematic"
  ]
}

export class CheckinAnalyzer {
  // Convert text responses to numerical scores (6 = best, 1 = worst)
  static convertTextToScore(category: keyof CheckinOptions, selectedText: string): number {
    const options = CHECKIN_OPTIONS[category]
    const index = options.indexOf(selectedText)
    if (index === -1) return 3 // Default neutral score
    
    // Invert index so first option (best) = 6, last option (worst) = 1
    return 6 - index
  }
  
  static convertCheckinToScores(checkin: DailyCheckin): CheckinScores {
    const scores = {
      sleep_quality: this.convertTextToScore('sleep_quality', checkin.sleep_quality),
      sleep_hours: this.convertTextToScore('sleep_hours', checkin.sleep_hours),
      digestion: this.convertTextToScore('digestion', checkin.digestion),
      bowel_movement: this.convertTextToScore('bowel_movement', checkin.bowel_movement), 
      energy_level: this.convertTextToScore('energy_level', checkin.energy_level),
      mood: this.convertTextToScore('mood', checkin.mood),
      skin_condition: this.convertTextToScore('skin_condition', checkin.skin_condition),
      overall_wellness: 0 // Will be calculated
    }
    
    // Calculate overall wellness score (weighted average)
    scores.overall_wellness = Math.round(
      (scores.energy_level * 0.25 + 
       scores.mood * 0.20 + 
       scores.sleep_quality * 0.20 + 
       scores.digestion * 0.15 + 
       scores.bowel_movement * 0.10 + 
       scores.skin_condition * 0.05 + 
       scores.sleep_hours * 0.05) 
    )
    
    return scores
  }
  
  // Analyze patterns from recent check-ins
  // Extract symptoms from check-in data for recommendation engine
  static extractSymptoms(checkin: WellnessCheckin): string[] {
    const symptoms: string[] = []
    
    // Add symptoms based on physical_symptoms if provided
    if (checkin.physical_symptoms && Array.isArray(checkin.physical_symptoms)) {
      symptoms.push(...checkin.physical_symptoms.filter(s => s !== 'none'))
    }
    
    // Derive additional symptoms from scores
    if (checkin.sleep_quality <= 2) symptoms.push('insomnia', 'fatigue')
    if (checkin.energy_level <= 2) symptoms.push('low_energy', 'fatigue')
    if (checkin.stress_level >= 4) symptoms.push('high_stress', 'anxiety')
    if (checkin.digestion <= 2) symptoms.push('poor_digestion', 'digestive_issues')
    if (checkin.skin_condition <= 2) symptoms.push('skin_issues')
    if (checkin.mood <= 2) symptoms.push('low_mood', 'irritability')
    
    // Remove duplicates
    return [...new Set(symptoms)]
  }

  // Calculate overall stress level from check-in
  static calculateStressLevel(checkin: WellnessCheckin): number {
    // Calculate stress level (1-5) based on multiple factors
    let stressScore = 0
    let factors = 0
    
    // Direct stress level (weight: 40%)
    if (checkin.stress_level) {
      stressScore += checkin.stress_level * 0.4
      factors += 0.4
    }
    
    // Sleep quality impact (weight: 25%)
    if (checkin.sleep_quality) {
      stressScore += (6 - checkin.sleep_quality) * 0.25 // Invert scale
      factors += 0.25
    }
    
    // Energy level impact (weight: 20%)
    if (checkin.energy_level) {
      stressScore += (6 - checkin.energy_level) * 0.2 // Invert scale
      factors += 0.2
    }
    
    // Mood impact (weight: 15%)
    if (checkin.mood) {
      stressScore += (6 - checkin.mood) * 0.15 // Invert scale
      factors += 0.15
    }
    
    // Return normalized stress level (1-5)
    return Math.max(1, Math.min(5, Math.round(stressScore / factors)))
  }

  static analyzePatterns(recentCheckins: DailyCheckin[]): WellnessPattern[] {
    if (recentCheckins.length < 3) return []
    
    const patterns: WellnessPattern[] = []
    const scores = recentCheckins.map(c => this.convertCheckinToScores(c))
    
    // Analyze trends for each category
    const categories: (keyof CheckinScores)[] = ['energy_level', 'mood', 'sleep_quality', 'digestion']
    
    categories.forEach(category => {
      const values = scores.map(s => s[category])
      const trend = this.calculateTrend(values)
      const correlation = this.findCorrelations(category, scores)
      
      if (trend !== 'stable' || correlation) {
        patterns.push({
          category: category.replace('_level', '').replace('_quality', '') as any,
          trend,
          correlation: correlation || 'No clear patterns yet',
          confidence: this.calculateConfidence(values),
          insight: this.generateInsight(category, trend, correlation)
        })
      }
    })
    
    return patterns
  }
  
  private static calculateTrend(values: number[]): 'improving' | 'stable' | 'declining' {
    if (values.length < 3) return 'stable'
    
    const recent = values.slice(-3).reduce((a, b) => a + b) / 3
    const older = values.slice(0, -3).reduce((a, b) => a + b) / (values.length - 3)
    
    const diff = recent - older
    if (diff > 0.5) return 'improving'
    if (diff < -0.5) return 'declining' 
    return 'stable'
  }
  
  private static findCorrelations(category: keyof CheckinScores, scores: CheckinScores[]): string | null {
    // Simple correlation detection (can be enhanced)
    if (category === 'energy_level') {
      const sleepCorr = this.correlationCoefficient(
        scores.map(s => s.energy_level),
        scores.map(s => s.sleep_quality)
      )
      if (sleepCorr > 0.6) return 'strongly linked to sleep quality'
    }
    
    if (category === 'digestion') {
      const stressCorr = this.correlationCoefficient(
        scores.map(s => s.digestion),
        scores.map(s => s.mood)
      )
      if (stressCorr > 0.5) return 'affected by stress levels'
    }
    
    return null
  }
  
  private static correlationCoefficient(x: number[], y: number[]): number {
    // Simple Pearson correlation coefficient
    const n = x.length
    const sumX = x.reduce((a, b) => a + b)
    const sumY = y.reduce((a, b) => a + b)
    const sumXY = x.reduce((acc, xi, i) => acc + xi * y[i], 0)
    const sumX2 = x.reduce((acc, xi) => acc + xi * xi, 0)
    const sumY2 = y.reduce((acc, yi) => acc + yi * yi, 0)
    
    const numerator = n * sumXY - sumX * sumY
    const denominator = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY))
    
    return denominator === 0 ? 0 : numerator / denominator
  }
  
  private static calculateConfidence(values: number[]): number {
    // Confidence based on data consistency and sample size
    const sampleSizeConfidence = Math.min(values.length / 7, 1) // Higher confidence with more data
    const consistencyConfidence = 1 - (this.standardDeviation(values) / 6) // Less deviation = higher confidence
    
    return Math.max(0.1, Math.min(1, (sampleSizeConfidence + consistencyConfidence) / 2))
  }
  
  private static standardDeviation(values: number[]): number {
    const mean = values.reduce((a, b) => a + b) / values.length
    const squareDiffs = values.map(val => Math.pow(val - mean, 2))
    return Math.sqrt(squareDiffs.reduce((a, b) => a + b) / values.length)
  }
  
  private static generateInsight(category: keyof CheckinScores, trend: string, correlation: string | null): string {
    const categoryName = category.replace('_', ' ')
    let insight = `Your ${categoryName} has been ${trend}`
    
    if (correlation) {
      insight += ` and is ${correlation}`
    }
    
    if (trend === 'improving') {
      insight += '. Keep up the great work!'
    } else if (trend === 'declining') {
      insight += '. Consider focusing on this area.'
    }
    
    return insight
  }
}