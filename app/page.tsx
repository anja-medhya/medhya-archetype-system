'use client'

import { useState, useEffect, useCallback, useMemo, Suspense, lazy } from 'react'
import { 
  UserIcon, 
  SparklesIcon, 
  HeartIcon, 
  ChartBarSquareIcon, 
  ClockIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'
import { 
  UserCircleIcon, 
  FireIcon,
  BeakerIcon 
} from '@heroicons/react/24/solid'

// Lazy load heavy components for performance
const DailyPlan = lazy(() => import('@/components/DailyPlan'))
const ProgressTracking = lazy(() => import('@/components/ProgressTracking'))
const OnboardingFlow = lazy(() => import('@/components/OnboardingFlow'))

// Import services
import { ConstitutionAnalyzer } from '@/lib/constitution'
import { CheckinAnalyzer, CHECKIN_OPTIONS, type WellnessCheckin } from '@/lib/checkin'
import { RecommendationEngine } from '@/lib/recommendationEngine'
import { PatternRecognizer } from '@/lib/patternRecognition'
import { EducationalService } from '@/lib/educationalService'
import type { 
  ConstitutionResult, 
  DailyPlan as DailyPlanType,
  WeeklyInsight,
  UserProfile
} from '@/types'

// App State Types
type AppStep = 
  | 'loading' 
  | 'welcome' 
  | 'auth' 
  | 'constitution_assessment' 
  | 'constitution_results'
  | 'daily_checkin' 
  | 'generating_plan' 
  | 'daily_plan' 
  | 'weekly_insights'
  | 'error'

interface AppState {
  step: AppStep
  user: UserProfile | null
  constitution: ConstitutionResult | null
  todaysCheckin: WellnessCheckin | null
  dailyPlan: DailyPlanType | null
  completedActions: string[]
  weeklyInsight: WeeklyInsight | null
  loading: boolean
  error: string | null
  retryCount: number
}

// Loading Component
function LoadingSpinner({ message }: { message: string }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
        <p className="text-gray-600">{message}</p>
      </div>
    </div>
  )
}

// Error Component with retry
function ErrorState({ 
  error, 
  onRetry, 
  retryCount 
}: { 
  error: string
  onRetry: () => void
  retryCount: number 
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 shadow-xl max-w-md w-full text-center">
        <ExclamationTriangleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Oops! Something went wrong</h2>
        <p className="text-gray-600 mb-6">{error}</p>
        <div className="space-y-3">
          <button
            onClick={onRetry}
            disabled={retryCount >= 3}
            className="w-full flex items-center justify-center py-3 px-4 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowPathIcon className="w-5 h-5 mr-2" />
            {retryCount >= 3 ? 'Max retries reached' : 'Try Again'}
          </button>
          {retryCount >= 3 && (
            <p className="text-sm text-gray-500">Please refresh the page or contact support if the problem persists.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const [state, setState] = useState<AppState>({
    step: 'loading',
    user: null,
    constitution: null,
    todaysCheckin: null,
    dailyPlan: null,
    completedActions: [],
    weeklyInsight: null,
    loading: false,
    error: null,
    retryCount: 0
  })

  // Initialize app on mount
  useEffect(() => {
    initializeApp()
  }, [])

  const initializeApp = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }))
      
      // Simulate authentication check and user loading
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock user data - in real app, this would come from Supabase
      const mockUser: UserProfile = {
        id: 'user_123',
        email: 'user@example.com',
        created_at: new Date().toISOString(),
        constitution_result: null,
        last_constitution_assessment: null,
        educational_level: 1,
        streak_count: 0,
        total_actions_completed: 0
      }

      // Check if user has completed constitution assessment
      const hasConstitution = mockUser.constitution_result !== null
      
      if (!hasConstitution) {
        setState(prev => ({
          ...prev,
          step: 'constitution_assessment',
          user: mockUser,
          loading: false
        }))
        return
      }

      // Check for today's check-in and plan
      const today = new Date().toISOString().split('T')[0]
      const existingCheckin = null // Would query database
      const existingPlan = null // Would query database
      
      setState(prev => ({
        ...prev,
        user: mockUser,
        constitution: mockUser.constitution_result,
        step: existingCheckin ? 'daily_plan' : 'daily_checkin',
        dailyPlan: existingPlan,
        loading: false
      }))
      
    } catch (error) {
      console.error('App initialization error:', error)
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to initialize app',
        step: 'error',
        loading: false,
        retryCount: prev.retryCount + 1
      }))
    }
  }, [])

  const handleRetry = useCallback(() => {
    initializeApp()
  }, [initializeApp])

  // Constitution Assessment
  const handleConstitutionComplete = useCallback(async (constitution: ConstitutionResult) => {
    try {
      setState(prev => ({ ...prev, loading: true, step: 'constitution_results' }))
      
      // Update the constitution with Wind/Flame/Ground naming
      const updatedConstitution: ConstitutionResult = {
        wind: constitution.wind,
        flame: constitution.flame,
        ground: constitution.ground,
        dominant: constitution.dominant,
        archetype_name: constitution.archetype_name,
        description: constitution.description,
        recommendations: constitution.recommendations
      }
      
      setState(prev => ({
        ...prev,
        constitution: updatedConstitution,
        loading: false
      }))
      
    } catch (error) {
      console.error('Constitution assessment error:', error)
      setState(prev => ({
        ...prev,
        error: 'Failed to process constitution assessment',
        step: 'error',
        loading: false,
        retryCount: prev.retryCount + 1
      }))
    }
  }, [state.user])

  // Daily Check-in
  const handleCheckinComplete = useCallback(async (checkinData: any) => {
    try {
      setState(prev => ({ ...prev, loading: true, step: 'generating_plan' }))
      
      // Convert text responses to numerical scores
      const checkin: WellnessCheckin = {
        user_id: state.user!.id,
        date: new Date().toISOString(),
        sleep_hours: CheckinAnalyzer.convertTextToScore('sleep_hours', checkinData.sleep_hours || 'Less than 5 hours'),
        sleep_quality: CheckinAnalyzer.convertTextToScore('sleep_quality', checkinData.sleep_quality || 'Barely slept'),
        energy_level: CheckinAnalyzer.convertTextToScore('energy_level', checkinData.energy_level || 'Exhausted, can barely function'),
        mood: CheckinAnalyzer.convertTextToScore('mood', checkinData.mood || 'Low, sad, or overwhelmed'),
        stress_level: checkinData.stress_level || 3,
        physical_symptoms: checkinData.physical_symptoms || [],
        digestion: CheckinAnalyzer.convertTextToScore('digestion', checkinData.digestion || 'Very uncomfortable, painful'),
        bowel_movement: CheckinAnalyzer.convertTextToScore('bowel_movement', checkinData.bowel_movement || 'Very loose or multiple times'),
        skin_condition: CheckinAnalyzer.convertTextToScore('skin_condition', checkinData.skin_condition || 'Inflamed, red, or very problematic'),
        overall_wellness: 3, // Will be calculated
        notes: checkinData.notes || '',
        completed_actions: []
      }

      // Analyze check-in to extract symptoms and context
      const symptoms = CheckinAnalyzer.extractSymptoms(checkin)
      const stressLevel = CheckinAnalyzer.calculateStressLevel(checkin)
      
      // Generate intelligent daily plan
      const dailyPlan = RecommendationEngine.generateDailyPlan(
        state.constitution!,
        symptoms,
        stressLevel,
        {
          available_time_minutes: 30, // Could be from user preferences
          work_schedule: 'standard',
          location: 'home',
          equipment_available: ['yoga_mat'],
          current_season: getCurrentSeason(),
          current_stressors: [], // Empty array for now - could be derived from check-in
          living_situation: 'alone', // Default value
          available_resources: {
            time: 'moderate',
            space: 'home'
          }
        }
      )

      // Skip educational content for now to avoid errors

      setState(prev => ({
        ...prev,
        todaysCheckin: checkin,
        dailyPlan,
        step: 'daily_plan',
        loading: false
      }))
      
    } catch (error) {
      console.error('Check-in processing error:', error)
      setState(prev => ({
        ...prev,
        error: 'Failed to generate your daily wellness plan',
        step: 'error',
        loading: false,
        retryCount: prev.retryCount + 1
      }))
    }
  }, [state.user, state.constitution])

  const getCurrentSeason = (): string => {
    const month = new Date().getMonth()
    if (month >= 2 && month <= 4) return 'spring'
    if (month >= 5 && month <= 7) return 'summer'
    if (month >= 8 && month <= 10) return 'fall'
    return 'winter'
  }

  // Action completion
  const handleActionComplete = useCallback((actionId: string) => {
    setState(prev => ({
      ...prev,
      completedActions: prev.completedActions.includes(actionId) 
        ? prev.completedActions 
        : [...prev.completedActions, actionId]
    }))
  }, [])

  // Educational engagement tracking
  const handleEducationalEngagement = useCallback((actionId: string, timeSpent: number) => {
    console.log(`Educational engagement: ${actionId} for ${timeSpent}s`)
    // In real app, would track this for educational progression
  }, [])

  // Memoized components for performance
  const welcomeScreen = useMemo(() => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-6xl font-bold text-gray-900 mb-6">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Medhya
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Your personalized wellness companion powered by ancient Ayurvedic wisdom and modern intelligence.
              Get daily plans tailored to your unique constitution.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button 
              onClick={() => setState(prev => ({ ...prev, step: 'auth' }))}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <SparklesIcon className="w-5 h-5 inline mr-2" />
              Start Your Journey
            </button>
            <button className="px-8 py-4 border-2 border-indigo-600 text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
              Learn More
            </button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <UserCircleIcon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Constitution</h3>
              <p className="text-gray-600">
                Discover your unique Ayurvedic constitution through our intelligent assessment and get personalized recommendations.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <BeakerIcon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Intelligent Plans</h3>
              <p className="text-gray-600">
                Get daily wellness plans that adapt to your symptoms, stress levels, and life context automatically.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <ChartBarSquareIcon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Progress Insights</h3>
              <p className="text-gray-600">
                Track patterns, see correlations, and get weekly insights that help optimize your wellness journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  ), [])

  const authScreen = useMemo(() => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full">
        <div className="text-center mb-8">
          <UserIcon className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
          <p className="text-gray-600 mt-2">Continue your wellness journey</p>
        </div>
        
        <button
          onClick={() => setState(prev => ({ ...prev, step: 'loading' })) && initializeApp()}
          className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105"
        >
          Continue as Demo User
        </button>
        
        <p className="text-xs text-gray-500 text-center mt-4">
          Demo mode - Full authentication coming soon
        </p>
      </div>
    </div>
  ), [initializeApp])

  const constitutionAssessment = useMemo(() => (
    <Suspense fallback={<LoadingSpinner message="Loading assessment..." />}>
      <OnboardingFlow onComplete={(data) => handleConstitutionComplete(data.constitution)} />
    </Suspense>
  ), [handleConstitutionComplete])

  const dailyCheckin = useMemo(() => (
    <DailyCheckIn 
      constitution={state.constitution!}
      onComplete={handleCheckinComplete}
      allowRetake={true}
    />
  ), [state.constitution, handleCheckinComplete])

  // Main render logic
  if (state.loading) {
    return <LoadingSpinner message="Loading your wellness experience..." />
  }

  if (state.error) {
    return <ErrorState error={state.error} onRetry={handleRetry} retryCount={state.retryCount} />
  }

  switch (state.step) {
    case 'loading':
      return <LoadingSpinner message="Initializing Medhya..." />
    
    case 'welcome':
      return welcomeScreen
    
    case 'auth':
      return authScreen
    
    case 'constitution_assessment':
      return constitutionAssessment
    
    case 'constitution_results':
      return <ConstitutionResults constitution={state.constitution!} onContinue={() => setState(prev => ({ ...prev, step: 'daily_checkin' }))} />
    
    case 'daily_checkin':
      return dailyCheckin
    
    case 'generating_plan':
      return <LoadingSpinner message="Crafting your personalized wellness plan..." />
    
    case 'daily_plan':
      return (
        <Suspense fallback={<LoadingSpinner message="Loading your daily plan..." />}>
          <DailyPlan
            dailyPlan={state.dailyPlan!}
            constitution={state.constitution!}
            userLevel={state.user?.educational_level as 1 | 2 | 3 || 1}
            completedActions={state.completedActions}
            onActionComplete={handleActionComplete}
            onEducationalEngagement={handleEducationalEngagement}
            wellnessScores={[6.2, 7.1, 6.8, 7.5, 8.1, 7.9, 8.3]} // Mock data
            weeklyInsight={state.weeklyInsight || undefined}
            completionStreak={state.user?.streak_count || 0}
            totalActionsCompleted={state.user?.total_actions_completed || 0}
            achievements={[
              'First Steps - Completed constitution assessment',
              'Daily Devotion - Completed first check-in'
            ]}
            onRetakeAssessment={() => setState(prev => ({ ...prev, step: 'constitution_assessment' }))}
            onUpdateCheckin={() => setState(prev => ({ ...prev, step: 'daily_checkin' }))}
          />
        </Suspense>
      )
    
    default:
      return welcomeScreen
  }
}

// Constitution Assessment Component - MVP Intake Questionnaire
function ConstitutionAssessment({ 
  onComplete 
}: { 
  onComplete: (results: { air: number, fire: number, earth: number }) => void 
}) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Set<string>[]>(Array(10).fill(null).map(() => new Set()))

  const questions = [
    {
      question: "Your energy lately feels:",
      options: [
        { text: "🌬️ Restless, wired but tired, inconsistent", type: "air" },
        { text: "🔥 Intense, easily agitated, burn out quickly", type: "fire" },
        { text: "🌍 Heavy, slow, hard to get going", type: "earth" }
      ]
    },
    {
      question: "Your sleep over the past 2 weeks:",
      options: [
        { text: "🌬️ Hard to fall/stay asleep, very light", type: "air" },
        { text: "🔥 Short but intense, wake hot/sweaty, vivid dreams", type: "fire" },
        { text: "🌍 Deep, long, hard to wake, still groggy", type: "earth" }
      ]
    },
    {
      question: "Your digestion is mostly:",
      options: [
        { text: "🌬️ Bloating, gas, irregular appetite", type: "air" },
        { text: "🔥 Strong hunger, acidity/heartburn, loose stools", type: "fire" },
        { text: "🌍 Heavy after meals, slow, tendency to constipation", type: "earth" }
      ]
    },
    {
      question: "Your skin & body temperature lately:",
      options: [
        { text: "🌬️ Dry, rough, cracking, feeling cold", type: "air" },
        { text: "🔥 Redness, heat, breakouts, sweating easily", type: "fire" },
        { text: "🌍 Oily, clammy, puffiness", type: "earth" }
      ]
    },
    {
      question: "Your mood has been:",
      options: [
        { text: "🌬️ Anxious, worried, scattered", type: "air" },
        { text: "🔥 Irritable, impatient, critical", type: "fire" },
        { text: "🌍 Low, indifferent, unmotivated", type: "earth" }
      ]
    },
    {
      question: "Your cravings lately:",
      options: [
        { text: "🌬️ Dry snacks, crunchy foods, stimulants", type: "air" },
        { text: "🔥 Spicy, salty, coffee, strong flavors", type: "fire" },
        { text: "🌍 Sweet, heavy, creamy, fried foods", type: "earth" }
      ]
    },
    {
      question: "Your body feels:",
      options: [
        { text: "🌬️ Stiff, cracking joints, variable strength", type: "air" },
        { text: "🔥 Warm, tense, inflammation, tight muscles", type: "fire" },
        { text: "🌍 Heavy, swollen, sluggish circulation", type: "earth" }
      ]
    },
    {
      question: "Your stress response has been:",
      options: [
        { text: "🌬️ Worrying, overthinking, can't switch off", type: "air" },
        { text: "🔥 Snapping at others, overworking, anger", type: "fire" },
        { text: "🌍 Shutting down, procrastinating, comfort eating", type: "earth" }
      ]
    },
    {
      question: "Your concentration is mostly:",
      options: [
        { text: "🌬️ Restless, hard to focus, too many tabs open", type: "air" },
        { text: "🔥 Laser focus but perfectionist, impatient", type: "fire" },
        { text: "🌍 Foggy, dull, slow to start", type: "earth" }
      ]
    },
    {
      question: "Your body weight & changes lately:",
      options: [
        { text: "🌬️ Unpredictable, sudden drops, hard to gain", type: "air" },
        { text: "🔥 Stable but stress adds belly weight", type: "fire" },
        { text: "🌍 Gradual weight gain, water retention", type: "earth" }
      ]
    }
  ]

  const handleOptionToggle = (questionIndex: number, optionType: string) => {
    const newAnswers = [...answers]
    const questionAnswers = new Set(newAnswers[questionIndex])
    
    if (questionAnswers.has(optionType)) {
      questionAnswers.delete(optionType)
    } else {
      questionAnswers.add(optionType)
    }
    
    newAnswers[questionIndex] = questionAnswers
    setAnswers(newAnswers)
  }

  const canProceed = answers[currentQuestion].size > 0

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      calculateResults()
    }
  }

  const calculateResults = () => {
    let air = 0, fire = 0, earth = 0
    
    answers.forEach(questionAnswers => {
      questionAnswers.forEach(answer => {
        if (answer === 'air') air++
        else if (answer === 'fire') fire++
        else if (answer === 'earth') earth++
      })
    })
    
    onComplete({ air, fire, earth })
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-2xl w-full">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Discover Your Current Wellness State</h2>
            <span className="text-sm text-gray-500">{currentQuestion + 1} of {questions.length}</span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div 
              className="bg-gradient-to-r from-purple-400 to-pink-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <h3 className="text-xl font-semibold text-gray-800 mb-6">
            {questions[currentQuestion].question}
          </h3>
          <p className="text-sm text-gray-600 mb-4">💡 <strong>Tip:</strong> You can select multiple options that apply to you recently:</p>

          <div className="space-y-3 mb-6">
            {questions[currentQuestion].options.map((option, index) => {
              const isSelected = answers[currentQuestion].has(option.type)
              return (
                <button
                  key={index}
                  onClick={() => handleOptionToggle(currentQuestion, option.type)}
                  className={`w-full p-4 text-left border rounded-xl transition-all transform hover:scale-105 ${
                    isSelected 
                      ? 'bg-purple-50 border-purple-300 shadow-md' 
                      : 'bg-gray-50 hover:bg-gray-100 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="font-medium">{option.text}</span>
                  {isSelected && (
                    <span className="ml-2 text-purple-600">✓</span>
                  )}
                </button>
              )
            })}
          </div>

          <button
            onClick={handleNext}
            disabled={!canProceed}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {currentQuestion === questions.length - 1 ? 'Get My Results' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  )
}

// Daily Check-in Component - Text-based options
function DailyCheckIn({ 
  constitution, 
  onComplete,
  allowRetake = false
}: { 
  constitution: ConstitutionResult
  onComplete: (checkin: any) => void 
  allowRetake?: boolean
}) {
  const [checkinData, setCheckinData] = useState<any>({})

  const handleSubmit = () => {
    onComplete(checkinData)
  }

  const updateCheckin = (field: string, value: any) => {
    setCheckinData((prev: any) => ({ ...prev, [field]: value }))
  }

  const hasMinimumData = checkinData.sleep_quality || checkinData.energy_level || checkinData.mood

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
      <div className="max-w-3xl mx-auto py-8">
        <div className="bg-white rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <HeartIcon className="w-16 h-16 text-pink-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900">How are you feeling today?</h2>
            <p className="text-gray-600 mt-2">Tell us about your current wellness state</p>
            {allowRetake && (
              <p className="text-sm text-blue-600 mt-2">💡 You can update this anytime to refresh your recommendations</p>
            )}
          </div>

          <div className="space-y-8">
            {/* Sleep Quality */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-4">Sleep Quality</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {CHECKIN_OPTIONS.sleep_quality.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => updateCheckin('sleep_quality', option)}
                    className={`p-3 text-left border rounded-xl transition-all ${
                      checkinData.sleep_quality === option
                        ? 'bg-blue-50 border-blue-300 shadow-md'
                        : 'bg-gray-50 hover:bg-gray-100 border-gray-200'
                    }`}
                  >
                    <span className="text-sm font-medium">{option}</span>
                    {checkinData.sleep_quality === option && (
                      <span className="ml-2 text-blue-600">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sleep Hours */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-4">Sleep Duration</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {CHECKIN_OPTIONS.sleep_hours.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => updateCheckin('sleep_hours', option)}
                    className={`p-3 text-center border rounded-xl transition-all ${
                      checkinData.sleep_hours === option
                        ? 'bg-indigo-50 border-indigo-300 shadow-md'
                        : 'bg-gray-50 hover:bg-gray-100 border-gray-200'
                    }`}
                  >
                    <span className="text-sm font-medium">{option}</span>
                    {checkinData.sleep_hours === option && (
                      <span className="ml-2 text-indigo-600">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Energy Level */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-4">Energy Level</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {CHECKIN_OPTIONS.energy_level.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => updateCheckin('energy_level', option)}
                    className={`p-3 text-left border rounded-xl transition-all ${
                      checkinData.energy_level === option
                        ? 'bg-green-50 border-green-300 shadow-md'
                        : 'bg-gray-50 hover:bg-gray-100 border-gray-200'
                    }`}
                  >
                    <span className="text-sm font-medium">{option}</span>
                    {checkinData.energy_level === option && (
                      <span className="ml-2 text-green-600">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Mood */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-4">Mood</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {CHECKIN_OPTIONS.mood.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => updateCheckin('mood', option)}
                    className={`p-3 text-left border rounded-xl transition-all ${
                      checkinData.mood === option
                        ? 'bg-purple-50 border-purple-300 shadow-md'
                        : 'bg-gray-50 hover:bg-gray-100 border-gray-200'
                    }`}
                  >
                    <span className="text-sm font-medium">{option}</span>
                    {checkinData.mood === option && (
                      <span className="ml-2 text-purple-600">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Digestion */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-4">Digestion</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {CHECKIN_OPTIONS.digestion.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => updateCheckin('digestion', option)}
                    className={`p-3 text-left border rounded-xl transition-all ${
                      checkinData.digestion === option
                        ? 'bg-yellow-50 border-yellow-300 shadow-md'
                        : 'bg-gray-50 hover:bg-gray-100 border-gray-200'
                    }`}
                  >
                    <span className="text-sm font-medium">{option}</span>
                    {checkinData.digestion === option && (
                      <span className="ml-2 text-yellow-600">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Bowel Movement */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-4">Bowel Movement</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {CHECKIN_OPTIONS.bowel_movement.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => updateCheckin('bowel_movement', option)}
                    className={`p-3 text-left border rounded-xl transition-all ${
                      checkinData.bowel_movement === option
                        ? 'bg-orange-50 border-orange-300 shadow-md'
                        : 'bg-gray-50 hover:bg-gray-100 border-gray-200'
                    }`}
                  >
                    <span className="text-sm font-medium">{option}</span>
                    {checkinData.bowel_movement === option && (
                      <span className="ml-2 text-orange-600">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Skin Condition */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-4">Skin Condition</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {CHECKIN_OPTIONS.skin_condition.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => updateCheckin('skin_condition', option)}
                    className={`p-3 text-left border rounded-xl transition-all ${
                      checkinData.skin_condition === option
                        ? 'bg-pink-50 border-pink-300 shadow-md'
                        : 'bg-gray-50 hover:bg-gray-100 border-gray-200'
                    }`}
                  >
                    <span className="text-sm font-medium">{option}</span>
                    {checkinData.skin_condition === option && (
                      <span className="ml-2 text-pink-600">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Physical Symptoms */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-4">Any physical symptoms? (Optional)</label>
              <div className="grid grid-cols-2 gap-3">
                {['headache', 'digestive_issues', 'fatigue', 'joint_pain', 'skin_issues', 'none'].map((symptom) => (
                  <button
                    key={symptom}
                    onClick={() => {
                      const symptoms = checkinData.physical_symptoms || []
                      if (symptom === 'none') {
                        updateCheckin('physical_symptoms', ['none'])
                      } else {
                        const newSymptoms = symptoms.includes(symptom)
                          ? symptoms.filter((s: string) => s !== symptom)
                          : [...symptoms.filter((s: string) => s !== 'none'), symptom]
                        updateCheckin('physical_symptoms', newSymptoms)
                      }
                    }}
                    className={`py-2 px-3 rounded-lg text-sm transition-all capitalize ${
                      (checkinData.physical_symptoms || []).includes(symptom)
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {symptom.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!hasMinimumData}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CheckCircleIcon className="w-5 h-5 inline mr-2" />
              Generate My Wellness Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Constitution Results Component with Pie Chart
function ConstitutionResults({ 
  constitution, 
  onContinue 
}: { 
  constitution: ConstitutionResult
  onContinue: () => void 
}) {
  const colors = {
    wind: '#06B6D4', // Light Blue/Cyan
    flame: '#F97316', // Orange
    ground: '#65A30D' // Green
  }

  const createPieChart = () => {
    const size = 200
    const center = size / 2
    const radius = 80
    
    let currentAngle = -90 // Start from top
    const segments = []
    
    const data = [
      { name: 'Wind', value: constitution.wind, color: colors.wind },
      { name: 'Flame', value: constitution.flame, color: colors.flame },
      { name: 'Ground', value: constitution.ground, color: colors.ground }
    ].filter(d => d.value > 0)
    
    data.forEach((segment) => {
      const angle = (segment.value / 100) * 360
      const startAngle = currentAngle
      const endAngle = currentAngle + angle
      
      const x1 = center + radius * Math.cos((startAngle * Math.PI) / 180)
      const y1 = center + radius * Math.sin((startAngle * Math.PI) / 180)
      const x2 = center + radius * Math.cos((endAngle * Math.PI) / 180)
      const y2 = center + radius * Math.sin((endAngle * Math.PI) / 180)
      
      const largeArc = angle > 180 ? 1 : 0
      const pathData = [
        `M ${center} ${center}`,
        `L ${x1} ${y1}`,
        `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
        'Z'
      ].join(' ')
      
      segments.push(
        <path
          key={segment.name}
          d={pathData}
          fill={segment.color}
          stroke="white"
          strokeWidth="2"
        />
      )
      
      currentAngle += angle
    })
    
    return segments
  }

  const getDominantArchetype = () => {
    if (constitution.wind > constitution.flame && constitution.wind > constitution.ground) {
      return { name: 'Wind Energy', emoji: '🌬️', description: 'Restless Wind' }
    } else if (constitution.flame > constitution.ground) {
      return { name: 'Flame Energy', emoji: '🔥', description: 'Burning Flame' }  
    } else {
      return { name: 'Ground Energy', emoji: '🌍', description: 'Stagnant Ground' }
    }
  }

  const dominant = getDominantArchetype()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-2xl w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Wellness State</h2>
          <p className="text-lg text-gray-600">
            Your current wellness state: {constitution.wind}% Wind, {constitution.flame}% Flame, {constitution.ground}% Ground
          </p>
        </div>

        {/* Pie Chart */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <svg width="200" height="200" className="transform -rotate-90">
              {createPieChart()}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-1">{dominant.emoji}</div>
                <div className="text-sm font-semibold text-gray-700">{dominant.name}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center space-x-6 mb-8">
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: colors.wind }}></div>
            <span className="text-sm font-medium">Wind {constitution.wind}%</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: colors.flame }}></div>
            <span className="text-sm font-medium">Flame {constitution.flame}%</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: colors.ground }}></div>
            <span className="text-sm font-medium">Ground {constitution.ground}%</span>
          </div>
        </div>

        {/* Interpretation */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            {dominant.emoji} {dominant.description}
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            {constitution.description}
          </p>
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">Your personalized focus:</h4>
            <p className="text-gray-700">{constitution.recommendations[0]}</p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-xs text-blue-800">
            <strong>Disclaimer:</strong> This assessment is for self-awareness and wellness guidance only. 
            It is not a medical diagnosis or substitute for professional healthcare advice. 
            Please consult a qualified practitioner for medical concerns.
          </p>
        </div>

        <button
          onClick={onContinue}
          className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105"
        >
          Continue to Your Daily Check-in
        </button>
      </div>
    </div>
  )
}