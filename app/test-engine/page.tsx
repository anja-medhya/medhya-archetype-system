'use client'

import { useState } from 'react'

interface TestResult {
  success: boolean
  testType: string
  result?: any
  error?: string
  timestamp: string
  message: string
}

export default function TestEnginePage() {
  const [isRunning, setIsRunning] = useState(false)
  const [results, setResults] = useState<TestResult[]>([])
  const [selectedTest, setSelectedTest] = useState('all')

  const runTest = async (testType: string) => {
    console.log('Starting test:', testType)
    setIsRunning(true)
    
    try {
      console.log('Making API request...')
      const response = await fetch(`/api/test-recommendation-engine?test=${testType}`)
      console.log('Response status:', response.status)
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }
      
      const result: TestResult = await response.json()
      console.log('Test result received:', result.success ? 'Success' : 'Failed')
      
      setResults(prev => [...prev, result])
      
    } catch (error) {
      console.error('Test error:', error)
      setResults(prev => [...prev, {
        success: false,
        testType,
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
        message: 'Test request failed'
      }])
    } finally {
      setIsRunning(false)
    }
  }

  const clearResults = () => {
    setResults([])
  }

  const testOptions = [
    { value: 'all', label: '🧪 Run All Tests', description: 'Complete test suite with all scenarios' },
    { value: 'flame', label: '🔥 Flame Archetype Test', description: 'Flame constitution with digestive issues' },
    { value: 'wind', label: '🌬️ Wind Archetype Test', description: 'Wind constitution with anxiety & sleep issues' },
    { value: 'ground', label: '🌍 Ground Archetype Test', description: 'Ground constitution with low energy' },
    { value: 'tri', label: '⚡ Tri-Imbalance Test', description: 'Mixed constitution in high stress' },
    { value: 'dedup', label: '🔄 Deduplication Test', description: 'Action history and deduplication' },
    { value: 'integration', label: '🔗 Integration Test', description: 'DailyPlanningService integration' },
    { value: 'patterns', label: '🧠 Pattern Recognition Suite', description: 'Complete pattern analysis test suite' },
    { value: 'pattern-trends', label: '📈 Trend Detection Test', description: 'Improving/declining pattern detection' },
    { value: 'pattern-correlation', label: '🔗 Correlation Analysis', description: 'Sleep-energy correlation detection' },
    { value: 'pattern-effectiveness', label: '⚡ Action Effectiveness', description: 'Track which actions work best' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            RecommendationEngine Test Suite
          </h1>
          <p className="text-lg text-gray-600">
            Test the intelligent wellness recommendation system with different scenarios
          </p>
        </header>

        {/* Test Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Test Controls</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {testOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  console.log('Button clicked:', option.value)
                  runTest(option.value)
                }}
                disabled={isRunning}
                className="p-4 border-2 border-indigo-200 rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="font-medium text-indigo-900">{option.label}</div>
                <div className="text-sm text-gray-600 mt-1">{option.description}</div>
                {isRunning && (
                  <div className="text-xs text-indigo-600 mt-2">
                    <div className="animate-spin w-4 h-4 border border-indigo-600 border-t-transparent rounded-full inline-block mr-2"></div>
                    Running...
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="flex gap-4 items-center">
            <button
              onClick={clearResults}
              disabled={isRunning}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 disabled:opacity-50"
            >
              Clear Results
            </button>
            
            {isRunning && (
              <div className="flex items-center text-indigo-600">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600 mr-2"></div>
                Running test...
              </div>
            )}
            
            <div className="text-sm text-gray-500">
              Results: {results.length} | Success: {results.filter(r => r.success).length}
            </div>
          </div>
        </div>

        {/* Test Results */}
        <div className="space-y-4">
          {results.map((result, index) => (
            <div
              key={index}
              className={`rounded-lg shadow-md p-6 ${
                result.success 
                  ? 'bg-green-50 border-l-4 border-green-400' 
                  : 'bg-red-50 border-l-4 border-red-400'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold flex items-center">
                  {result.success ? '✅' : '❌'}
                  <span className="ml-2">
                    Test: {testOptions.find(t => t.value === result.testType)?.label || result.testType}
                  </span>
                </h3>
                <div className="text-sm text-gray-500">
                  {new Date(result.timestamp).toLocaleTimeString()}
                </div>
              </div>
              
              <p className="text-gray-700 mb-3">{result.message}</p>
              
              {result.error && (
                <div className="bg-red-100 border border-red-300 rounded p-3 mb-3">
                  <strong>Error:</strong> {result.error}
                </div>
              )}
              
              {result.success && result.result && (
                <details className="mt-3">
                  <summary className="cursor-pointer text-indigo-600 hover:text-indigo-800">
                    View Detailed Results
                  </summary>
                  <pre className="mt-3 bg-gray-100 p-4 rounded text-sm overflow-auto max-h-96">
                    {JSON.stringify(result.result, null, 2)}
                  </pre>
                </details>
              )}
            </div>
          ))}
          
          {results.length === 0 && (
            <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
              <p className="text-lg mb-2">No test results yet</p>
              <p>Click on any test button above to start testing the RecommendationEngine</p>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">Testing Instructions</h3>
          <ul className="space-y-2 text-blue-800">
            <li>• <strong>All Tests</strong>: Runs the complete test suite with all scenarios</li>
            <li>• <strong>Individual Tests</strong>: Test specific archetype scenarios</li>
            <li>• <strong>Check Console</strong>: Detailed test output appears in the browser console and server logs</li>
            <li>• <strong>JSON Results</strong>: Click "View Detailed Results" to see the generated wellness plans</li>
          </ul>
        </div>

        {/* What Gets Tested */}
        <div className="mt-8 bg-amber-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-amber-900 mb-3">What Gets Tested</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-amber-800">
            <div>
              <h4 className="font-medium mb-2">Core Intelligence</h4>
              <ul className="space-y-1 text-sm">
                <li>• Symptom severity analysis</li>
                <li>• Primary/secondary/root cause action selection</li>
                <li>• Confidence scoring</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Archetype Awareness</h4>
              <ul className="space-y-1 text-sm">
                <li>• Flame: Cooling & anti-inflammatory actions</li>
                <li>• Wind: Grounding & calming actions</li>
                <li>• Ground: Energizing & stimulating actions</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Context Adaptations</h4>
              <ul className="space-y-1 text-sm">
                <li>• Time & space constraints</li>
                <li>• Work schedule adaptations</li>
                <li>• Stress level prioritization</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Smart Features</h4>
              <ul className="space-y-1 text-sm">
                <li>• Action deduplication</li>
                <li>• Progressive difficulty</li>
                <li>• Fallback handling</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Pattern Recognition</h4>
              <ul className="space-y-1 text-sm">
                <li>• Weekly trend analysis</li>
                <li>• Correlation detection</li>
                <li>• Action effectiveness tracking</li>
                <li>• Constitution evolution</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Weekly Insights</h4>
              <ul className="space-y-1 text-sm">
                <li>• Improving/declining patterns</li>
                <li>• Sleep-energy correlations</li>
                <li>• Personalized recommendations</li>
                <li>• Encouraging progress language</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}