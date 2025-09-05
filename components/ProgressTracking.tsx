'use client'

import { useState, useEffect } from 'react'
import { WeeklyInsight } from '@/types'
import { 
  ChartBarIcon, 
  FireIcon, 
  TrophyIcon, 
  CalendarDaysIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  SparklesIcon,
  HeartIcon
} from '@heroicons/react/24/outline'

interface ProgressTrackingProps {
  wellnessScores: number[] // Last 7 days, 0-10 scale
  weeklyInsight?: WeeklyInsight
  completionStreak: number
  totalActionsCompleted: number
  currentLevel: number
  progressToNextLevel: number // 0-1
  achievements: string[]
  constitution: 'wind' | 'flame' | 'ground'
}

const constitutionConfig = {
  wind: {
    color: 'from-cyan-400 to-blue-500',
    bgColor: 'bg-cyan-50',
    textColor: 'text-cyan-700',
    icon: '🌬️'
  },
  flame: {
    color: 'from-orange-400 to-red-500',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-700',
    icon: '🔥'
  },
  ground: {
    color: 'from-yellow-400 to-amber-500',
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-700',
    icon: '🌍'
  }
}

export default function ProgressTracking({
  wellnessScores,
  weeklyInsight,
  completionStreak,
  totalActionsCompleted,
  currentLevel,
  progressToNextLevel,
  achievements,
  constitution
}: ProgressTrackingProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0)
  const [animatedScores, setAnimatedScores] = useState<number[]>([])

  const config = constitutionConfig[constitution]

  useEffect(() => {
    // Animate progress ring
    const timer = setTimeout(() => {
      setAnimatedProgress(progressToNextLevel)
    }, 300)

    // Animate wellness scores
    const scoreTimer = setTimeout(() => {
      setAnimatedScores(wellnessScores)
    }, 600)

    return () => {
      clearTimeout(timer)
      clearTimeout(scoreTimer)
    }
  }, [progressToNextLevel, wellnessScores])

  const averageScore = wellnessScores.length > 0 
    ? wellnessScores.reduce((a, b) => a + b, 0) / wellnessScores.length 
    : 0

  const scoreChange = wellnessScores.length >= 2 
    ? wellnessScores[wellnessScores.length - 1] - wellnessScores[0]
    : 0

  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (animatedProgress * circumference)

  return (
    <div className="space-y-6">
      
      {/* Main Progress Ring */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Your Progress</h2>
            <p className="text-gray-600">Level {currentLevel} • {config.icon} {constitution.charAt(0).toUpperCase() + constitution.slice(1)} Constitution</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">{Math.round(averageScore * 10)}/100</div>
            <div className="text-sm text-gray-500">Wellness Score</div>
          </div>
        </div>

        <div className="flex items-center justify-center mb-6">
          <div className="relative w-32 h-32">
            <svg
              className="w-32 h-32 transform -rotate-90"
              viewBox="0 0 100 100"
            >
              {/* Background ring */}
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-gray-200"
              />
              {/* Progress ring */}
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke={`url(#gradient-${constitution})`}
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id={`gradient-${constitution}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={constitution === 'wind' ? '#06B6D4' : constitution === 'flame' ? '#FB923C' : '#FBB042'} />
                  <stop offset="100%" stopColor={constitution === 'wind' ? '#3B82F6' : constitution === 'flame' ? '#EF4444' : '#F59E0B'} />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900">
                  {Math.round(animatedProgress * 100)}%
                </div>
                <div className="text-xs text-gray-500">to Level {currentLevel + 1}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">{completionStreak}</div>
            <div className="text-xs text-gray-600">Day Streak</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">{totalActionsCompleted}</div>
            <div className="text-xs text-gray-600">Actions Done</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">{achievements.length}</div>
            <div className="text-xs text-gray-600">Achievements</div>
          </div>
        </div>
      </div>

      {/* Wellness Trend Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <ChartBarIcon className="w-5 h-5 mr-2" />
            7-Day Wellness Trend
          </h3>
          <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${
            scoreChange > 0 
              ? 'bg-green-100 text-green-700' 
              : scoreChange < 0 
              ? 'bg-red-100 text-red-700' 
              : 'bg-gray-100 text-gray-700'
          }`}>
            {scoreChange > 0 ? (
              <ArrowTrendingUpIcon className="w-4 h-4 mr-1" />
            ) : scoreChange < 0 ? (
              <ArrowTrendingDownIcon className="w-4 h-4 mr-1" />
            ) : null}
            {scoreChange > 0 ? '+' : ''}{scoreChange.toFixed(1)}
          </div>
        </div>

        {/* Simple Bar Chart */}
        <div className="flex items-end justify-between h-24 mb-4">
          {wellnessScores.map((score, index) => {
            const height = (animatedScores[index] || 0) * 8; // Max height 80px for score 10
            return (
              <div key={index} className="flex flex-col items-center gap-2">
                <div 
                  className={`w-6 bg-gradient-to-t ${config.color} rounded-t-sm transition-all duration-1000 delay-${index * 100}`}
                  style={{ height: `${height}px` }}
                ></div>
                <div className="text-xs text-gray-500">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center text-sm text-gray-600">
          Average: <span className="font-medium">{averageScore.toFixed(1)}/10</span>
        </div>
      </div>

      {/* Weekly Insight */}
      {weeklyInsight && (
        <div className={`rounded-2xl p-6 shadow-lg border border-gray-200 ${config.bgColor}`}>
          <h3 className={`text-lg font-semibold mb-3 flex items-center ${config.textColor}`}>
            <SparklesIcon className="w-5 h-5 mr-2" />
            Weekly Insight
          </h3>
          
          <p className={`mb-4 ${config.textColor}`}>
            {weeklyInsight.top_insight}
          </p>

          {weeklyInsight.patterns.length > 0 && (
            <div className="space-y-2">
              <h4 className={`font-medium text-sm ${config.textColor}`}>Key Patterns:</h4>
              {weeklyInsight.patterns.slice(0, 2).map((pattern, index) => (
                <div key={index} className="bg-white bg-opacity-50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-800 capitalize">{pattern.category}</span>
                    <span className="text-xs text-gray-600">{Math.round(pattern.confidence * 100)}%</span>
                  </div>
                  <p className="text-sm text-gray-700">{pattern.insight}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-6 shadow-lg border border-yellow-200">
          <h3 className="text-lg font-semibold text-amber-900 mb-4 flex items-center">
            <TrophyIcon className="w-5 h-5 mr-2" />
            Recent Achievements
          </h3>
          
          <div className="grid grid-cols-1 gap-3">
            {achievements.slice(0, 3).map((achievement, index) => (
              <div 
                key={index}
                className="bg-white bg-opacity-70 rounded-lg p-3 flex items-center animate-pulse"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-3">
                  <HeartIcon className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium text-amber-900">{achievement}</span>
              </div>
            ))}
          </div>
          
          {achievements.length > 3 && (
            <div className="mt-3 text-center">
              <button className="text-sm text-amber-700 hover:text-amber-800 font-medium">
                View all {achievements.length} achievements →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Constitution Balance Visualization */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <FireIcon className="w-5 h-5 mr-2" />
          Constitution Balance
        </h3>
        
        <div className="space-y-4">
          {['wind', 'flame', 'ground'].map((type) => {
            const isActive = type === constitution;
            const percentage = isActive ? 70 : 15; // Simplified for demo
            
            return (
              <div key={type} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700 capitalize flex items-center">
                    {constitutionConfig[type as keyof typeof constitutionConfig].icon} {type}
                  </span>
                  <span className="text-sm text-gray-600">{percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${
                      constitutionConfig[type as keyof typeof constitutionConfig].color
                    } transition-all duration-1000`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-700">
            Your {constitution} constitution is currently balanced. Continue with {constitution}-pacifying practices for optimal wellness.
          </p>
        </div>
      </div>
    </div>
  )
}