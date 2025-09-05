'use client'

import DailyCheckin from '@/components/DailyCheckin'

export default function CheckinDemoPage() {
  // Mock yesterday's data for testing the "Same as yesterday" feature
  const mockYesterdayData = {
    sleep_quality: "Good, woke up refreshed",
    sleep_hours: "7-8 hours", 
    digestion: "Good, no issues",
    bowel_movement: "Good, once daily",
    energy_level: "Good, steady throughout day",
    mood: "Balanced, feeling good",
    skin_condition: "Good, no major issues"
  }

  // Mock constitution for personalized messaging
  const mockConstitution = {
    dominant: 'fire' as const,
    archetype_name: 'Burning Flame'
  }

  const handleCheckinComplete = (data: any) => {
    console.log('Checkin completed with data:', data)
    alert(`Check-in complete!\n\nSleep: ${data.sleep_quality}\nEnergy: ${data.energy_level}\nMood: ${data.mood}\n\n${data.notes ? `Notes: ${data.notes}` : 'No additional notes'}`)
  }

  return (
    <DailyCheckin 
      onComplete={handleCheckinComplete}
      yesterdayData={mockYesterdayData}
      constitution={mockConstitution}
    />
  )
}