'use client'

import { useState } from 'react'
import ActionCard from '@/components/ActionCard'
import ProgressTracking from '@/components/ProgressTracking'

export default function DailyPlanSimple() {
  const [completedActions, setCompletedActions] = useState<string[]>([])

  // Mock action data
  const mockAction = {
    id: 'test_action_1',
    action: 'Take 5 deep breaths',
    coach_delivery: 'Find a comfortable position and take five slow, deep breaths. Let each exhale release any tension you\'re holding. This simple practice helps reset your nervous system and brings you back to center.',
    category: 'stress' as const,
    best_for: ['anxiety', 'overwhelm', 'tension'],
    time_minutes: 2,
    difficulty: 1,
    traditional_context: 'Deep breathing is a foundational practice in pranayama, helping to balance the nervous system.',
    technique_signature: 'deep_breathing_basic'
  }

  const handleActionComplete = (actionId: string) => {
    if (!completedActions.includes(actionId)) {
      setCompletedActions(prev => [...prev, actionId])
    }
  }

  const handleEducationalEngagement = (actionId: string, timeSpent: number) => {
    console.log(`Educational engagement: ${actionId} for ${timeSpent}s`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Component Testing</h1>
          <p className="text-gray-600">Testing individual components in isolation</p>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Action Card Component</h2>
          
          <ActionCard
            action={mockAction}
            completed={completedActions.includes(mockAction.id)}
            userLevel={2}
            constitution="flame"
            onComplete={handleActionComplete}
            onExpandEducation={handleEducationalEngagement}
            educationalContent={{
              explanation: "Deep breathing activates your parasympathetic nervous system, which is responsible for the body's rest and digest response. This helps lower cortisol levels and reduces feelings of stress and anxiety.",
              level: 2,
              canLearnMore: true
            }}
          />
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Progress Tracking Component</h2>
          
          <ProgressTracking
            wellnessScores={[6.2, 7.1, 6.8, 7.5, 8.1, 7.9, 8.3]}
            completionStreak={4}
            totalActionsCompleted={67}
            currentLevel={2}
            progressToNextLevel={0.65}
            achievements={[
              'Knowledge Seeker - Completed 3+ topics',
              'Consistent Learner - 7 day streak',
              'Flame Balancer - Specialized in Pitta practices'
            ]}
            constitution="flame"
          />
        </div>
      </div>
    </div>
  )
}