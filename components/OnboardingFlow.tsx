'use client'

import { useState, useCallback, useEffect } from 'react'
import { 
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckCircleIcon,
  SparklesIcon,
  HeartIcon,
  ClockIcon,
  HomeIcon,
  UserGroupIcon,
  ExclamationTriangleIcon,
  CalendarDaysIcon,
  MoonIcon,
  SunIcon,
  CogIcon,
  ArrowRightIcon,
  InformationCircleIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'

type OnboardingStep = 
  | 'welcome'
  | 'constitution_intro'
  | 'constitution_question'
  | 'constitution_results' 
  | 'context_work'
  | 'context_living'
  | 'context_stressors'
  | 'context_resources'
  | 'completion'
  | 'first_preview'

interface ConstitutionAnswer {
  questionIndex: number
  selectedTypes: Set<string>
}

interface ContextData {
  workSchedule: string
  livingSituation: string
  stressors: string[]
  timeAvailable: string
  spaceAvailable: string
}

interface OnboardingFlowProps {
  onComplete: (data: {
    constitution: any
    context: ContextData
  }) => void
}

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('welcome')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [constitutionAnswers, setConstitutionAnswers] = useState<ConstitutionAnswer[]>([])
  const [constitutionResults, setConstitutionResults] = useState<any>(null)
  const [contextData, setContextData] = useState<ContextData>({
    workSchedule: '',
    livingSituation: '',
    stressors: [],
    timeAvailable: '',
    spaceAvailable: ''
  })

  // Constitution questions from revised specification
  const constitutionQuestions = [
    {
      question: "When you think about your energy over the last couple of weeks, how does it usually feel?",
      options: [
        { text: "🌬️ All over the place… bursts of energy, then I crash.", type: "wind" },
        { text: "🔥 Strong and focused, but I burn out quickly.", type: "flame" },
        { text: "🌍 Heavy, slow, hard to get moving.", type: "ground" }
      ]
    },
    {
      question: "How has your sleep been lately?",
      options: [
        { text: "🌬️ I toss and turn, it's hard to fall or stay asleep.", type: "wind" },
        { text: "🔥 I sleep, but it feels intense or restless — sometimes wake up hot or sweaty.", type: "flame" },
        { text: "🌍 I sleep long and deep, but wake up groggy or still tired.", type: "ground" }
      ]
    },
    {
      question: "How does your stomach usually feel after eating?",
      options: [
        { text: "🌬️ Bloated, gassy, or unpredictable.", type: "wind" },
        { text: "🔥 Hungry often, sometimes get heartburn or loose stools.", type: "flame" },
        { text: "🌍 Heavy, slow, or constipated.", type: "ground" }
      ]
    },
    {
      question: "If you tune into your body right now, what do you notice most?",
      options: [
        { text: "🌬️ Dry skin, cracking joints, or I feel cold easily.", type: "wind" },
        { text: "🔥 I run hot, sweat easily, or get redness/inflammation.", type: "flame" },
        { text: "🌍 I feel puffy, swollen, or heavy in my body.", type: "ground" }
      ]
    },
    {
      question: "How would you describe your emotional state lately?",
      options: [
        { text: "🌬️ Anxious, restless, or overthinking a lot.", type: "wind" },
        { text: "🔥 Irritable, impatient, or critical of myself/others.", type: "flame" },
        { text: "🌍 Low mood, unmotivated, or wanting to withdraw.", type: "ground" }
      ]
    },
    {
      question: "When cravings hit, what do you usually reach for?",
      options: [
        { text: "🌬️ Crunchy snacks, chips, coffee, or stimulants.", type: "wind" },
        { text: "🔥 Spicy foods, salty snacks, strong flavors, or caffeine.", type: "flame" },
        { text: "🌍 Sweet foods, desserts, heavy or creamy comfort foods.", type: "ground" }
      ]
    },
    {
      question: "When stress builds up, how do you usually react?",
      options: [
        { text: "🌬️ My mind races, I can't switch off.", type: "wind" },
        { text: "🔥 I snap at people or overwork myself.", type: "flame" },
        { text: "🌍 I shut down, eat for comfort, or procrastinate.", type: "ground" }
      ]
    },
    {
      question: "How has your focus been when working or doing tasks?",
      options: [
        { text: "🌬️ I get distracted, jump from one thing to another.", type: "wind" },
        { text: "🔥 I focus hard but get tense, impatient, or perfectionist.", type: "flame" },
        { text: "🌍 It's hard to focus, my mind feels foggy or slow.", type: "ground" }
      ]
    },
    {
      question: "Noticing your body lately — how has it been shifting?",
      options: [
        { text: "🌬️ Weight swings up and down quickly, hard to maintain.", type: "wind" },
        { text: "🔥 Weight is mostly stable, but stress adds belly fat.", type: "flame" },
        { text: "🌍 Steady weight gain, puffiness, or water retention.", type: "ground" }
      ]
    },
    {
      question: "How does your day usually flow?",
      options: [
        { text: "🌬️ Unpredictable, irregular routine, sometimes skipping meals/sleep.", type: "wind" },
        { text: "🔥 Very driven and scheduled, but I often overpack my day.", type: "flame" },
        { text: "🌍 Slow-paced, repetitive, sometimes stuck in the same loop.", type: "ground" }
      ]
    }
  ]

  // Calculate constitution results
  const calculateConstitutionResults = useCallback(() => {
    let wind = 0, flame = 0, ground = 0

    constitutionAnswers.forEach(answer => {
      answer.selectedTypes.forEach(type => {
        if (type === 'wind') wind++
        else if (type === 'flame') flame++
        else if (type === 'ground') ground++
      })
    })

    const total = wind + flame + ground || 1
    const windPercent = Math.round((wind / total) * 100)
    const flamePercent = Math.round((flame / total) * 100)
    const groundPercent = 100 - windPercent - flamePercent

    let dominant: 'wind' | 'flame' | 'ground'
    let archetypeName: string
    let description: string
    let recommendations: string[]

    if (wind >= flame && wind >= ground) {
      dominant = 'wind'
      archetypeName = 'Restless Wind'
      description = `Your energy feels like it's moving too fast, leaving you scattered and drained — let's steady your flow. Your Wind pattern shows up as bursts of energy followed by crashes, irregular sleep, racing thoughts, and unpredictable digestion. When balanced, your Wind energy brings creativity, adaptability, and quick thinking. The key is creating gentle rhythm and grounding practices that anchor your natural mobility without restricting your creative flow.`
      recommendations = [
        'Evening Wind-Down (5 min) — slow breathing + gentle stretches to settle mind and body',
        'Steady Breakfast (Daily) — warm, grounding meal at same time for rhythm and digestion',
        'Gentle Movement Breaks (2–3x/day) — walk or stretches mid-day to anchor scattered energy'
      ]
    } else if (flame >= ground) {
      dominant = 'flame'
      archetypeName = 'Burning Flame'
      description = `Your inner fire is running high, giving you drive but also leaving signs of heat and burnout — let's cool and balance it. Your Flame pattern shows as intense focus and strong digestion, but also irritability, inflammation, perfectionist tendencies, and signs of overheating. When balanced, your Flame energy brings sharp intelligence, strong leadership, and excellent metabolism. The key is cooling practices that support your natural drive while preventing burnout.`
      recommendations = [
        'Cooling Lunch (Daily) — veggies/light grains to reduce internal heat',
        'Micro-Pause (2–3 min, 2x/day) — unclench jaw, roll shoulders, breathe slowly',
        'Evening Ritual (Daily) — warm herbal tea + dim lights to calm mind'
      ]
    } else {
      dominant = 'ground'
      archetypeName = 'Stagnant Ground'
      description = `Your body feels weighed down and slow, steady but stuck — let's gently spark lightness and movement again. Your Ground pattern shows as deep sleep but grogginess, steady energy but difficulty getting started, and strong endurance but tendency toward heaviness. When balanced, your Ground energy brings emotional stability, strong immunity, and calm endurance. The key is gentle stimulation that creates momentum without overwhelming your natural steadiness.`
      recommendations = [
        'Digestive Boost (Before Meals) — warm water/herbal tea to aid digestion',
        'Morning Sunlight & Mobility (10 min) — energize sluggish body',
        'Post-Meal Movement (5–10 min) — walk or light stretching to reduce heaviness'
      ]
    }

    return {
      wind: windPercent,
      flame: flamePercent,
      ground: groundPercent,
      dominant,
      archetype_name: archetypeName,
      description,
      recommendations
    }
  }, [constitutionAnswers])

  // Handle constitution question answer
  const handleConstitutionAnswer = (types: string[]) => {
    const newAnswers = [...constitutionAnswers]
    const existingAnswerIndex = newAnswers.findIndex(a => a.questionIndex === currentQuestionIndex)
    
    if (existingAnswerIndex >= 0) {
      newAnswers[existingAnswerIndex].selectedTypes = new Set(types)
    } else {
      newAnswers.push({
        questionIndex: currentQuestionIndex,
        selectedTypes: new Set(types)
      })
    }
    
    setConstitutionAnswers(newAnswers)
  }

  // Navigation helpers
  const canProceed = () => {
    switch (currentStep) {
      case 'constitution_question':
        const currentAnswer = constitutionAnswers.find(a => a.questionIndex === currentQuestionIndex)
        return currentAnswer && currentAnswer.selectedTypes.size > 0
      case 'context_work':
        return contextData.workSchedule !== ''
      case 'context_living':
        return contextData.livingSituation !== ''
      case 'context_resources':
        return contextData.timeAvailable !== '' && contextData.spaceAvailable !== ''
      default:
        return true
    }
  }

  const handleNext = () => {
    if (currentStep === 'constitution_question') {
      if (currentQuestionIndex < constitutionQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
      } else {
        // Calculate results and move to results screen
        const results = calculateConstitutionResults()
        setConstitutionResults(results)
        setCurrentStep('constitution_results')
      }
    } else {
      // Move to next step
      const steps: OnboardingStep[] = [
        'welcome', 'constitution_intro', 'constitution_question', 'constitution_results',
        'context_work', 'context_living', 'context_stressors', 'context_resources',
        'completion', 'first_preview'
      ]
      const currentIndex = steps.indexOf(currentStep)
      if (currentIndex < steps.length - 1) {
        setCurrentStep(steps[currentIndex + 1])
      } else {
        // Complete onboarding
        onComplete({
          constitution: constitutionResults,
          context: contextData
        })
      }
    }
  }

  const handleBack = () => {
    if (currentStep === 'constitution_question') {
      if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(currentQuestionIndex - 1)
      } else {
        setCurrentStep('constitution_intro')
      }
    } else {
      const steps: OnboardingStep[] = [
        'welcome', 'constitution_intro', 'constitution_question', 'constitution_results',
        'context_work', 'context_living', 'context_stressors', 'context_resources',
        'completion', 'first_preview'
      ]
      const currentIndex = steps.indexOf(currentStep)
      if (currentIndex > 0) {
        setCurrentStep(steps[currentIndex - 1])
      }
    }
  }

  // Progress calculation
  const totalSteps = 10 + 4 // 10 questions + 4 context screens
  const getCurrentProgress = () => {
    switch (currentStep) {
      case 'welcome':
      case 'constitution_intro':
        return 0
      case 'constitution_question':
        return ((currentQuestionIndex + 1) / totalSteps) * 100
      case 'constitution_results':
        return (10 / totalSteps) * 100
      case 'context_work':
        return (11 / totalSteps) * 100
      case 'context_living':
        return (12 / totalSteps) * 100
      case 'context_stressors':
        return (13 / totalSteps) * 100
      case 'context_resources':
        return (14 / totalSteps) * 100
      default:
        return 100
    }
  }

  // Render constitution results pie chart
  const createPieChart = () => {
    if (!constitutionResults) return null

    const size = 200
    const center = size / 2
    const radius = 80
    
    let currentAngle = -90 // Start from top
    const segments = []
    
    const colors = {
      wind: '#06B6D4', // Cyan
      flame: '#F97316', // Orange
      ground: '#65A30D' // Green
    }

    const data = [
      { name: 'Wind', value: constitutionResults.wind, color: colors.wind },
      { name: 'Flame', value: constitutionResults.flame, color: colors.flame },
      { name: 'Ground', value: constitutionResults.ground, color: colors.ground }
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
          strokeWidth="3"
          className="transition-all duration-500 hover:opacity-80"
        />
      )
      
      currentAngle += angle
    })
    
    return (
      <div className="relative">
        <svg width={size} height={size} className="transform -rotate-90">
          {segments}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">
              {constitutionResults.dominant === 'wind' ? '🌬️' : 
               constitutionResults.dominant === 'flame' ? '🔥' : '🌍'}
            </div>
            <div className="text-sm font-semibold text-gray-700 capitalize">
              {constitutionResults.dominant}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Welcome Screen
  if (currentStep === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <HeartIcon className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Your Wellness Journey</h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              We're about to discover your unique wellness blueprint. This isn't a medical test — 
              it's an insightful exploration of your body's natural tendencies and needs.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <SparklesIcon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Personalized Insights</h3>
                <p className="text-sm text-gray-600">Discover your unique constitution and what your body needs to thrive</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <ClockIcon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Takes 5 Minutes</h3>
                <p className="text-sm text-gray-600">A thoughtful assessment that fits into your busy schedule</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <ShieldCheckIcon className="w-6 h-6 text-cyan-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Private & Secure</h3>
                <p className="text-sm text-gray-600">Your responses are encrypted and used only for your personalized plan</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setCurrentStep('constitution_intro')}
            className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg inline-flex items-center"
          >
            Begin Your Assessment
            <ArrowRightIcon className="w-5 h-5 ml-2" />
          </button>

          <p className="text-sm text-gray-500 mt-6 max-w-lg mx-auto">
            This assessment is based on traditional wellness principles and is not intended for medical diagnosis. 
            It's designed to help you understand your body's natural patterns and preferences.
          </p>
        </div>
      </div>
    )
  }

  // Constitution Intro
  if (currentStep === 'constitution_intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Discover Your Constitution</h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              We'll ask you 10 questions about how you've been feeling lately. Choose all options that resonate with you — 
              this helps us understand your unique wellness patterns.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl mb-8">
            <div className="flex items-center justify-center space-x-8 mb-8">
              <div className="text-center">
                <div className="text-4xl mb-2">🌬️</div>
                <div className="text-sm font-medium text-gray-700">Wind</div>
                <div className="text-xs text-gray-500">Movement & Change</div>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🔥</div>
                <div className="text-sm font-medium text-gray-700">Flame</div>
                <div className="text-xs text-gray-500">Intensity & Focus</div>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🌍</div>
                <div className="text-sm font-medium text-gray-700">Ground</div>
                <div className="text-xs text-gray-500">Stability & Grounding</div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-start">
                <InformationCircleIcon className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-sm text-blue-800 font-medium">💡 Multi-select allowed:</p>
                  <p className="text-sm text-blue-700 mt-1">
                    You can choose multiple answers for each question if they resonate with you. 
                    This helps us capture your current state more accurately.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setCurrentStep('welcome')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors inline-flex items-center"
            >
              <ChevronLeftIcon className="w-5 h-5 mr-2" />
              Back
            </button>
            
            <button
              onClick={() => setCurrentStep('constitution_question')}
              className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg inline-flex items-center"
            >
              Start Questions
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Constitution Questions
  if (currentStep === 'constitution_question') {
    const currentQuestion = constitutionQuestions[currentQuestionIndex]
    const currentAnswer = constitutionAnswers.find(a => a.questionIndex === currentQuestionIndex)
    const selectedTypes = currentAnswer?.selectedTypes || new Set()

    const handleOptionToggle = (type: string) => {
      const newTypes = new Set(selectedTypes)
      if (newTypes.has(type)) {
        newTypes.delete(type)
      } else {
        newTypes.add(type)
      }
      handleConstitutionAnswer(Array.from(newTypes))
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto w-full">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-700">Constitution Assessment</span>
              <span className="text-sm text-gray-500">
                {currentQuestionIndex + 1} of {constitutionQuestions.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-500"
                style={{ width: `${getCurrentProgress()}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {currentQuestion.question}
            </h2>
            <p className="text-sm text-gray-600 mb-8">Choose all that resonate with how you've been feeling</p>

            <div className="space-y-4 mb-8">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedTypes.has(option.type)
                return (
                  <button
                    key={index}
                    onClick={() => handleOptionToggle(option.type)}
                    className={`w-full p-4 text-left border-2 rounded-xl transition-all transform hover:scale-[1.02] ${
                      isSelected 
                        ? 'border-emerald-300 bg-emerald-50 shadow-md' 
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{option.text}</span>
                      {isSelected && (
                        <CheckCircleIcon className="w-6 h-6 text-emerald-600" />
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
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors inline-flex items-center"
              >
                <ChevronLeftIcon className="w-5 h-5 mr-2" />
                Back
              </button>

              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none inline-flex items-center"
              >
                {currentQuestionIndex === constitutionQuestions.length - 1 ? 'See My Results' : 'Next'}
                <ChevronRightIcon className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Constitution Results
  if (currentStep === 'constitution_results' && constitutionResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4">
        <div className="max-w-3xl mx-auto w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Wellness Constitution</h1>
            <p className="text-lg text-gray-600">
              Here's what your responses reveal about your unique wellness patterns
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl mb-8">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
              {/* Pie Chart */}
              <div className="flex-shrink-0">
                {createPieChart()}
                
                {/* Legend */}
                <div className="flex justify-center space-x-4 mt-6">
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded-full mr-2 bg-cyan-500"></div>
                    <span className="text-sm font-medium">Wind {constitutionResults.wind}%</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded-full mr-2 bg-orange-500"></div>
                    <span className="text-sm font-medium">Flame {constitutionResults.flame}%</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded-full mr-2 bg-green-600"></div>
                    <span className="text-sm font-medium">Ground {constitutionResults.ground}%</span>
                  </div>
                </div>
              </div>

              {/* Results Content */}
              <div className="flex-1">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-3 flex items-center">
                    <span className="text-3xl mr-3">
                      {constitutionResults.dominant === 'wind' ? '🌬️' : 
                       constitutionResults.dominant === 'flame' ? '🔥' : '🌍'}
                    </span>
                    {constitutionResults.archetype_name}
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {constitutionResults.description}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <SparklesIcon className="w-5 h-5 mr-2 text-emerald-600" />
                    Your Personalized Focus Areas
                  </h3>
                  <ul className="space-y-2">
                    {constitutionResults.recommendations.map((rec: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <CheckCircleIcon className="w-5 h-5 text-emerald-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-start">
              <ExclamationTriangleIcon className="w-6 h-6 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-blue-800 font-medium mb-1">Important Disclaimer</p>
                <p className="text-sm text-blue-700">
                  This assessment is for wellness guidance and self-awareness only. It is not a medical diagnosis 
                  or substitute for professional healthcare advice. Please consult a qualified practitioner for 
                  medical concerns.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={handleBack}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors inline-flex items-center"
            >
              <ChevronLeftIcon className="w-5 h-5 mr-2" />
              Back to Questions
            </button>

            <button
              onClick={handleNext}
              className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg inline-flex items-center"
            >
              Continue to Personalize
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Context Screens - Work Schedule
  if (currentStep === 'context_work') {
    const workOptions = [
      { value: 'day', label: 'Day Shift', description: 'Regular 9-5 or morning hours', icon: SunIcon },
      { value: 'night', label: 'Night Shift', description: 'Evening or overnight work', icon: MoonIcon },
      { value: 'rotating', label: 'Rotating Schedule', description: 'Changing shifts or irregular hours', icon: CogIcon },
      { value: 'flexible', label: 'Flexible Schedule', description: 'Remote work or flexible timing', icon: ClockIcon }
    ]

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Work Schedule</h1>
            <p className="text-lg text-gray-600">
              Understanding your work rhythm helps us recommend the best timing for your wellness practices
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {workOptions.map((option) => {
                const Icon = option.icon
                const isSelected = contextData.workSchedule === option.value
                
                return (
                  <button
                    key={option.value}
                    onClick={() => setContextData({ ...contextData, workSchedule: option.value })}
                    className={`p-6 border-2 rounded-xl transition-all transform hover:scale-[1.02] text-left ${
                      isSelected 
                        ? 'border-emerald-300 bg-emerald-50 shadow-md' 
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start">
                      <Icon className={`w-8 h-8 mr-4 mt-1 ${isSelected ? 'text-emerald-600' : 'text-gray-400'}`} />
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{option.label}</h3>
                        <p className="text-sm text-gray-600">{option.description}</p>
                        {isSelected && (
                          <CheckCircleIcon className="w-5 h-5 text-emerald-600 mt-2" />
                        )}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="flex justify-between">
              <button
                onClick={handleBack}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors inline-flex items-center"
              >
                <ChevronLeftIcon className="w-5 h-5 mr-2" />
                Back
              </button>

              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none inline-flex items-center"
              >
                Next
                <ChevronRightIcon className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Context Screens - Living Situation
  if (currentStep === 'context_living') {
    const livingOptions = [
      { 
        value: 'alone', 
        label: 'Living Alone', 
        description: 'You have your own space and privacy',
        icon: HomeIcon,
        color: 'emerald'
      },
      { 
        value: 'family', 
        label: 'With Family', 
        description: 'Living with family members or children',
        icon: UserGroupIcon,
        color: 'blue'
      },
      { 
        value: 'roommates', 
        label: 'With Roommates', 
        description: 'Sharing space with friends or roommates',
        icon: UserGroupIcon,
        color: 'purple'
      }
    ]

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Living Situation</h1>
            <p className="text-lg text-gray-600">
              This helps us suggest practices that work well with your living environment
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="space-y-4 mb-8">
              {livingOptions.map((option) => {
                const Icon = option.icon
                const isSelected = contextData.livingSituation === option.value
                
                return (
                  <button
                    key={option.value}
                    onClick={() => setContextData({ ...contextData, livingSituation: option.value })}
                    className={`w-full p-6 border-2 rounded-xl transition-all transform hover:scale-[1.02] text-left ${
                      isSelected 
                        ? 'border-emerald-300 bg-emerald-50 shadow-md' 
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Icon className={`w-8 h-8 mr-4 ${isSelected ? 'text-emerald-600' : 'text-gray-400'}`} />
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{option.label}</h3>
                          <p className="text-sm text-gray-600">{option.description}</p>
                        </div>
                      </div>
                      {isSelected && (
                        <CheckCircleIcon className="w-6 h-6 text-emerald-600" />
                      )}
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="flex justify-between">
              <button
                onClick={handleBack}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors inline-flex items-center"
              >
                <ChevronLeftIcon className="w-5 h-5 mr-2" />
                Back
              </button>

              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none inline-flex items-center"
              >
                Next
                <ChevronRightIcon className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Context Screens - Current Stressors
  if (currentStep === 'context_stressors') {
    const stressorOptions = [
      { value: 'work_overload', label: 'Work Overload', icon: '💼' },
      { value: 'family_responsibilities', label: 'Family Responsibilities', icon: '👨‍👩‍👧‍👦' },
      { value: 'financial_stress', label: 'Financial Concerns', icon: '💰' },
      { value: 'health_concerns', label: 'Health Issues', icon: '🏥' },
      { value: 'relationship_issues', label: 'Relationship Challenges', icon: '💔' },
      { value: 'social_isolation', label: 'Feeling Isolated', icon: '😔' },
      { value: 'sleep_disruption', label: 'Sleep Problems', icon: '😴' },
      { value: 'overwhelm', label: 'General Overwhelm', icon: '🌪️' },
      { value: 'none', label: 'No Major Stressors', icon: '😌' }
    ]

    const toggleStressor = (value: string) => {
      const newStressors = [...contextData.stressors]
      
      if (value === 'none') {
        setContextData({ ...contextData, stressors: newStressors.includes('none') ? [] : ['none'] })
      } else {
        const filtered = newStressors.filter(s => s !== 'none')
        if (filtered.includes(value)) {
          setContextData({ ...contextData, stressors: filtered.filter(s => s !== value) })
        } else {
          setContextData({ ...contextData, stressors: [...filtered, value] })
        }
      }
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4">
        <div className="max-w-3xl mx-auto w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Current Life Stressors</h1>
            <p className="text-lg text-gray-600">
              Select any areas that have been challenging lately. This helps us provide more targeted support.
            </p>
            <p className="text-sm text-gray-500 mt-2">You can select multiple options or skip if nothing applies</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {stressorOptions.map((option) => {
                const isSelected = contextData.stressors.includes(option.value)
                
                return (
                  <button
                    key={option.value}
                    onClick={() => toggleStressor(option.value)}
                    className={`p-4 border-2 rounded-xl transition-all transform hover:scale-[1.02] text-center ${
                      isSelected 
                        ? 'border-emerald-300 bg-emerald-50 shadow-md' 
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="text-2xl mb-2">{option.icon}</div>
                    <h3 className="font-medium text-gray-900 text-sm">{option.label}</h3>
                    {isSelected && (
                      <CheckCircleIcon className="w-5 h-5 text-emerald-600 mx-auto mt-2" />
                    )}
                  </button>
                )
              })}
            </div>

            <div className="flex justify-between">
              <button
                onClick={handleBack}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors inline-flex items-center"
              >
                <ChevronLeftIcon className="w-5 h-5 mr-2" />
                Back
              </button>

              <button
                onClick={handleNext}
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg inline-flex items-center"
              >
                Next
                <ChevronRightIcon className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Context Screens - Available Resources
  if (currentStep === 'context_resources') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Available Resources</h1>
            <p className="text-lg text-gray-600">
              Help us tailor recommendations to your current time and space constraints
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="space-y-8 mb-8">
              {/* Time Available */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <ClockIcon className="w-5 h-5 mr-2 text-emerald-600" />
                  Daily time for wellness practices
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'very_limited', label: '1-5 minutes' },
                    { value: 'limited', label: '5-15 minutes' },
                    { value: 'moderate', label: '15-30 minutes' },
                    { value: 'flexible', label: '30+ minutes' }
                  ].map((option) => {
                    const isSelected = contextData.timeAvailable === option.value
                    return (
                      <button
                        key={option.value}
                        onClick={() => setContextData({ ...contextData, timeAvailable: option.value })}
                        className={`p-3 border-2 rounded-lg transition-all text-center ${
                          isSelected 
                            ? 'border-emerald-300 bg-emerald-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-medium text-sm">{option.label}</div>
                        {isSelected && <CheckCircleIcon className="w-4 h-4 text-emerald-600 mx-auto mt-1" />}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Space Available */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <HomeIcon className="w-5 h-5 mr-2 text-emerald-600" />
                  Available space for practices
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'very_limited', label: 'Desk/chair only' },
                    { value: 'limited', label: 'Small room space' },
                    { value: 'home', label: 'Full room available' },
                    { value: 'outdoor', label: 'Outdoor access too' }
                  ].map((option) => {
                    const isSelected = contextData.spaceAvailable === option.value
                    return (
                      <button
                        key={option.value}
                        onClick={() => setContextData({ ...contextData, spaceAvailable: option.value })}
                        className={`p-3 border-2 rounded-lg transition-all text-center ${
                          isSelected 
                            ? 'border-emerald-300 bg-emerald-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-medium text-sm">{option.label}</div>
                        {isSelected && <CheckCircleIcon className="w-4 h-4 text-emerald-600 mx-auto mt-1" />}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={handleBack}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors inline-flex items-center"
              >
                <ChevronLeftIcon className="w-5 h-5 mr-2" />
                Back
              </button>

              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none inline-flex items-center"
              >
                Complete Assessment
                <CheckCircleIcon className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Completion Screen
  if (currentStep === 'completion') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="animate-bounce mb-6">
              <CheckCircleIcon className="w-16 h-16 text-emerald-500 mx-auto" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Your Wellness Blueprint is Ready! 🎉
            </h1>
            
            <div className="mb-8">
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Based on your <strong>{constitutionResults?.archetype_name}</strong> constitution and personal context, 
                we've created your personalized wellness approach.
              </p>

              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center justify-center">
                  <SparklesIcon className="w-5 h-5 mr-2 text-emerald-600" />
                  What happens next:
                </h3>
                <div className="space-y-3 text-left max-w-md mx-auto">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <span className="text-xs font-bold text-emerald-600">1</span>
                    </div>
                    <span className="text-sm text-gray-700">Daily check-ins to understand your current state</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <span className="text-xs font-bold text-emerald-600">2</span>
                    </div>
                    <span className="text-sm text-gray-700">Personalized daily plans with 3-5 micro-actions</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <span className="text-xs font-bold text-emerald-600">3</span>
                    </div>
                    <span className="text-sm text-gray-700">Weekly insights showing your progress patterns</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg inline-flex items-center"
            >
              See Your First Daily Plan
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Default fallback
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading your wellness journey...</p>
      </div>
    </div>
  )
}