export default function HelloPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 shadow-xl text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">🎉 Server Working!</h1>
        <p className="text-gray-600 mb-4">If you can see this, the server is running correctly.</p>
        <div className="space-y-2">
          <a href="/plan-demo" className="block px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            → Daily Plan Demo
          </a>
          <a href="/auth-demo" className="block px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
            → Auth Demo
          </a>
          <a href="/checkin-demo" className="block px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600">
            → Check-in Demo
          </a>
          <a href="/onboarding-demo" className="block px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
            → Onboarding Demo
          </a>
        </div>
      </div>
    </div>
  )
}