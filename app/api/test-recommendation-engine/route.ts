import { NextRequest, NextResponse } from 'next/server'
import { RecommendationEngineTest, quickTest, testDailyPlanningService } from '../../../test/recommendation-engine-test'
import { PatternRecognitionTest, quickPatternTest } from '../../../test/pattern-recognition-test'

/**
 * API Route to test RecommendationEngine
 * 
 * Usage:
 * - GET /api/test-recommendation-engine - Run all tests
 * - GET /api/test-recommendation-engine?test=flame - Run specific test
 * - GET /api/test-recommendation-engine?test=integration - Test DailyPlanningService
 */

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const testType = searchParams.get('test')
  
  console.log(`\n🧪 Starting RecommendationEngine test via API...`)
  console.log(`Test type: ${testType || 'all'}`)
  
  try {
    let result
    
    switch (testType) {
      case 'flame':
        result = await RecommendationEngineTest.testFlameArchetypeWithDigestiveIssues()
        break
        
      case 'wind':
        result = await RecommendationEngineTest.testWindArchetypeWithAnxiety()
        break
        
      case 'ground':
        result = await RecommendationEngineTest.testGroundArchetypeWithLowEnergy()
        break
        
      case 'tri':
        result = await RecommendationEngineTest.testTriImbalanceConstitution()
        break
        
      case 'dedup':
        result = await RecommendationEngineTest.testActionDeduplication()
        break
        
      case 'integration':
        result = await testDailyPlanningService()
        break
        
      case 'patterns':
        result = await quickPatternTest()
        break
        
      case 'pattern-trends':
        result = await PatternRecognitionTest.testImprovingTrendDetection()
        break
        
      case 'pattern-correlation':
        result = await PatternRecognitionTest.testCorrelationDetection()
        break
        
      case 'pattern-effectiveness':
        result = await PatternRecognitionTest.testActionEffectivenessTracking()
        break
        
      default:
        result = await quickTest()
        break
    }
    
    return NextResponse.json({
      success: true,
      testType: testType || 'all',
      result,
      timestamp: new Date().toISOString(),
      message: 'RecommendationEngine tests completed successfully! Check server console for detailed output.'
    })
    
  } catch (error) {
    console.error('❌ API Test failed:', error)
    
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}

// Also support POST for more complex test scenarios
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { constitution, checkin, userContext, testName } = body
    
    console.log(`\n🧪 Running custom RecommendationEngine test: ${testName}`)
    
    // Import here to avoid issues
    const { RecommendationEngine } = await import('../../../lib/recommendationEngine')
    
    const plan = await RecommendationEngine.generateDailyPlan(
      constitution,
      checkin,
      userContext
    )
    
    return NextResponse.json({
      success: true,
      testName,
      plan,
      timestamp: new Date().toISOString(),
      message: 'Custom test completed successfully!'
    })
    
  } catch (error) {
    console.error('❌ Custom test failed:', error)
    
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}