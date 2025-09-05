'use client'

import { useState } from 'react'
import { MicroAction } from '@/types'
import { ChevronDownIcon, ClockIcon, FireIcon, CheckCircleIcon, AcademicCapIcon, SparklesIcon } from '@heroicons/react/24/outline'
import { CheckCircleIcon as CheckCircleIconSolid } from '@heroicons/react/24/solid'

interface ActionCardProps {
  action: MicroAction
  completed: boolean
  userLevel: 1 | 2 | 3
  constitution: 'wind' | 'flame' | 'ground'
  onComplete: (actionId: string) => void
  onExpandEducation?: (actionId: string, timeSpent: number) => void
  educationalContent?: {
    explanation: string
    level: number
    canLearnMore: boolean
  }
}

const categoryColors = {
  nutrition: 'bg-emerald-50 border-emerald-200 text-emerald-700',
  movement: 'bg-blue-50 border-blue-200 text-blue-700',
  stress: 'bg-purple-50 border-purple-200 text-purple-700',
  lifestyle: 'bg-amber-50 border-amber-200 text-amber-700',
  mindfulness: 'bg-indigo-50 border-indigo-200 text-indigo-700',
}

const constitutionColors = {
  wind: 'bg-cyan-100 text-cyan-800',
  flame: 'bg-orange-100 text-orange-800', 
  ground: 'bg-yellow-100 text-yellow-800',
}

const difficultyLabels = {
  1: 'Easy',
  2: 'Medium', 
  3: 'Challenge'
}

const difficultyColors = {
  1: 'bg-green-100 text-green-700',
  2: 'bg-yellow-100 text-yellow-700',
  3: 'bg-red-100 text-red-700'
}

export default function ActionCard({ 
  action, 
  completed, 
  userLevel, 
  constitution, 
  onComplete, 
  onExpandEducation,
  educationalContent 
}: ActionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [expandStartTime, setExpandStartTime] = useState<number | null>(null)

  const handleToggleExpansion = () => {
    if (!isExpanded) {
      setExpandStartTime(Date.now())
    } else if (expandStartTime && onExpandEducation) {
      const timeSpent = Math.floor((Date.now() - expandStartTime) / 1000)
      onExpandEducation(action.id, timeSpent)
    }
    setIsExpanded(!isExpanded)
  }

  const handleComplete = () => {
    onComplete(action.id)
  }

  const getBadges = () => {
    const badges = []
    
    if (Array.isArray(action.archetype_specific) && action.archetype_specific.includes(constitution)) {
      badges.push({
        text: `${constitution.charAt(0).toUpperCase() + constitution.slice(1)} Focus`,
        className: constitutionColors[constitution]
      })
    }
    
    if (Array.isArray(action.contextual_adaptations) && action.contextual_adaptations.includes('travel_friendly')) {
      badges.push({
        text: 'Travel-friendly',
        className: 'bg-slate-100 text-slate-700'
      })
    }
    
    if (action.time_minutes <= 2) {
      badges.push({
        text: 'Quick',
        className: 'bg-blue-100 text-blue-700'
      })
    }
    
    if (action.seasonal_boost) {
      badges.push({
        text: 'Seasonal',
        className: 'bg-green-100 text-green-700'
      })
    }
    
    return badges
  }

  const badges = getBadges()

  return (
    <div className={`relative rounded-xl border-2 transition-all duration-300 ${
      completed 
        ? 'bg-green-50 border-green-200 shadow-sm' 
        : 'bg-white border-gray-200 shadow-md hover:shadow-lg hover:border-gray-300'
    }`}>
      
      {/* Completion Celebration Overlay */}
      {completed && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-2 right-2">
            <CheckCircleIconSolid className="w-8 h-8 text-green-500 animate-bounce" />
          </div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-emerald-500 to-green-600 rounded-t-xl"></div>
        </div>
      )}

      <div className="p-5">
        
        {/* Header with Category and Difficulty */}
        <div className="flex items-center justify-between mb-3">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            categoryColors[action.category]
          }`}>
            {action.category.charAt(0).toUpperCase() + action.category.slice(1)}
          </span>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-gray-500">
              <ClockIcon className="w-4 h-4" />
              <span className="text-sm">{action.time_minutes}min</span>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              difficultyColors[action.difficulty]
            }`}>
              {difficultyLabels[action.difficulty]}
            </span>
          </div>
        </div>

        {/* Action Text */}
        <div className="mb-4">
          <h3 className="text-lg font-medium text-gray-900 mb-2 leading-snug">
            {action.action}
          </h3>
          <p className="text-gray-700 leading-relaxed">
            {action.coach_delivery}
          </p>
        </div>

        {/* Context Badges */}
        {badges.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {badges.map((badge, index) => (
              <span
                key={index}
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${badge.className}`}
              >
                <SparklesIcon className="w-3 h-3 mr-1" />
                {badge.text}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleComplete}
            disabled={completed}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
              completed
                ? 'bg-green-100 text-green-700 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]'
            }`}
          >
            {completed ? (
              <>
                <CheckCircleIconSolid className="w-5 h-5 mr-2" />
                Completed!
              </>
            ) : (
              <>
                <CheckCircleIcon className="w-5 h-5 mr-2" />
                Mark Complete
              </>
            )}
          </button>

          {educationalContent && (
            <button
              onClick={handleToggleExpansion}
              className="flex items-center justify-center py-3 px-4 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-all duration-200 hover:border-gray-400"
            >
              <AcademicCapIcon className="w-5 h-5 mr-2" />
              Why?
              <ChevronDownIcon className={`w-4 h-4 ml-1 transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`} />
            </button>
          )}
        </div>

        {/* Educational Content Expansion */}
        {educationalContent && (
          <div className={`overflow-hidden transition-all duration-300 ${
            isExpanded ? 'max-h-96 mt-4' : 'max-h-0'
          }`}>
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-4 border border-indigo-200">
              
              {/* Level Indicator */}
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-indigo-900 flex items-center">
                  <FireIcon className="w-4 h-4 mr-1" />
                  Why This Works
                </h4>
                <span className="text-xs px-2 py-1 bg-indigo-200 text-indigo-700 rounded-full">
                  Level {educationalContent.level}
                </span>
              </div>
              
              {/* Explanation */}
              <p className="text-indigo-800 leading-relaxed mb-3">
                {educationalContent.explanation}
              </p>

              {/* Traditional Wisdom */}
              {action.traditional_context && userLevel >= 2 && (
                <div className="bg-white bg-opacity-50 rounded-md p-3 border border-indigo-200">
                  <h5 className="font-medium text-indigo-900 mb-1 text-sm">Traditional Perspective:</h5>
                  <p className="text-sm text-indigo-700">
                    {action.traditional_context}
                  </p>
                </div>
              )}

              {/* Learn More */}
              {educationalContent.canLearnMore && (
                <div className="mt-3 text-center">
                  <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                    Explore deeper concepts →
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}