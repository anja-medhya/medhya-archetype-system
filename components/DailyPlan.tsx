'use client'

import { useState, useEffect, useCallback } from 'react'
import { 
  SunIcon,
  CheckCircleIcon,
  ClockIcon,
  SparklesIcon,
  LightBulbIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  FireIcon,
  PlayIcon,
  PauseIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  HeartIcon,
  BoltIcon,
  // LeafIcon, // Removed - not available in this version
  BeakerIcon,
  BookOpenIcon,
  StarIcon,
  TrophyIcon,
  CalendarDaysIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline'
import { 
  CheckCircleIcon as CheckCircleSolidIcon,
  FireIcon as FireSolidIcon,
  StarIcon as StarSolidIcon,
  TrophyIcon as TrophySolidIcon
} from '@heroicons/react/24/solid'

interface MicroAction {
  id: string
  action: string
  coach_delivery: string
  category: 'nutrition' | 'movement' | 'stress' | 'sleep' | 'lifestyle' | 'mindfulness'
  best_for: string[]
  time_minutes: number
  difficulty: 1 | 2 | 3
  traditional_context?: string
  technique_signature: string
  archetype_focus?: 'wind' | 'flame' | 'ground' | 'universal'
  context_tags?: string[]
  seasonal_note?: string
}

interface DailyPlan {
  id: string
  user_id: string
  date: string
  actions: MicroAction[]
  primary_focus: string
  wellness_focus: string
  reasoning: string
}

interface Constitution {
  dominant: 'wind' | 'flame' | 'ground'
  archetype_name: string
  wind: number
  flame: number
  ground: number
}

interface CheckinData {
  sleep_quality: string
  energy_level: string
  mood: string
  stress_level?: number
}

interface DailyPlanProps {
  dailyPlan: DailyPlan
  constitution: Constitution
  checkinData: CheckinData
  completedActions: string[]
  streak: number
  totalActionsThisWeek: number
  onActionComplete: (actionId: string) => void
  onActionReschedule?: (actionId: string) => void
  onShowAlternatives?: (actionId: string) => void
}

interface EducationalContent {
  modern_science: string
  traditional_wisdom: string
  personal_relevance: string
  seasonal_context?: string
}

export default function DailyPlan({ 
  dailyPlan, 
  constitution, 
  checkinData, 
  completedActions, 
  streak, 
  totalActionsThisWeek,
  onActionComplete,
  onActionReschedule,
  onShowAlternatives 
}: DailyPlanProps) {
  const [expandedEducation, setExpandedEducation] = useState<string | null>(null)
  const [showCelebration, setShowCelebration] = useState(false)
  const [recentlyCompleted, setRecentlyCompleted] = useState<string[]>([])
  const [userEngagementLevel, setUserEngagementLevel] = useState(1) // 1-3 based on interaction

  // Calculate completion progress
  const completionPercentage = dailyPlan.actions.length > 0 
    ? (completedActions.length / dailyPlan.actions.length) * 100 
    : 0

  const totalEstimatedTime = dailyPlan.actions.reduce((sum, action) => sum + action.time_minutes, 0)

  // Handle action completion with celebration
  const handleActionComplete = useCallback((actionId: string) => {
    if (!completedActions.includes(actionId)) {
      setRecentlyCompleted(prev => [...prev, actionId])
      onActionComplete(actionId)
      
      // Show completion celebration
      setShowCelebration(true)
      setTimeout(() => setShowCelebration(false), 2000)
      
      // Check if this completes the daily plan
      if (completedActions.length + 1 === dailyPlan.actions.length) {
        setTimeout(() => {
          // Show daily completion celebration
          alert('🎉 Daily Plan Complete! Amazing work today!')
        }, 500)
      }
    }
  }, [completedActions, dailyPlan.actions.length, onActionComplete])

  // Get category styling
  const getCategoryStyle = (category: string) => {
    const styles = {
      nutrition: { bg: 'bg-green-100', text: 'text-green-700', icon: BeakerIcon },
      movement: { bg: 'bg-blue-100', text: 'text-blue-700', icon: BoltIcon },
      stress: { bg: 'bg-purple-100', text: 'text-purple-700', icon: HeartIcon },
      sleep: { bg: 'bg-indigo-100', text: 'text-indigo-700', icon: SunIcon },
      lifestyle: { bg: 'bg-amber-100', text: 'text-amber-700', icon: SparklesIcon },
      mindfulness: { bg: 'bg-rose-100', text: 'text-rose-700', icon: BookOpenIcon }
    }
    return styles[category as keyof typeof styles] || styles.lifestyle
  }

  // Get difficulty indicator
  const getDifficultyBadge = (difficulty: number) => {
    const styles = {
      1: { label: 'Easy', bg: 'bg-green-100', text: 'text-green-700' },
      2: { label: 'Medium', bg: 'bg-yellow-100', text: 'text-yellow-700' },
      3: { label: 'Challenging', bg: 'bg-red-100', text: 'text-red-700' }
    }
    return styles[difficulty as keyof typeof styles]
  }

  // Generate educational content
  const getEducationalContent = (action: MicroAction): EducationalContent => {
    return {
      modern_science: `Research shows that ${action.action.toLowerCase()} helps regulate your nervous system and can improve ${action.best_for.slice(0, 2).join(' and ')}.`,
      traditional_wisdom: action.traditional_context || `This practice has been used for centuries to balance the body's natural energy systems.`,
      personal_relevance: `For your ${constitution.archetype_name} constitution, this practice helps ${constitution.dominant === 'wind' ? 'ground scattered energy' : constitution.dominant === 'flame' ? 'cool excess heat' : 'stimulate sluggish systems'}.`,
      seasonal_context: action.seasonal_note
    }
  }

  // Get personalized greeting based on check-in
  const getPersonalizedGreeting = () => {
    const hour = new Date().getHours()
    const timeGreeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
    
    let contextualMessage = ''
    if (checkinData.energy_level?.includes('Vibrant') || checkinData.energy_level?.includes('Good')) {
      contextualMessage = "You're feeling energized today - let's channel that into some nourishing practices!"
    } else if (checkinData.energy_level?.includes('Low') || checkinData.energy_level?.includes('Tired')) {
      contextualMessage = "I sense you need some gentle support today. These practices will help restore your vitality."
    } else if (checkinData.mood?.includes('Anxious') || checkinData.mood?.includes('worried')) {
      contextualMessage = "Let's focus on calming and grounding practices to support your nervous system today."
    } else {
      contextualMessage = "Based on how you're feeling, I've curated these practices to support your wellness today."
    }
    
    return { timeGreeting, contextualMessage }
  }

  const { timeGreeting, contextualMessage } = getPersonalizedGreeting()

  // Progress ring component
  const ProgressRing = ({ percentage }: { percentage: number }) => {
    const radius = 45
    const circumference = 2 * Math.PI * radius
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    return (
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-gray-200"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="text-emerald-500 transition-all duration-1000 ease-out"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-gray-900">
            {Math.round(percentage)}%
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      
      {/* Celebration Overlay */}
      {showCelebration && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
          <div className="animate-bounce bg-white rounded-full p-4 shadow-2xl">
            <CheckCircleSolidIcon className="w-12 h-12 text-emerald-500" />
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        
        {/* Header Section */}
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            
            {/* Greeting and Focus */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
                <SunIcon className="w-8 h-8 text-yellow-500 mr-3" />
                {timeGreeting}!
              </h1>
              
              <p className="text-lg text-gray-600 mb-4">
                {contextualMessage}
              </p>
              
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-200">
                <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                  <SparklesIcon className="w-5 h-5 mr-2 text-indigo-600" />
                  Today's Wellness Focus
                </h3>
                <p className="text-gray-700">{dailyPlan.wellness_focus}</p>
              </div>
            </div>

            {/* Progress Ring and Stats */}
            <div className="flex flex-col items-center lg:items-end space-y-4">
              <ProgressRing percentage={completionPercentage} />
              
              <div className="text-center lg:text-right">
                <div className="text-sm text-gray-600 mb-2">
                  <span className="font-medium">{completedActions.length}</span> of <span className="font-medium">{dailyPlan.actions.length}</span> actions complete
                </div>
                <div className="text-sm text-gray-500">
                  <ClockIcon className="w-4 h-4 inline mr-1" />
                  ~{totalEstimatedTime} minutes total
                </div>
                
                {/* Streak indicator */}
                <div className="mt-3 flex items-center justify-center lg:justify-end space-x-4">
                  <div className="flex items-center text-sm">
                    <FireSolidIcon className="w-4 h-4 text-orange-500 mr-1" />
                    <span className="font-medium">{streak}</span> day streak
                  </div>
                  <div className="flex items-center text-sm">
                    <StarSolidIcon className="w-4 h-4 text-yellow-500 mr-1" />
                    <span className="font-medium">{totalActionsThisWeek}</span> this week
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Cards */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <CheckCircleIcon className="w-6 h-6 mr-3" />
            Your Wellness Actions
          </h2>

          {dailyPlan.actions.map((action, index) => {
            const isCompleted = completedActions.includes(action.id)
            const isRecentlyCompleted = recentlyCompleted.includes(action.id)
            const categoryStyle = getCategoryStyle(action.category)
            const difficultyBadge = getDifficultyBadge(action.difficulty)
            const IconComponent = categoryStyle.icon

            return (
              <div
                key={action.id}
                className={`bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 ${
                  isCompleted 
                    ? 'border-emerald-300 bg-emerald-50' 
                    : isRecentlyCompleted
                    ? 'border-emerald-300 animate-pulse'
                    : 'border-gray-200 hover:border-indigo-300'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6">
                  
                  {/* Action Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center mb-3">
                        <div className={`p-2 rounded-lg ${categoryStyle.bg} mr-3`}>
                          <IconComponent className={`w-5 h-5 ${categoryStyle.text}`} />
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${categoryStyle.bg} ${categoryStyle.text}`}>
                            {action.category}
                          </span>
                          
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyBadge.bg} ${difficultyBadge.text}`}>
                            {difficultyBadge.label}
                          </span>
                          
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                            {action.time_minutes}min
                          </span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {action.action}
                      </h3>
                      
                      <p className="text-gray-700 leading-relaxed mb-4">
                        {action.coach_delivery}
                      </p>

                      {/* Context Tags */}
                      {action.context_tags && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {action.context_tags.map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Archetype Relevance */}
                      {action.archetype_focus === constitution.dominant && (
                        <div className="flex items-center text-sm text-indigo-600 mb-4">
                          <TrophySolidIcon className="w-4 h-4 mr-2" />
                          Perfect for {constitution.archetype_name} types
                        </div>
                      )}
                    </div>

                    {/* Completion Button */}
                    <button
                      onClick={() => handleActionComplete(action.id)}
                      disabled={isCompleted}
                      className={`p-4 rounded-full transition-all transform ${
                        isCompleted
                          ? 'bg-emerald-500 text-white cursor-default'
                          : 'bg-gray-100 text-gray-400 hover:bg-emerald-500 hover:text-white hover:scale-110'
                      }`}
                    >
                      <CheckCircleIcon className="w-8 h-8" />
                    </button>
                  </div>

                  {/* Educational Content */}
                  <div className="border-t border-gray-200 pt-4">
                    <button
                      onClick={() => setExpandedEducation(expandedEducation === action.id ? null : action.id)}
                      className="flex items-center justify-between w-full text-left hover:bg-gray-50 rounded-lg p-3 transition-colors"
                    >
                      <div className="flex items-center">
                        <LightBulbIcon className="w-5 h-5 text-amber-500 mr-2" />
                        <span className="font-medium text-gray-900">Why this works for you</span>
                      </div>
                      {expandedEducation === action.id ? (
                        <ChevronUpIcon className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                      )}
                    </button>

                    {/* Expanded Educational Content */}
                    {expandedEducation === action.id && (
                      <div className="mt-4 space-y-4 animate-fade-in">
                        {(() => {
                          const educational = getEducationalContent(action)
                          return (
                            <>
                              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                                <div className="flex items-start">
                                  <BeakerIcon className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                                  <div>
                                    <h4 className="font-semibold text-blue-900 mb-2">Modern Science</h4>
                                    <p className="text-blue-800 text-sm">{educational.modern_science}</p>
                                  </div>
                                </div>
                              </div>

                              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                                <div className="flex items-start">
                                  <BookOpenIcon className="w-5 h-5 text-amber-600 mt-0.5 mr-3 flex-shrink-0" />
                                  <div>
                                    <h4 className="font-semibold text-amber-900 mb-2">Traditional Wisdom</h4>
                                    <p className="text-amber-800 text-sm">{educational.traditional_wisdom}</p>
                                  </div>
                                </div>
                              </div>

                              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                                <div className="flex items-start">
                                  <HeartIcon className="w-5 h-5 text-purple-600 mt-0.5 mr-3 flex-shrink-0" />
                                  <div>
                                    <h4 className="font-semibold text-purple-900 mb-2">Personal Relevance</h4>
                                    <p className="text-purple-800 text-sm">{educational.personal_relevance}</p>
                                  </div>
                                </div>
                              </div>

                              {educational.seasonal_context && (
                                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                                  <div className="flex items-start">
                                    <BeakerIcon className="w-5 h-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                                    <div>
                                      <h4 className="font-semibold text-green-900 mb-2">Seasonal Context</h4>
                                      <p className="text-green-800 text-sm">{educational.seasonal_context}</p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </>
                          )
                        })()}
                      </div>
                    )}
                  </div>

                  {/* Action Options */}
                  {!isCompleted && (
                    <div className="flex items-center justify-end space-x-2 mt-4 pt-4 border-t border-gray-200">
                      {onActionReschedule && (
                        <button
                          onClick={() => onActionReschedule(action.id)}
                          className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors flex items-center"
                        >
                          <ClockIcon className="w-4 h-4 mr-1" />
                          Reschedule
                        </button>
                      )}
                      
                      {onShowAlternatives && (
                        <button
                          onClick={() => onShowAlternatives(action.id)}
                          className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors flex items-center"
                        >
                          <AdjustmentsHorizontalIcon className="w-4 h-4 mr-1" />
                          Alternatives
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Daily Completion Celebration */}
        {completionPercentage === 100 && (
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 shadow-xl border border-emerald-200 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Incredible Work!</h2>
            <p className="text-lg text-gray-700 mb-6">
              You've completed your entire daily wellness plan. Your commitment to self-care is inspiring!
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-lg mx-auto">
              <div className="bg-white rounded-lg p-4">
                <FireSolidIcon className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <div className="font-bold text-lg">{streak + 1}</div>
                <div className="text-sm text-gray-600">Day Streak</div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <StarSolidIcon className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <div className="font-bold text-lg">{totalActionsThisWeek + dailyPlan.actions.length}</div>
                <div className="text-sm text-gray-600">Actions This Week</div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <TrophySolidIcon className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <div className="font-bold text-lg">{totalEstimatedTime}</div>
                <div className="text-sm text-gray-600">Minutes Invested</div>
              </div>
            </div>
          </div>
        )}

        {/* Motivational Footer */}
        <div className="text-center py-6">
          <p className="text-gray-600 text-sm">
            Your wellness journey is unique. Every action you take is an investment in your future self. 💙
          </p>
        </div>
      </div>
    </div>
  )
}