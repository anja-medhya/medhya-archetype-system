'use client'

export default function ComponentsTest() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Components Test</h1>
      <p>If you can see this page, the components directory structure is working.</p>
      
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h2 className="text-lg font-semibold mb-2">Test Results:</h2>
        <ul className="space-y-2">
          <li>✅ Next.js routing is working</li>
          <li>✅ Tailwind CSS is loading</li>
          <li>✅ TypeScript compilation successful</li>
        </ul>
      </div>
    </div>
  )
}