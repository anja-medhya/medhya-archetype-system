'use client'

import { useState, useEffect, useCallback } from 'react'
import { 
  HeartIcon,
  MoonIcon,
  ClockIcon,
  SparklesIcon,
  BoltIcon,
  FaceSmileIcon,
  SunIcon,
  ChevronRightIcon,
  ChevronLeftIcon,
  CheckCircleIcon,
  InformationCircleIcon,
  ArrowRightIcon,
  PencilIcon
} from '@heroicons/react/24/outline'
import { 
  HeartIcon as HeartSolidIcon,
  MoonIcon as MoonSolidIcon,
  ClockIcon as ClockSolidIcon,
  SparklesIcon as SparklesSolidIcon,
  BoltIcon as BoltSolidIcon,
  FaceSmileIcon as FaceSmileSolidIcon,
  SunIcon as SunSolidIcon
} from '@heroicons/react/24/solid'

interface DailyCheckinData {
  sleep_quality: string
  sleep_hours: string
  digestion: string
  bowel_movement: string
  energy_level: string
  mood: string
  skin_condition: string
  notes?: string
}

interface DailyCheckinProps {
  onComplete: (data: DailyCheckinData) => void
  yesterdayData?: Partial<DailyCheckinData>
  constitution?: {
    dominant: 'air' | 'fire' | 'earth'
    archetype_name: string
  }
}

type CheckinStep = 'welcome' | 'sleep_quality' | 'sleep_hours' | 'digestion' | 'bowel_movement' | 'energy_level' | 'mood' | 'skin_condition' | 'notes' | 'completing'

export default function DailyCheckin({ onComplete, yesterdayData, constitution }: DailyCheckinProps) {
  const [currentStep, setCurrentStep] = useState<CheckinStep>('welcome')
  const [checkinData, setCheckinData] = useState<Partial<DailyCheckinData>>({})
  const [showProgress, setShowProgress] = useState(false)

  // Categories configuration with visual design
  const categories = [
    {
      id: 'sleep_quality',
      title: 'Sleep Quality',
      question: 'How was your sleep last night?',
      icon: MoonIcon,
      solidIcon: MoonSolidIcon,
      color: 'indigo',
      helpText: 'Quality sleep affects everything from mood to metabolism',
      options: [
        { value: "Deep and restful", icon: '😴', description: 'Woke up refreshed and energized' },
        { value: "Good, woke up refreshed", icon: '🌙', description: 'Solid sleep, feeling good' },
        { value: "Light but adequate", icon: '💤', description: 'Not perfect but got what I needed' },
        { value: "Restless, tossing and turning", icon: '😵‍💫', description: 'Kept waking up during the night' },
        { value: "Broken, woke up multiple times", icon: '😮‍💨', description: 'Very interrupted sleep' },
        { value: "Barely slept", icon: '😳', description: 'Hardly got any rest at all' }
      ]
    },
    {
      id: 'sleep_hours',
      title: 'Sleep Duration',
      question: 'How many hours did you sleep?',
      icon: ClockIcon,
      solidIcon: ClockSolidIcon,
      color: 'purple',
      helpText: 'Most adults need 7-9 hours for optimal health',
      options: [
        { value: "More than 9 hours", icon: '🛌', description: 'Got plenty of rest' },
        { value: "8-9 hours", icon: '😊', description: 'Great amount of sleep' },
        { value: "7-8 hours", icon: '✨', description: 'Right in the sweet spot' },
        { value: "6-7 hours", icon: '🙂', description: 'Could use a bit more' },
        { value: "5-6 hours", icon: '😐', description: 'Definitely not enough' },
        { value: "Less than 5 hours", icon: '😴', description: 'Way too little sleep' }
      ]
    },
    {
      id: 'digestion',
      title: 'Digestion',
      question: 'How is your digestive system feeling?',
      icon: SparklesIcon,
      solidIcon: SparklesSolidIcon,
      color: 'amber',
      helpText: 'Digestion is central to how you absorb nutrients and energy',
      options: [
        { value: "Strong and comfortable", icon: '💪', description: 'Everything working perfectly' },
        { value: "Good, no issues", icon: '😌', description: 'Feeling balanced and normal' },
        { value: "Mild bloating or discomfort", icon: '🤔', description: 'A little off but manageable' },
        { value: "Heavy, sluggish after meals", icon: '😑', description: 'Takes a while to feel normal' },
        { value: "Acidic, burning sensation", icon: '🔥', description: 'Some heartburn or acid feeling' },
        { value: "Very uncomfortable, painful", icon: '😣', description: 'Really struggling with digestion' }
      ]
    },
    {
      id: 'bowel_movement',
      title: 'Elimination',
      question: 'How are your bowel movements?',
      icon: SunIcon,
      solidIcon: SunSolidIcon,
      color: 'orange',
      helpText: 'Regular elimination is a key sign of healthy digestion',
      options: [
        { value: "Regular and well-formed", icon: '✅', description: 'Healthy and consistent pattern' },
        { value: "Good, once daily", icon: '👍', description: 'Regular and comfortable' },
        { value: "Slightly loose or urgent", icon: '⚡', description: 'A bit more frequent than usual' },
        { value: "Constipated, difficult", icon: '😤', description: 'Hard to go, feeling blocked' },
        { value: "Irregular, inconsistent", icon: '🌊', description: 'Pattern keeps changing' },
        { value: "Very loose or multiple times", icon: '💨', description: 'Much more frequent than normal' }
      ]
    },
    {
      id: 'energy_level',
      title: 'Energy Level',
      question: 'What\'s your energy like today?',
      icon: BoltIcon,
      solidIcon: BoltSolidIcon,
      color: 'emerald',
      helpText: 'Energy levels reflect your body\'s overall balance and vitality',
      options: [
        { value: "Vibrant and sustained", icon: '⚡', description: 'Feeling amazing and energetic' },
        { value: "Good, steady throughout day", icon: '🔋', description: 'Consistent positive energy' },
        { value: "Moderate, some afternoon dips", icon: '📊', description: 'Decent with natural ups and downs' },
        { value: "Low but manageable", icon: '🪫', description: 'Getting by but not thriving' },
        { value: "Tired, dragging myself", icon: '😮‍💨', description: 'Really having to push through' },
        { value: "Exhausted, can barely function", icon: '😵', description: 'Running on empty' }
      ]
    },
    {
      id: 'mood',
      title: 'Emotional State',
      question: 'How are you feeling emotionally?',
      icon: FaceSmileIcon,
      solidIcon: FaceSmileSolidIcon,
      color: 'rose',
      helpText: 'Your emotional state affects and reflects your physical wellness',
      options: [
        { value: "Calm and positive", icon: '😊', description: 'Feeling centered and optimistic' },
        { value: "Balanced, feeling good", icon: '🙂', description: 'Stable and content overall' },
        { value: "Neutral, okay overall", icon: '😐', description: 'Not great, not bad, just okay' },
        { value: "Irritable or impatient", icon: '😤', description: 'Things are getting on my nerves' },
        { value: "Anxious or worried", icon: '😰', description: 'Feeling stressed or concerned' },
        { value: "Low, sad, or overwhelmed", icon: '😔', description: 'Having a really tough time' }
      ]
    },
    {
      id: 'skin_condition',
      title: 'Skin Health',
      question: 'How is your skin looking and feeling?',
      icon: HeartIcon,
      solidIcon: HeartSolidIcon,
      color: 'pink',
      helpText: 'Skin often reflects internal health and balance',
      options: [
        { value: "Clear and glowing", icon: '✨', description: 'Looking and feeling great' },
        { value: "Good, no major issues", icon: '😌', description: 'Pretty normal and healthy' },
        { value: "Slightly dry or oily", icon: '🤔', description: 'A little imbalanced but okay' },
        { value: "Breakouts or irritation", icon: '😕', description: 'Some problem areas appearing' },
        { value: "Very dry, flaky, or cracked", icon: '🏜️', description: 'Really needing moisture and care' },
        { value: "Inflamed, red, or very problematic", icon: '🔴', description: 'Having significant skin issues' }
      ]
    }
  ]

  const getCompletedCategoriesCount = () => {
    return categories.filter(cat => checkinData[cat.id as keyof DailyCheckinData]).length
  }

  const getProgressPercentage = () => {
    if (currentStep === 'welcome') return 0
    if (currentStep === 'notes') return 90
    if (currentStep === 'completing') return 100
    
    const completedCount = getCompletedCategoriesCount()
    return (completedCount / categories.length) * 90
  }

  const getCurrentCategory = () => {
    return categories.find(cat => cat.id === currentStep)
  }

  const updateCheckinData = (field: string, value: string) => {
    setCheckinData(prev => ({ ...prev, [field]: value }))
  }

  const handleOptionSelect = (value: string) => {
    const category = getCurrentCategory()
    if (!category) return

    updateCheckinData(category.id, value)
    
    // Auto-advance after selection (with a small delay for feedback)
    setTimeout(() => {
      handleNext()
    }, 200)
  }

  const handleNext = () => {
    const categoryIds = categories.map(c => c.id) as CheckinStep[]
    const currentIndex = categoryIds.indexOf(currentStep as CheckinStep)
    
    if (currentStep === 'welcome') {
      setCurrentStep('sleep_quality')
      setShowProgress(true)
    } else if (currentIndex >= 0 && currentIndex < categoryIds.length - 1) {
      setCurrentStep(categoryIds[currentIndex + 1] as CheckinStep)
    } else if (currentStep === 'skin_condition') {
      setCurrentStep('notes')
    } else if (currentStep === 'notes') {
      setCurrentStep('completing')
      // Complete the checkin
      setTimeout(() => {
        onComplete(checkinData as DailyCheckinData)
      }, 2000)
    }
  }

  const handleBack = () => {
    const categoryIds = categories.map(c => c.id) as CheckinStep[]
    const currentIndex = categoryIds.indexOf(currentStep as CheckinStep)
    
    if (currentStep === 'sleep_quality') {
      setCurrentStep('welcome')
      setShowProgress(false)
    } else if (currentIndex > 0) {
      setCurrentStep(categoryIds[currentIndex - 1] as CheckinStep)
    } else if (currentStep === 'notes') {
      setCurrentStep('skin_condition')
    }
  }

  const useSameAsYesterday = () => {
    if (yesterdayData) {
      const categoryIds = categories.map(c => c.id)
      const updatedData = { ...checkinData }
      
      categoryIds.forEach(id => {
        if (yesterdayData[id as keyof DailyCheckinData]) {
          updatedData[id as keyof DailyCheckinData] = yesterdayData[id as keyof DailyCheckinData] as string
        }
      })
      
      setCheckinData(updatedData)
      setCurrentStep('notes')
    }
  }

  // Welcome Screen
  if (currentStep === 'welcome') {
    const currentHour = new Date().getHours()
    const greeting = currentHour < 12 ? 'Good morning' : currentHour < 17 ? 'Good afternoon' : 'Good evening'
    const motivationalMessage = constitution?.dominant === 'fire' 
      ? 'Let\'s check in on your inner flame and find balance for today.'
      : constitution?.dominant === 'air'
      ? 'Let\'s ground your energy and see what you need today.'
      : 'Let\'s awaken your vitality and create momentum for today.'

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <HeartSolidIcon className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {greeting}! 👋
            </h1>
            
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              How are you feeling today?
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {motivationalMessage}
            </p>

            <div className="bg-white rounded-2xl p-6 shadow-xl mb-8">
              <p className="text-gray-700 mb-4">
                <strong>This quick check-in helps us understand:</strong>
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-center">
                  <MoonSolidIcon className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
                  <span className="font-medium">Sleep & Rest</span>
                </div>
                <div className="text-center">
                  <SparklesSolidIcon className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                  <span className="font-medium">Digestion</span>
                </div>
                <div className="text-center">
                  <BoltSolidIcon className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                  <span className="font-medium">Energy</span>
                </div>
                <div className="text-center">
                  <FaceSmileSolidIcon className="w-8 h-8 text-rose-500 mx-auto mb-2" />
                  <span className="font-medium">Mood</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleNext}
              className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
            >
              Start Check-in
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </button>

            {yesterdayData && Object.keys(yesterdayData).length > 0 && (
              <button
                onClick={useSameAsYesterday}
                className="w-full py-3 border-2 border-indigo-300 text-indigo-600 rounded-xl font-medium hover:bg-indigo-50 transition-colors flex items-center justify-center"
              >
                <CheckCircleIcon className="w-5 h-5 mr-2" />
                Same as yesterday
              </button>
            )}
          </div>

          <p className="text-xs text-gray-500 mt-6">
            Takes about 2 minutes • Your responses help create your personalized daily plan
          </p>
        </div>
      </div>
    )
  }

  // Category Questions
  const category = getCurrentCategory()
  if (category && currentStep !== 'notes' && currentStep !== 'completing') {
    const selectedValue = checkinData[category.id as keyof DailyCheckinData]
    const IconComponent = category.icon
    const SolidIconComponent = category.solidIcon

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto w-full">
          
          {/* Progress Bar */}
          {showProgress && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-700">Daily Check-in</span>
                <span className="text-sm text-gray-500">
                  {getCompletedCategoriesCount()} of {categories.length} complete
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-gradient-to-r from-indigo-400 to-purple-500 transition-all duration-700"
                  style={{ width: `${getProgressPercentage()}%` }}
                />
              </div>
            </div>
          )}

          {/* Question Card */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            
            {/* Category Header */}
            <div className="text-center mb-8">
              <div className={`w-16 h-16 bg-${category.color}-100 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <SolidIconComponent className={`w-8 h-8 text-${category.color}-600`} />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {category.question}
              </h2>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6">
                <div className="flex items-start">
                  <InformationCircleIcon className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <p className="text-sm text-blue-700">{category.helpText}</p>
                </div>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-8">
              {category.options.map((option, index) => {
                const isSelected = selectedValue === option.value
                return (
                  <button
                    key={index}
                    onClick={() => handleOptionSelect(option.value)}
                    className={`w-full p-4 border-2 rounded-xl transition-all transform hover:scale-[1.02] text-left ${
                      isSelected 
                        ? `border-${category.color}-300 bg-${category.color}-50 shadow-md scale-[1.02]` 
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className="text-2xl mr-4">{option.icon}</div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 mb-1">
                          {option.value}
                        </div>
                        <div className="text-sm text-gray-600">
                          {option.description}
                        </div>
                      </div>
                      {isSelected && (
                        <CheckCircleIcon className={`w-6 h-6 text-${category.color}-600 ml-2`} />
                      )}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button
                onClick={handleBack}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors flex items-center"
              >
                <ChevronLeftIcon className="w-5 h-5 mr-2" />
                Back
              </button>

              {selectedValue && (
                <button
                  onClick={handleNext}
                  className={`px-6 py-3 bg-${category.color}-500 text-white rounded-xl font-semibold hover:bg-${category.color}-600 transition-all transform hover:scale-105 flex items-center`}
                >
                  Next
                  <ChevronRightIcon className="w-5 h-5 ml-2" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Notes Screen
  if (currentStep === 'notes') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto w-full">
          
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-700">Almost done!</span>
              <span className="text-sm text-gray-500">
                {categories.length} of {categories.length} complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-gradient-to-r from-indigo-400 to-purple-500 transition-all duration-700"
                style={{ width: '90%' }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <PencilIcon className="w-8 h-8 text-indigo-600" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Anything else on your mind?
              </h2>
              
              <p className="text-gray-600">
                Optional notes about how you're feeling or what's happening in your life
              </p>
            </div>

            <div className="mb-8">
              <textarea
                value={checkinData.notes || ''}
                onChange={(e) => updateCheckinData('notes', e.target.value)}
                placeholder="e.g., 'Had a stressful meeting', 'Feeling excited about weekend plans', 'Noticed some tension in shoulders'..."
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none transition-colors"
                rows={4}
              />
            </div>

            <div className="flex justify-between">
              <button
                onClick={handleBack}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors flex items-center"
              >
                <ChevronLeftIcon className="w-5 h-5 mr-2" />
                Back
              </button>

              <button
                onClick={handleNext}
                className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all transform hover:scale-105 flex items-center"
              >
                Complete Check-in
                <CheckCircleIcon className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Completion Screen
  if (currentStep === 'completing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            
            {/* Animated Success */}
            <div className="mb-6">
              <div className="animate-bounce">
                <CheckCircleIcon className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Check-in Complete! 🎉
              </h1>
            </div>

            {/* Motivational message based on responses */}
            <div className="mb-8">
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Thank you for taking time to tune into your body's wisdom.
              </p>
              
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
                <h3 className="font-semibold text-gray-900 mb-2 flex items-center justify-center">
                  <SparklesIcon className="w-5 h-5 mr-2 text-emerald-600" />
                  Generating your personalized plan...
                </h3>
                <p className="text-gray-700 text-sm">
                  We're analyzing your responses and creating wellness actions perfectly tailored to how you're feeling today.
                </p>
              </div>
            </div>

            {/* Loading animation */}
            <div className="flex items-center justify-center mb-6">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mr-3"></div>
              <span className="text-gray-600">Creating your daily plan...</span>
            </div>

            {/* Fun fact while loading */}
            <div className="text-sm text-gray-500">
              💡 Did you know? Your daily check-ins help us spot patterns and optimize your wellness journey over time.
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Fallback
  return null
}