'use client'

import { useState } from 'react'
import DailyPlan from '@/components/DailyPlan'

export default function PlanDemoPage() {
  const [completedActions, setCompletedActions] = useState<string[]>([])

  // Mock daily plan data
  const mockDailyPlan = {
    id: 'plan_123',
    user_id: 'user_123',
    date: new Date().toISOString(),
    primary_focus: 'Addressing energy concerns for Burning Flame constitution',
    wellness_focus: 'Today we\'re focusing on cooling your inner fire while maintaining your natural drive and energy.',
    reasoning: 'Based on your check-in showing moderate energy with some irritability, these practices will help balance your fire constitution.',
    actions: [
      {
        id: 'action_1',
        action: 'Take 5 deep cooling breaths',
        coach_delivery: 'Find a comfortable position and take five slow, deep breaths through your nose. As you exhale, imagine releasing any tension or heat you\'re holding. This simple practice helps reset your nervous system and brings you back to center.',
        category: 'stress' as const,
        best_for: ['anxiety', 'overwhelm', 'tension', 'irritability'],
        time_minutes: 2,
        difficulty: 1 as const,
        traditional_context: 'Deep breathing is a foundational practice in pranayama, helping to balance the nervous system and cool excess fire.',
        technique_signature: 'deep_breathing_cooling',
        archetype_focus: 'fire' as const,
        context_tags: ['office-friendly', 'quick', 'anywhere'],
        seasonal_note: 'Especially beneficial during summer months to cool the system naturally.'
      },
      {
        id: 'action_2',
        action: 'Drink a glass of room temperature water mindfully',
        coach_delivery: 'Pour yourself a glass of room temperature water. Before drinking, pause and set an intention for hydration. Drink slowly, feeling the water nourish every cell in your body. This isn\'t just hydration—it\'s a moment of mindful self-care.',
        category: 'lifestyle' as const,
        best_for: ['dehydration', 'mental_fog', 'overheating', 'irritability'],
        time_minutes: 3,
        difficulty: 1 as const,
        traditional_context: 'In Ayurveda, proper hydration with room temperature water supports optimal digestion and cooling.',
        technique_signature: 'mindful_hydration',
        archetype_focus: 'fire' as const,
        context_tags: ['hydrating', 'cooling', 'easy']
      },
      {
        id: 'action_3',
        action: 'Gentle neck and shoulder rolls',
        coach_delivery: 'Sit tall and slowly roll your shoulders backward 5 times, then forward 5 times. Gently turn your head left and right, then up and down. Notice where you hold tension and breathe into those areas. Your body carries the day\'s stress—let\'s release it together.',
        category: 'movement' as const,
        best_for: ['tension', 'stiffness', 'stress', 'poor_circulation'],
        time_minutes: 4,
        difficulty: 2 as const,
        traditional_context: 'Gentle movement helps circulate prana (life energy) and release accumulated tension.',
        technique_signature: 'gentle_neck_rolls',
        archetype_focus: 'universal' as const,
        context_tags: ['office-friendly', 'tension-relief', 'desk-friendly']
      },
      {
        id: 'action_4',
        action: 'Gratitude reflection for today',
        coach_delivery: 'Take a moment to think of three things you\'re grateful for today. They can be big or small—the warmth of your morning coffee, a kind message from a friend, or simply that you\'re taking time for your wellness. Gratitude shifts us from stress to abundance.',
        category: 'mindfulness' as const,
        best_for: ['low_mood', 'stress', 'negative_thinking', 'overwhelm'],
        time_minutes: 3,
        difficulty: 1 as const,
        traditional_context: 'Gratitude practices have been used across cultures to cultivate positive mental states and heart coherence.',
        technique_signature: 'gratitude_reflection',
        archetype_focus: 'universal' as const,
        context_tags: ['mood-boosting', 'mental-clarity', 'heart-opening']
      },
      {
        id: 'action_5',
        action: 'Enjoy a cooling herbal tea or mint water',
        coach_delivery: 'Prepare a cup of cooling herbal tea (like peppermint, chamomile, or fennel) or add fresh mint leaves to cool water. As you sip, let each taste be a reminder that you\'re nourishing your body from within. Feel the cooling sensation travel through your system.',
        category: 'nutrition' as const,
        best_for: ['overheating', 'digestive_issues', 'irritability', 'inflammation'],
        time_minutes: 5,
        difficulty: 1 as const,
        traditional_context: 'Cooling herbs like mint and chamomile are traditional remedies for balancing excess heat in the body.',
        technique_signature: 'cooling_herbs',
        archetype_focus: 'fire' as const,
        context_tags: ['cooling', 'digestive-support', 'anti-inflammatory'],
        seasonal_note: 'Perfect for warm weather or when feeling overheated internally.'
      }
    ]
  }

  // Mock constitution data
  const mockConstitution = {
    dominant: 'fire' as const,
    archetype_name: 'Burning Flame',
    air: 20,
    fire: 65,
    earth: 15
  }

  // Mock check-in data
  const mockCheckinData = {
    sleep_quality: 'Good, woke up refreshed',
    energy_level: 'Moderate, some afternoon dips',
    mood: 'Irritable or impatient',
    stress_level: 3
  }

  // Mock progress data
  const mockStreak = 7
  const mockTotalActionsThisWeek = 23

  const handleActionComplete = (actionId: string) => {
    if (!completedActions.includes(actionId)) {
      setCompletedActions(prev => [...prev, actionId])
    }
  }

  const handleActionReschedule = (actionId: string) => {
    alert(`Reschedule feature clicked for action: ${actionId}`)
  }

  const handleShowAlternatives = (actionId: string) => {
    alert(`Show alternatives clicked for action: ${actionId}`)
  }

  return (
    <DailyPlan
      dailyPlan={mockDailyPlan}
      constitution={mockConstitution}
      checkinData={mockCheckinData}
      completedActions={completedActions}
      streak={mockStreak}
      totalActionsThisWeek={mockTotalActionsThisWeek}
      onActionComplete={handleActionComplete}
      onActionReschedule={handleActionReschedule}
      onShowAlternatives={handleShowAlternatives}
    />
  )
}