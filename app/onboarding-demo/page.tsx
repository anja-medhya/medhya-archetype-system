'use client'

import OnboardingFlow from '@/components/OnboardingFlow'

export default function OnboardingDemoPage() {
  const handleOnboardingComplete = (data: any) => {
    console.log('Onboarding completed with data:', data)
    alert(`Welcome! Your constitution: ${data.constitution.archetype_name}\nWork: ${data.context.workSchedule}\nLiving: ${data.context.livingSituation}`)
  }

  return (
    <OnboardingFlow onComplete={handleOnboardingComplete} />
  )
}