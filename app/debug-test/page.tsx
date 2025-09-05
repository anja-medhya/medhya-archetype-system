'use client'

import { useState } from 'react'

export default function DebugTestPage() {
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const runQuickTest = async () => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      console.log('Starting test...')
      const response = await fetch('/api/test-recommendation-engine?test=fire')
      console.log('Response received:', response.status)
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }
      
      const data = await response.json()
      console.log('Data received:', data)
      setResult(data)
    } catch (err) {
      console.error('Test failed:', err)
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Debug Test Interface</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <button
            onClick={runQuickTest}
            disabled={loading}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Running Test...' : 'Run Flame Archetype Test'}
          </button>
          
          {loading && (
            <div className="mt-4 text-blue-600">
              <div className="animate-spin w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full inline-block mr-2"></div>
              Running test...
            </div>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <h3 className="text-red-800 font-semibold">Error:</h3>
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {result && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-green-800 font-semibold mb-3">Test Result:</h3>
            <div className="mb-4">
              <p><strong>Success:</strong> {result.success ? '✅ Yes' : '❌ No'}</p>
              <p><strong>Test Type:</strong> {result.testType}</p>
              <p><strong>Message:</strong> {result.message}</p>
              <p><strong>Timestamp:</strong> {result.timestamp}</p>
            </div>
            
            {result.result && (
              <details className="mt-4">
                <summary className="cursor-pointer text-green-700 hover:text-green-900">
                  View Full Result Data
                </summary>
                <pre className="mt-2 bg-gray-100 p-4 rounded text-sm overflow-auto max-h-96">
                  {JSON.stringify(result.result, null, 2)}
                </pre>
              </details>
            )}
          </div>
        )}

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-blue-800 font-semibold mb-2">Debug Instructions:</h3>
          <ol className="text-blue-700 space-y-1">
            <li>1. Open browser developer tools (F12)</li>
            <li>2. Go to Console tab</li>
            <li>3. Click the test button above</li>
            <li>4. Check console for any JavaScript errors</li>
            <li>5. Check Network tab to see if API call is made</li>
          </ol>
        </div>
      </div>
    </div>
  )
}