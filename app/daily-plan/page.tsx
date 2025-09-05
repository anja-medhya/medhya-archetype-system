'use client'

import { useState } from 'react'
import DailyPlan from '@/components/DailyPlan'
import { RecommendationEngine } from '@/lib/recommendationEngine'

export default function DailyPlanPage() {
  // Mock data for testing
  const mockConstitution = {
    wind: 15,
    flame: 70,
    ground: 15,
    dominant: 'flame' as const,
    archetype_name: 'Pitta Predominant',
    description: 'You have a strong flame constitution with excellent digestion and natural leadership qualities.',
    recommendations: [
      'Focus on cooling practices',
      'Avoid excessive heat and intensity',
      'Practice moderation in activities'
    ]
  }

  const mockSymptoms = ['irritability', 'poor_digestion', 'work_stress']
  
  // Generate a sample daily plan
  const dailyPlan = RecommendationEngine.generateDailyPlan(
    mockConstitution,
    mockSymptoms,
    3, // High stress
    {
      available_time_minutes: 45,
      work_schedule: 'flexible',
      location: 'home',
      equipment_available: ['yoga_mat'],
      current_season: 'summer'
    }
  )

  // Generate mock weekly insight
  const mockWellnessData = Array.from({ length: 7 }, (_, i) => ({
    date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString(),
    wellness_score: 6 + Math.random() * 3,
    energy_level: 5 + Math.random() * 4,
    sleep_quality: 6 + Math.random() * 3,
    stress_level: 3 + Math.random() * 4,
    completed_actions: Array.from({ length: Math.floor(Math.random() * 8) + 2 }, (_, j) => `action_${j}`)
  }))

  // Mock weekly insight for testing
  const weeklyInsight = {
    week_start: new Date().toISOString(),
    patterns: [
      {
        category: 'energy_level',
        trend: 'improving',
        confidence: 0.85,
        insight: 'Your energy level has been improving this week. Keep up the great work!'
      },
      {
        category: 'sleep_quality', 
        trend: 'stable',
        confidence: 0.72,
        insight: 'Your sleep quality remains consistent. Great foundation!'
      }
    ],
    wellness_score_change: 0.5,
    top_insight: 'Great progress! Your energy levels are trending upward this week.',
    recommendations: [
      'Keep up your morning routine - it\'s working well',
      'Consider adding an evening wind-down practice'
    ]
  }

  const [completedActions, setCompletedActions] = useState<string[]>([])

  const handleActionComplete = (actionId: string) => {
    if (!completedActions.includes(actionId)) {
      setCompletedActions(prev => [...prev, actionId])
    }
  }

  const handleEducationalEngagement = (actionId: string, timeSpent: number) => {
    console.log(`User engaged with ${actionId} for ${timeSpent} seconds`)
    // In a real app, this would track engagement for the educational system
  }

  return (
    <DailyPlan
      dailyPlan={dailyPlan}
      constitution={mockConstitution}
      userLevel={2}
      completedActions={completedActions}
      wellnessScores={mockWellnessData.map(d => d.wellness_score)}
      weeklyInsight={weeklyInsight}
      completionStreak={4}
      totalActionsCompleted={67}
      achievements={[
        'Knowledge Seeker - Completed 3+ topics',
        'Consistent Learner - 7 day streak',
        'Flame Balancer - Specialized in Pitta practices',
        'Wellness Expert - Advanced content unlocked'
      ]}
      onActionComplete={handleActionComplete}
      onEducationalEngagement={handleEducationalEngagement}
    />
  )
}