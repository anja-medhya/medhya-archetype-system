'use client'

import AuthScreen from '@/components/AuthScreen'

export default function AuthDemoPage() {
  const handleAuthSuccess = (user: any) => {
    console.log('Auth successful:', user)
    alert(`Welcome ${user.firstName || 'User'}! Authentication successful.`)
  }

  return (
    <AuthScreen onAuthSuccess={handleAuthSuccess} />
  )
}