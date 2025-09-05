import { MicroAction } from '@/types'

// Comprehensive Action Library - 95 Micro-Actions with Coach-Style Delivery
export const ACTION_LIBRARY: MicroAction[] = [
  // ========================================
  // NUTRITION ACTIONS (20)
  // ========================================
  {
    id: 'nutrition_001',
    category: 'nutrition',
    action: 'Ginger with lemon and salt before meals',
    coach_delivery: 'Before your main meals, pause for a tiny ritual. Chew a small slice of fresh ginger with a few drops of lemon and a pinch of salt. Think of it as turning on the ignition for your digestion. This simple practice awakens your digestive fire beautifully.',
    why_practical: 'Ginger stimulates digestive enzymes and speeds stomach emptying, improving overall digestion.',
    why_traditional: 'Awakens Agni (digestive fire) and prepares the stomach for proper food breakdown.',
    time_minutes: 1,
    difficulty: 1,
    archetype_focus: 'universal',
    best_for: ['bloating', 'weak_appetite', 'gas'],
    context_adaptations: {
      travel: 'Keep dried ginger candy with lemon when traveling',
      office: 'Use ginger tea or small ginger pieces at desk',
      limited_space: 'Pre-cut ginger slices in small container'
    },
    technique_signature: 'ginger_digestive_prep'
  },
  {
    id: 'nutrition_002',
    category: 'nutrition',
    action: 'Lightly cooked vegetables instead of raw salads at dinner',
    coach_delivery: 'Swap raw salads for lightly steamed or sautéed vegetables at dinner. At night, your digestion slows down, so raw food sits heavier and can create gas. This small change can prevent bloating before bed.',
    why_practical: 'Cooked vegetables improve nutrient absorption and are easier to digest in the evening.',
    why_traditional: 'Reduces Vata imbalance (air/gas) by providing warm, easy-to-digest foods at night.',
    time_minutes: 5,
    difficulty: 2,
    archetype_focus: 'air',
    best_for: ['bloating', 'gas', 'poor_sleep_after_eating'],
    context_adaptations: {
      travel: 'Ask for grilled or steamed veggies instead of raw salad when eating out',
      office: 'Microwave raw vegetables briefly before eating',
      limited_space: 'Use steamer bags or quick sauté methods'
    },
    technique_signature: 'cooked_vs_raw_evening'
  },
  {
    id: 'nutrition_003',
    category: 'nutrition',
    action: 'Add digestive spices to heavy meals while cooking',
    coach_delivery: 'When you cook heavier foods — like beans, rice, or rich meals — add digestive spices such as ginger, cumin, coriander, or fennel. They help food break down more smoothly. If you\'re prone to gas or heaviness, this is your kitchen\'s secret weapon.',
    why_practical: 'These spices stimulate bile flow and reduce indigestion symptoms.',
    why_traditional: 'Prevents Ama (toxic residue) formation and supports proper digestion.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'universal',
    best_for: ['gas', 'heaviness_after_eating'],
    context_adaptations: {
      travel: 'Carry a small spice mix in a travel jar',
      office: 'Add spices to lunch containers or use spice packets',
      limited_space: 'Keep pre-mixed digestive spice blend ready'
    },
    technique_signature: 'digestive_spices'
  },
  {
    id: 'nutrition_004',
    category: 'nutrition',
    action: 'Sit in digestive postures after meals',
    coach_delivery: 'After meals, sit in child\'s pose, squat pose, or thunderbolt pose for 3–5 minutes. It may feel simple, but these positions support digestion by naturally compressing and stimulating the gut. If you often feel bloated, this is a calming alternative to lying on the couch.',
    why_practical: 'These positions compress and stimulate the gut, improving digestion and reducing bloating.',
    why_traditional: 'Settles Vata and prevents gas by supporting natural digestive flow.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['gas', 'bloating'],
    context_adaptations: {
      travel: 'Sit upright in chair and breathe slowly if no floor space',
      office: 'Use desk chair for upright sitting with slow breathing',
      limited_space: 'Modified sitting positions work in small areas'
    },
    technique_signature: 'post_meal_postures'
  },
  {
    id: 'nutrition_005',
    category: 'nutrition',
    action: 'Coconut water or aloe vera juice mid-morning',
    coach_delivery: 'Take a cooling break mid-morning with fresh coconut water or aloe vera juice. These natural coolants reduce internal heat and soothe acidity. If you burn easily with acidity, this habit cools the fire gently.',
    why_practical: 'Coconut water balances electrolytes and aloe vera supports stomach lining health.',
    why_traditional: 'Calms Pitta (fire imbalance) and reduces internal heat naturally.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['acidity', 'heartburn'],
    context_adaptations: {
      travel: 'Use pure bottled coconut water (no added sugar) when fresh isn\'t available',
      office: 'Keep small bottles in office refrigerator',
      limited_space: 'Store at room temperature if refrigeration not available'
    },
    technique_signature: 'cooling_drinks'
  },
  {
    id: 'nutrition_006',
    category: 'nutrition',
    action: 'Replace coffee with cooling herbal tea',
    coach_delivery: 'Instead of your second coffee or black tea, sip on mint or chamomile tea. It calms the nervous system and cools the stomach. If you often feel wired or acidic, this is a refreshing reset.',
    why_practical: 'Mint reduces reflux symptoms and chamomile lowers stress hormones.',
    why_traditional: 'Cooling herbs balance excess heat and calm the nervous system.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['acidity', 'stress'],
    context_adaptations: {
      travel: 'Carry herbal tea bags for any location',
      office: 'Use office hot water dispenser or electric kettle',
      limited_space: 'Cold herbal tea works if hot water unavailable'
    },
    technique_signature: 'herbal_tea_swap'
  },
  {
    id: 'nutrition_007',
    category: 'nutrition',
    action: 'Consistent daily meal timing',
    coach_delivery: 'Eat meals at roughly the same time each day. Your digestive system works best on rhythm, not randomness. If you\'re skipping meals or eating late, your digestion will thank you for this reset.',
    why_practical: 'Consistent meal timing improves blood sugar balance and reduces acid build-up.',
    why_traditional: 'Aligns with Agni\'s natural rhythm, strongest at midday.',
    time_minutes: 0,
    difficulty: 2,
    archetype_focus: 'fire',
    best_for: ['acidity', 'irregular_appetite'],
    context_adaptations: {
      travel: 'Adapt to new time zones gradually while maintaining meal spacing',
      office: 'Set meal reminders to maintain consistency during busy periods',
      limited_space: 'Focus on timing rather than location flexibility'
    },
    technique_signature: 'meal_timing_consistency'
  },
  {
    id: 'nutrition_008',
    category: 'nutrition',
    action: 'Daily cooling foods inclusion',
    coach_delivery: 'Add natural coolers like cucumber, coriander, mint, or leafy greens to your meals daily. They calm internal heat and keep digestion balanced. If you get acid reflux or heat rashes, this food choice balances you.',
    why_practical: 'These foods provide anti-inflammatory and hydrating benefits.',
    why_traditional: 'Pacifies Pitta (fire) and maintains internal temperature balance.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['acidity', 'inflammation'],
    context_adaptations: {
      travel: 'Add cucumber slices or mint leaves to water bottle',
      office: 'Keep pre-cut cooling vegetables in office fridge',
      limited_space: 'Use dried mint or coriander in cooking'
    },
    technique_signature: 'daily_cooling_foods'
  },
  {
    id: 'nutrition_009',
    category: 'nutrition',
    action: 'Soaked raisins or figs morning routine',
    coach_delivery: 'Start your day with 6–8 raisins or figs soaked overnight in warm water. They\'re natural, gentle laxatives that improve bowel regularity. If constipation slows you down, this habit resets your mornings.',
    why_practical: 'Soluble fiber in raisins supports gut motility and regular bowel movements.',
    why_traditional: 'Moves Vata (air) downward smoothly and prevents constipation.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['sluggish_bowels', 'constipation'],
    context_adaptations: {
      travel: 'Carry soaked raisins in small container when traveling',
      office: 'Prepare at home, bring to office in small jar',
      limited_space: 'Use any small container, minimal prep space needed'
    },
    technique_signature: 'soaked_dried_fruits'
  },
  {
    id: 'nutrition_010',
    category: 'nutrition',
    action: 'Bedtime fiber drink with chia or psyllium',
    coach_delivery: 'At bedtime, mix 1 tsp chia seeds or psyllium husk into a glass of warm water and drink it. This helps your bowels clear easily in the morning. If you struggle with constipation, this is a natural fix.',
    why_practical: 'Fiber absorbs water and adds bulk, supporting morning bowel movements.',
    why_traditional: 'Evening fiber drinks balance sluggish elimination naturally.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['constipation', 'sluggish_bowels'],
    context_adaptations: {
      travel: 'Keep single-serve psyllium packs or chia sachets for travel',
      office: 'Prepare before leaving office for home',
      limited_space: 'Minimal space needed, just need warm water access'
    },
    technique_signature: 'bedtime_fiber'
  },
  {
    id: 'nutrition_011',
    category: 'nutrition',
    action: 'Morning papaya or stewed apple',
    coach_delivery: 'Eat papaya or stewed apple in the morning. Both are gentle, fiber-rich fruits that support smooth digestion. If constipation or heaviness lingers, this morning snack helps.',
    why_practical: 'Papaya contains papain enzyme for protein digestion; stewed apples support gut bacteria.',
    why_traditional: 'Regulates Vata and eases elimination with gentle, warming fruits.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['constipation', 'sluggish_digestion'],
    context_adaptations: {
      travel: 'Carry dried apple slices when fresh fruit isn\'t available',
      office: 'Pre-cut fruit at home, store in office fridge',
      limited_space: 'Use microwave to quickly stew apple pieces'
    },
    technique_signature: 'morning_digestive_fruits'
  },
  {
    id: 'nutrition_012',
    category: 'nutrition',
    action: 'Light dinner avoiding fried foods',
    coach_delivery: 'Make your dinner the lightest meal of the day. Skip fried, greasy foods at night — they slow digestion and disrupt sleep. If you wake up heavy or bloated, this is your first place to change.',
    why_practical: 'Heavy evening meals impair blood sugar control and sleep quality.',
    why_traditional: 'Aligns with declining Agni (digestive fire) in evening hours.',
    time_minutes: 0,
    difficulty: 2,
    archetype_focus: 'earth',
    best_for: ['sluggish_digestion', 'heaviness'],
    context_adaptations: {
      travel: 'Choose soups, rice bowls, or steamed dishes instead of fried foods',
      office: 'Plan lighter evening meals regardless of work schedule',
      limited_space: 'Focus on food choices rather than elaborate cooking'
    },
    technique_signature: 'light_dinner'
  },
  {
    id: 'nutrition_013',
    category: 'nutrition',
    action: 'Train digestive fire with meal timing',
    coach_delivery: 'Train your digestive fire by eating at the same times daily. When your body expects food, it digests it more efficiently. If you have irregular hunger or energy crashes, this anchors your system.',
    why_practical: 'Regular meals improve metabolism and gut microbiome stability.',
    why_traditional: 'Creates rhythm for Agni, improving digestive efficiency.',
    time_minutes: 0,
    difficulty: 2,
    archetype_focus: 'air',
    best_for: ['appetite_swings', 'low_energy'],
    context_adaptations: {
      travel: 'Adjust gradually to new time zones while maintaining spacing',
      office: 'Use calendar reminders for meal consistency during busy periods',
      limited_space: 'Focus on timing consistency rather than meal complexity'
    },
    technique_signature: 'digestive_rhythm_training'
  },
  {
    id: 'nutrition_014',
    category: 'nutrition',
    action: 'Healthy snack preparation strategy',
    coach_delivery: 'Stock roasted chickpeas, nuts, or seeds in small containers. When hunger strikes, you\'ll reach for something nourishing, not processed junk. If cravings hit hard, preparation beats willpower.',
    why_practical: 'Protein-rich snacks stabilize blood sugar and prevent energy crashes.',
    why_traditional: 'Light, dry snacks manage Kapha heaviness and support sustained energy.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['cravings', 'appetite_swings'],
    context_adaptations: {
      travel: 'Carry snack pack in bag for easy access',
      office: 'Store healthy snacks in office refrigerator or desk drawer',
      limited_space: 'Use small containers that fit anywhere'
    },
    technique_signature: 'healthy_snack_prep'
  },
  {
    id: 'nutrition_015',
    category: 'nutrition',
    action: 'Strategic meal spacing for digestive rest',
    coach_delivery: 'Give your digestion a rest: wait 3–4 hours between meals. Grazing constantly keeps your stomach overloaded and weakens digestion. If you\'re often bloated or sluggish, spacing meals is the reset you need.',
    why_practical: 'Fasting windows improve insulin sensitivity and digestive efficiency.',
    why_traditional: 'Allows Agni to reset and prevents digestive overload.',
    time_minutes: 0,
    difficulty: 2,
    archetype_focus: 'earth',
    best_for: ['bloating', 'irregular_hunger'],
    context_adaptations: {
      travel: 'Maintain 3-4 hour spacing regardless of time zone changes',
      office: 'Plan meals around work schedule to maintain gaps',
      limited_space: 'Focus on timing rather than meal preparation complexity'
    },
    technique_signature: 'meal_spacing'
  },
  {
    id: 'nutrition_016',
    category: 'nutrition',
    action: 'Food combination awareness',
    coach_delivery: 'Avoid mixing foods that clash in digestion, like milk with citrus, or heavy proteins with starchy sides. These create fermentation and gas. If you\'re frequently gassy, adjusting food pairings can make meals smoother.',
    why_practical: 'Certain combinations slow digestion and cause fermentation, leading to bloating.',
    why_traditional: 'Prevents Viruddha Ahara (incompatible foods) that create digestive confusion.',
    time_minutes: 0,
    difficulty: 2,
    archetype_focus: 'air',
    best_for: ['gas', 'bloating'],
    context_adaptations: {
      travel: 'Choose simple meals with fewer mixed ingredients when eating out',
      office: 'Keep food combination principles in mind for lunch prep',
      limited_space: 'Focus on simpler, single-ingredient focused meals'
    },
    technique_signature: 'food_combinations'
  },
  {
    id: 'nutrition_017',
    category: 'nutrition',
    action: 'Pre-meal digestive preparation',
    coach_delivery: 'Sip a small cup of hot water or herbal tea about 20 minutes before eating. It softens and prepares the stomach for food. If you tend to overeat or feel heavy after meals, this simple step is a game changer.',
    why_practical: 'Warm water aids satiety signals and reduces tendency to overeat.',
    why_traditional: 'Primes Agni (digestive fire) for optimal food processing.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['overeating', 'heaviness'],
    context_adaptations: {
      travel: 'Ask for hot water instead of soda when dining out',
      office: 'Use office hot water dispenser or keep thermos ready',
      limited_space: 'Even room temperature water helps if hot water unavailable'
    },
    technique_signature: 'pre_meal_preparation'
  },
  {
    id: 'nutrition_018',
    category: 'nutrition',
    action: 'Mindful portion control practice',
    coach_delivery: 'Serve food on a smaller plate and stop when you feel about 80% full. Leave space for digestion, not discomfort. If you finish every meal uncomfortably stuffed, this shifts the habit gently.',
    why_practical: 'Portion control supports healthy weight and optimal digestion.',
    why_traditional: 'Mitahara (mindful eating) prevents digestive overload.',
    time_minutes: 0,
    difficulty: 2,
    archetype_focus: 'earth',
    best_for: ['overeating', 'sluggish_digestion'],
    context_adaptations: {
      travel: 'Use smaller bowl or plate even when eating out',
      office: 'Bring lunch in smaller containers to control portions',
      limited_space: 'Focus on eating pace and satiety cues'
    },
    technique_signature: 'portion_control'
  },
  {
    id: 'nutrition_019',
    category: 'nutrition',
    action: 'Post-meal gentle movement',
    coach_delivery: 'Instead of lying down after meals, walk slowly for 5–10 minutes. This encourages digestion and prevents heaviness. If sleepiness or bloating hits you post-dinner, this habit makes evenings lighter.',
    why_practical: 'Post-meal walks regulate blood sugar and aid gut motility.',
    why_traditional: 'Gentle movement after meals settles food and prevents heaviness.',
    time_minutes: 10,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['heaviness', 'bloating'],
    context_adaptations: {
      travel: 'Walk in hotel hallways or around terminal if outdoors unavailable',
      office: 'Pace around office floors or use stairwells',
      limited_space: 'Walk in place or do gentle standing movements'
    },
    technique_signature: 'post_meal_walk'
  },
  {
    id: 'nutrition_020',
    category: 'nutrition',
    action: 'Daily elimination check-in',
    coach_delivery: 'Check in with your bowels daily. If you skip a day, review your hydration, fiber, and meal balance. Regular elimination is non-negotiable for good digestion. If you\'re irregular, this is your system\'s signal for adjustments.',
    why_practical: 'Regular elimination impacts energy, mood, and immune function.',
    why_traditional: 'Daily cleansing prevents Ama (toxic residue) accumulation.',
    time_minutes: 2,
    difficulty: 2,
    archetype_focus: 'earth',
    best_for: ['constipation', 'sluggish_digestion'],
    context_adaptations: {
      travel: 'Use morning warm water and light movement rituals while traveling',
      office: 'Maintain hydration and fiber intake during work days',
      limited_space: 'Focus on hydration and simple dietary adjustments'
    },
    technique_signature: 'elimination_tracking'
  },

  // ========================================
  // STRESS MANAGEMENT ACTIONS (20)
  // ========================================
  {
    id: 'stress_001',
    category: 'stress',
    action: 'Alternate nostril breathing technique',
    coach_delivery: 'Sit comfortably. Use your right thumb to close your right nostril, inhale through the left. Close the left with your ring finger, exhale through the right. Inhale right, exhale left. Repeat 5 times. This balances your nervous system and reduces racing thoughts.',
    why_practical: 'Balances sympathetic and parasympathetic nervous systems, reduces cortisol levels.',
    why_traditional: 'Pranayama practice harmonizes Vata and Pitta energies.',
    time_minutes: 5,
    difficulty: 2,
    archetype_focus: 'air',
    best_for: ['anxiety', 'overthinking'],
    context_adaptations: {
      travel: 'Can be done sitting anywhere, airplane seats work well',
      office: 'Use private office or conference room, keep eyes closed',
      limited_space: 'Works in any seated position'
    },
    technique_signature: 'alternate_nostril_breathing'
  },
  {
    id: 'stress_002',
    category: 'stress',
    action: 'Diaphragmatic belly breathing',
    coach_delivery: 'Place hands on your belly. Inhale deeply so your abdomen rises, exhale fully, letting it fall. Focus on slow, steady breath. This calms overactive thoughts and stimulates digestion.',
    why_practical: 'Activates parasympathetic nervous system, reduces heart rate and stress hormones.',
    why_traditional: 'Supports downward flow of Vata, calming the mind.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['stress', 'digestive_tension'],
    context_adaptations: {
      travel: 'Can be done lying down or seated anywhere',
      office: 'Perfect for desk-side stress relief',
      limited_space: 'Requires no additional space, just breath awareness'
    },
    technique_signature: 'diaphragmatic_breathing'
  },
  {
    id: 'stress_003',
    category: 'stress',
    action: 'Humming breath for vagus nerve stimulation',
    coach_delivery: 'Close your eyes, inhale deeply, exhale with a gentle humming sound. Feel vibration around your head and throat. This stimulates the vagus nerve, instantly calming the nervous system.',
    why_practical: 'Vagus nerve stimulation reduces anxiety and improves heart rate variability.',
    why_traditional: 'Humming settles Pitta and clears mind clutter.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['nervous_tension', 'irritability'],
    context_adaptations: {
      travel: 'Can be done quietly in hotel room or even airplane bathroom',
      office: 'Low-volume humming can be done discreetly at desk',
      limited_space: 'Works anywhere, volume can be adjusted for environment'
    },
    technique_signature: 'humming_breath'
  },
  {
    id: 'stress_004',
    category: 'stress',
    action: 'Therapeutic ear massage',
    coach_delivery: 'Gently rub behind and around your ears with circular motions. Focus on warmth and pressure. This stimulates the vagus nerve, helping your body relax.',
    why_practical: 'Vagus nerve stimulation reduces stress and lowers cortisol levels.',
    why_traditional: 'Massage points near ears promote calm Vata and nervous system balance.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['anxiety', 'stress'],
    context_adaptations: {
      travel: 'Can be done anywhere, very discreet',
      office: 'Perfect for desk work during breaks',
      limited_space: 'Requires no additional space'
    },
    technique_signature: 'ear_massage'
  },
  {
    id: 'stress_005',
    category: 'stress',
    action: 'Grounding heel drops',
    coach_delivery: 'Stand tall, lift heels, and drop them gently while keeping knees soft. Repeat 10–15 times. This signals relaxation to the nervous system and grounds your body.',
    why_practical: 'Rhythmic movement stimulates vagus nerve and signals relaxation to nervous system.',
    why_traditional: 'Activates downward Vata, reducing excess nervous energy.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['nervous_tension', 'restlessness'],
    context_adaptations: {
      travel: 'Can be done in hotel room or airport gate area',
      office: 'Use private space or hold wall for support',
      limited_space: 'Hold chair or wall for support'
    },
    technique_signature: 'heel_drops'
  },
  {
    id: 'stress_006',
    category: 'stress',
    action: 'Stress-releasing arm swings',
    coach_delivery: 'Swing arms gently around your torso, like shaking off stress. Keep a relaxed pace and breathe naturally. This releases trapped tension in shoulders and chest.',
    why_practical: 'Releases muscle tension, improves circulation, and reduces stress hormone buildup.',
    why_traditional: 'Frees Vata from tension points and energizes prana flow.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['upper_body_tension', 'stress'],
    context_adaptations: {
      travel: 'Can be done standing or seated',
      office: 'Gentle version can be done at desk',
      limited_space: 'Modify range of motion for tight spaces'
    },
    technique_signature: 'arm_swings'
  },
  {
    id: 'stress_007',
    category: 'stress',
    action: 'Tension-releasing neck and shoulder rolls',
    coach_delivery: 'Slowly roll your shoulders backward and forward. Gently rotate your neck side to side. This releases tension that often blocks relaxation.',
    why_practical: 'Relieves muscular stiffness and reduces cortisol levels.',
    why_traditional: 'Frees stagnant energy along upper channels, supporting calm digestion.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['stress', 'tightness'],
    context_adaptations: {
      travel: 'Perfect for airplane seats and car rides',
      office: 'Ideal for office breaks, can be done seated',
      limited_space: 'Works in any seated position'
    },
    technique_signature: 'neck_shoulder_rolls'
  },
  {
    id: 'stress_008',
    category: 'stress',
    action: 'Nature connection walk',
    coach_delivery: 'Step outside, walk mindfully, notice surroundings. Sunlight exposure and fresh air reduce cortisol, boost mood, and help digestion.',
    why_practical: 'Light exposure regulates circadian rhythm, fresh air reduces stress hormones.',
    why_traditional: 'Grounding with nature balances Vata and calms Pitta.',
    time_minutes: 10,
    difficulty: 1,
    archetype_focus: 'universal',
    best_for: ['overthinking', 'anxiety'],
    context_adaptations: {
      travel: 'Use hotel grounds, airport outdoor areas, or balcony',
      office: 'Use outdoor space around office or rooftop access',
      limited_space: 'Even balcony or window view provides benefits'
    },
    technique_signature: 'nature_walk'
  },
  {
    id: 'stress_009',
    category: 'stress',
    action: 'Expressive movement therapy',
    coach_delivery: 'Turn on music and move freely — sway, lift arms, shift weight. Let your body shake off tension and stress.',
    why_practical: 'Increases circulation, releases endorphins, and reduces cortisol.',
    why_traditional: 'Frees stagnant energy (Vata) and supports emotional release.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['stress', 'low_energy'],
    context_adaptations: {
      travel: 'Use headphones for private movement in hotel room',
      office: 'Do seated arm swings and movements if space limited',
      limited_space: 'Upper body movements work in tight spaces'
    },
    technique_signature: 'expressive_movement'
  },
  {
    id: 'stress_010',
    category: 'stress',
    action: 'Mindful stretching routine',
    coach_delivery: 'Stretch back, chest, and torso gently. Focus on slow, mindful movement to release tension and improve posture.',
    why_practical: 'Reduces muscular stress and lowers cortisol through gentle movement.',
    why_traditional: 'Promotes balance in Vata and Kapha through mindful stretching.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'universal',
    best_for: ['stress', 'tension'],
    context_adaptations: {
      travel: 'Can be done in hotel room or airplane aisle',
      office: 'Perfect for office breaks, standing or seated',
      limited_space: 'Many stretches can be done in chair'
    },
    technique_signature: 'mindful_stretching'
  },
  {
    id: 'stress_011',
    category: 'stress',
    action: 'Body scan relaxation',
    coach_delivery: 'Lie or sit comfortably. Slowly notice each part of your body, from toes to head. Consciously release tension in areas that feel tight.',
    why_practical: 'Reduces sympathetic nervous system activity and lowers anxiety levels.',
    why_traditional: 'Mind-body awareness calms excess Vata and promotes inner balance.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['overthinking', 'anxiety'],
    context_adaptations: {
      travel: 'Can be done on hotel bed or airplane seat',
      office: 'Use private room or guided audio with headphones',
      limited_space: 'Works in any position where you can sit or lie comfortably'
    },
    technique_signature: 'body_scan'
  },
  {
    id: 'stress_012',
    category: 'stress',
    action: 'Mindful awareness pause',
    coach_delivery: 'Pause, close eyes, notice your breath and surroundings. Label thoughts as "passing" instead of reacting. This interrupts overthinking loops.',
    why_practical: 'Mindfulness practice reduces rumination and lowers cortisol levels.',
    why_traditional: 'Cultivates inner presence, calming Vata and Pitta disturbances.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['anxiety', 'overthinking'],
    context_adaptations: {
      travel: 'Can be done anywhere, even while waiting in line',
      office: 'Perfect for desk-side mindfulness breaks',
      limited_space: 'Requires no space, just moment of awareness'
    },
    technique_signature: 'mindful_pause'
  },
  {
    id: 'stress_013',
    category: 'stress',
    action: 'Safe space visualization',
    coach_delivery: 'Close your eyes. Imagine a peaceful place — beach, forest, or garden. Feel yourself safe and calm. Let your body release tension with each breath.',
    why_practical: 'Activates parasympathetic nervous system and reduces stress hormone production.',
    why_traditional: 'Supports mental clarity and balances Vata through positive visualization.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['anxiety', 'mental_overload'],
    context_adaptations: {
      travel: 'Works anywhere with eyes closed',
      office: 'Use guided apps with headphones if needed',
      limited_space: 'Can be done in any seated or lying position'
    },
    technique_signature: 'visualization'
  },
  {
    id: 'stress_014',
    category: 'stress',
    action: 'Nourishing protein snack break',
    coach_delivery: 'Eat a small handful of almonds, a boiled egg, or avocado slices. This stabilizes blood sugar and reduces irritability, helping your body cope with stress better.',
    why_practical: 'Balanced macronutrients support stable cortisol levels and reduce irritability.',
    why_traditional: 'Nourishes body and mind, supporting Kapha balance and stress resilience.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'universal',
    best_for: ['stress-related_hunger', 'irritability'],
    context_adaptations: {
      travel: 'Keep single-serve packs handy for travel',
      office: 'Store healthy snacks in office refrigerator or desk',
      limited_space: 'Pre-portioned containers work anywhere'
    },
    technique_signature: 'protein_snack'
  },
  {
    id: 'stress_015',
    category: 'stress',
    action: 'Hydration for mental clarity',
    coach_delivery: 'Drink a glass of water or herbal tea. Dehydration can worsen stress and concentration.',
    why_practical: 'Proper hydration supports brain function and reduces physiological stress.',
    why_traditional: 'Balances Vata dryness that can aggravate anxiety and mental tension.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['mental_clarity', 'stress'],
    context_adaptations: {
      travel: 'Carry water bottle for easy access',
      office: 'Keep water bottle at desk, use office hot water for tea',
      limited_space: 'Room temperature water works if hot water unavailable'
    },
    technique_signature: 'stress_hydration'
  },
  {
    id: 'stress_016',
    category: 'stress',
    action: 'Weekly omega-3 support',
    coach_delivery: 'Include chia seeds, flaxseeds, or fatty fish a few times a week. Supports brain health and stress resilience.',
    why_practical: 'Omega-3 fatty acids reduce inflammation and support mood regulation.',
    why_traditional: 'Nourishes nervous system and calms Pitta-related stress and irritability.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['chronic_stress', 'low_mood'],
    context_adaptations: {
      travel: 'Use ground seeds in smoothies or salads when possible',
      office: 'Add seeds to lunch containers or yogurt',
      limited_space: 'Pre-ground seeds can be added to many foods easily'
    },
    technique_signature: 'omega3_support'
  },
  {
    id: 'stress_017',
    category: 'stress',
    action: 'Daily sunlight therapy',
    coach_delivery: 'Step outside in morning or afternoon sun, let natural light hit your face and arms. Supports circadian rhythm and reduces cortisol.',
    why_practical: 'Boosts Vitamin D production and regulates sleep-wake cycle, reducing stress hormones.',
    why_traditional: 'Grounds Kapha and Pitta energies while improving overall energy balance.',
    time_minutes: 15,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['chronic_stress', 'low_energy'],
    context_adaptations: {
      travel: 'Use hotel balcony, outdoor areas, or walk outside briefly',
      office: 'Take breaks outside office building or use outdoor lunch areas',
      limited_space: 'Even window exposure provides some benefit'
    },
    technique_signature: 'sunlight_therapy'
  },
  {
    id: 'stress_018',
    category: 'stress',
    action: 'Environmental reset breaks',
    coach_delivery: 'Step away from your desk or screen. Look outside, walk, or simply move to another room. Interrupts overthinking and resets focus.',
    why_practical: 'Mental breaks reduce stress hormone spikes and prevent cognitive overload.',
    why_traditional: 'Stimulates Vata flow to prevent mental stagnation and overthinking.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['overthinking', 'mental_fatigue'],
    context_adaptations: {
      travel: 'Step away from travel activities, look out window or walk briefly',
      office: 'Use hallway, bathroom, or outdoor area for quick change',
      limited_space: 'Even moving to different corner of room helps'
    },
    technique_signature: 'environment_reset'
  },
  {
    id: 'stress_019',
    category: 'stress',
    action: 'Gratitude appreciation practice',
    coach_delivery: 'Write or think of 2–3 things you\'re grateful for. Shifts mindset from stress to calm and resilience.',
    why_practical: 'Gratitude practice activates reward pathways in brain and lowers cortisol.',
    why_traditional: 'Cultivates mental clarity and promotes Pitta balance through positive focus.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['anxiety', 'negative_rumination'],
    context_adaptations: {
      travel: 'Use phone notes or travel journal',
      office: 'Keep gratitude list in notebook or phone',
      limited_space: 'Mental reflection works anywhere'
    },
    technique_signature: 'gratitude_practice'
  },
  {
    id: 'stress_020',
    category: 'stress',
    action: 'Mental decluttering through journaling',
    coach_delivery: 'Take 3–5 minutes to write down any racing thoughts or worries. Don\'t structure them — just get them out of your head. This clears mental clutter and reduces overthinking.',
    why_practical: 'Externalizing thoughts reduces cognitive load and decreases stress hormone activity.',
    why_traditional: 'Calms Vata fluctuations and harmonizes mind-body connection through expression.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['overthinking', 'anxiety'],
    context_adaptations: {
      travel: 'Use phone notes, travel journal, or hotel stationary',
      office: 'Keep small notebook for thought-dumping during breaks',
      limited_space: 'Can be done anywhere with paper or phone'
    },
    technique_signature: 'thought_dumping'
  },

  // ========================================  
  // MOVEMENT ACTIONS (20)
  // ========================================
  {
    id: 'movement_001',
    category: 'movement',
    action: 'Post-meal digestive walk',
    coach_delivery: 'After meals, take a slow, mindful walk. Even 5–10 minutes helps your body move food along, reduces bloating, and stabilizes blood sugar. Think of it as a gentle reset for your digestive system.',
    why_practical: 'Stimulates gut motility, improves circulation, and stabilizes blood sugar levels.',
    why_traditional: 'Balances Kapha and prevents post-meal heaviness through gentle movement.',
    time_minutes: 10,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['heaviness', 'bloating', 'sluggish_digestion'],
    context_adaptations: {
      travel: 'Walk in hotel corridors or airport terminals',
      office: 'Use hallways, stairwells, or pace around office space',
      limited_space: 'March in place or do standing movements'
    },
    technique_signature: 'post_meal_walk'
  },
  {
    id: 'movement_002',
    category: 'movement',
    action: 'Seated spinal twist for digestion',
    coach_delivery: 'Sit upright, gently twist your torso to one side, hold a breath, then switch. This lightly massages your internal organs and eases gas.',
    why_practical: 'Gentle twisting stimulates peristalsis and relieves abdominal tension.',
    why_traditional: 'Helps Vata move downward, reducing trapped air and gas.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['gas', 'bloating'],
    context_adaptations: {
      travel: 'Can be done in airplane or car seats',
      office: 'Perfect for desk chairs during work breaks',
      limited_space: 'Requires only chair-width space'
    },
    technique_signature: 'seated_twist'
  },
  {
    id: 'movement_003',
    category: 'movement',
    action: 'Standing side bend stretch',
    coach_delivery: 'Stand tall, raise one arm overhead, and bend sideways. Alternate sides. This stretches your lateral body, massages your organs, and helps move any heaviness.',
    why_practical: 'Side bending improves spinal mobility and gently massages internal organs.',
    why_traditional: 'Stimulates digestive flow and supports Agni activation.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'universal',
    best_for: ['fullness', 'sluggish_digestion'],
    context_adaptations: {
      travel: 'Use wall or chair for balance if needed',
      office: 'Can be done next to desk during breaks',
      limited_space: 'Hold onto chair or wall for support'
    },
    technique_signature: 'side_bends'
  },
  {
    id: 'movement_004',
    category: 'movement',
    action: 'Energizing marching in place',
    coach_delivery: 'Lift your knees, swing your arms, and march in place. This wakes up circulation, energizes the body, and gently activates the digestive system.',
    why_practical: 'Boosts heart rate mildly and stimulates gut motility.',
    why_traditional: 'Mobilizes Prana for energy and digestive flow.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['sluggish_digestion', 'low_energy'],
    context_adaptations: {
      travel: 'Can be done in hotel room or small spaces',
      office: 'Lift knees slightly if full marching feels inappropriate',
      limited_space: 'Modify range of motion to fit available space'
    },
    technique_signature: 'marching_place'
  },
  {
    id: 'movement_005',
    category: 'movement',
    action: 'Deep belly breathing with movement',
    coach_delivery: 'Place hands on your belly, inhale deeply expanding the abdomen, exhale fully. Repeat. This calms your nervous system and stimulates digestion naturally.',
    why_practical: 'Activates parasympathetic nervous system and improves peristalsis.',
    why_traditional: 'Calms Vata and supports smooth Agni function.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['stress-related_digestive_issues'],
    context_adaptations: {
      travel: 'Can be done sitting or standing anywhere',
      office: 'Perfect for desk-side stress relief',
      limited_space: 'Requires no additional space, just awareness'
    },
    technique_signature: 'diaphragmatic_breathing'
  },
  {
    id: 'movement_006',
    category: 'movement',
    action: 'Cat-cow spinal flow',
    coach_delivery: 'On all fours, arch your back, then dip it. Move with your breath. This flexes the spine and massages abdominal organs.',
    why_practical: 'Flexes the spine and massages abdominal organs, stimulating bowel movements.',
    why_traditional: 'Balances Vata and encourages downward movement of gas.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['gas', 'bloating', 'stiffness'],
    context_adaptations: {
      travel: 'Use hotel room floor with towel for comfort',
      office: 'Use conference room or private space with mat',
      limited_space: 'Can be modified to seated spinal flexion'
    },
    technique_signature: 'cat_cow'
  },
  {
    id: 'movement_007',
    category: 'movement',
    action: 'Restorative child\'s pose',
    coach_delivery: 'Kneel, stretch arms forward, and rest forehead on the ground. Relax. This compresses the abdomen gently, helping with bloating or cramps.',
    why_practical: 'Reduces stress hormones and gently compresses abdomen to relieve bloating.',
    why_traditional: 'Calms Vata and improves digestion through restorative positioning.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['bloating', 'gas', 'cramps'],
    context_adaptations: {
      travel: 'Use bed or couch armrest for forehead support',
      office: 'Use private room or rest head on folded arms at desk',
      limited_space: 'Rest forehead on cushion or folded towel'
    },
    technique_signature: 'childs_pose'
  },
  {
    id: 'movement_008',
    category: 'movement',
    action: 'Bridge pose for circulation',
    coach_delivery: 'Lie on your back, bend knees, lift hips, hold. Strengthens core, improves circulation, massages abdominal area.',
    why_practical: 'Stimulates circulation and strengthens core muscles supporting digestion.',
    why_traditional: 'Supports Kapha balance and improves digestive flow.',
    time_minutes: 1,
    difficulty: 2,
    archetype_focus: 'earth',
    best_for: ['heaviness', 'sluggish_digestion'],
    context_adaptations: {
      travel: 'Can be done on hotel bed or floor',
      office: 'Use private room or conference room floor',
      limited_space: 'Hold for shorter duration if uncomfortable'
    },
    technique_signature: 'bridge_pose'
  },
  {
    id: 'movement_009',
    category: 'movement',
    action: 'Wind-relieving knee-to-chest',
    coach_delivery: 'Lie on your back, hug one knee to chest, switch. Releases trapped gas, eases bloating.',
    why_practical: 'Promotes bowel movement and releases trapped gas naturally.',
    why_traditional: 'Moves excess Vata downward through targeted compression.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['gas', 'bloating'],
    context_adaptations: {
      travel: 'Can be done on hotel bed',
      office: 'Use floor space in private room',
      limited_space: 'Do one side at a time if space is tight'
    },
    technique_signature: 'knee_to_chest'
  },
  {
    id: 'movement_010',
    category: 'movement',
    action: 'Legs up the wall restoration',
    coach_delivery: 'Lie on your back, legs up against a wall. Rest. Supports venous return and eases bloating or abdominal heaviness.',
    why_practical: 'Reduces pressure in lower abdomen and promotes venous return.',
    why_traditional: 'Calms Pitta and Kapha, supports digestive rest.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['heaviness', 'bloating'],
    context_adaptations: {
      travel: 'Use hotel room wall or headboard',
      office: 'Use conference room wall during extended breaks',
      limited_space: 'Place cushion under hips for comfort'
    },
    technique_signature: 'legs_up_wall'
  },
  {
    id: 'movement_011',
    category: 'movement',
    action: 'Digestive squat pose',
    coach_delivery: 'Squat deeply, heels on the ground, back straight. Stimulates bowel movement and strengthens pelvic floor.',
    why_practical: 'Improves gut motility and strengthens pelvic floor muscles.',
    why_traditional: 'Activates Vata downward flow for easier elimination.',
    time_minutes: 3,
    difficulty: 2,
    archetype_focus: 'earth',
    best_for: ['constipation', 'bloating'],
    context_adaptations: {
      travel: 'Hold onto chair or wall for support',
      office: 'Use private space, hold desk edge for balance',
      limited_space: 'Supported squat using chair or wall'
    },
    technique_signature: 'digestive_squat'
  },
  {
    id: 'movement_012',
    category: 'movement',
    action: 'Thunderbolt sitting pose',
    coach_delivery: 'Sit on heels with back straight. Focus on breath. Helps digestion, prevents heaviness and gas.',
    why_practical: 'Supports abdominal blood flow and aids post-meal digestion.',
    why_traditional: 'Balances digestive fire and reduces Vata disturbance.',
    time_minutes: 3,
    difficulty: 2,
    archetype_focus: 'universal',
    best_for: ['gas', 'bloating'],
    context_adaptations: {
      travel: 'Can be done on hotel room floor',
      office: 'Use private space or meditation room',
      limited_space: 'Sit on cushion if knees are sensitive'
    },
    technique_signature: 'thunderbolt_pose'
  },
  {
    id: 'movement_013',
    category: 'movement',
    action: 'Pelvic tilt release',
    coach_delivery: 'Lie on your back, knees bent, tilt pelvis up/down slowly. Relaxes lower back and abdominal area.',
    why_practical: 'Stimulates gut motility and activates core muscles supporting digestion.',
    why_traditional: 'Supports Kapha digestion and helps move trapped air.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['constipation', 'lower_abdominal_heaviness'],
    context_adaptations: {
      travel: 'Can be done on hotel bed',
      office: 'Use floor space in private room',
      limited_space: 'Do on bed or carpet for comfort'
    },
    technique_signature: 'pelvic_tilts'
  },
  {
    id: 'movement_014',
    category: 'movement',
    action: 'Clockwise abdominal massage',
    coach_delivery: 'Massage your abdomen in clockwise circles after meals. Stimulates bowel movement and eases gas.',
    why_practical: 'Supports peristalsis and gut motility through external stimulation.',
    why_traditional: 'Moves Vata and digestive energy smoothly in natural direction.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'universal',
    best_for: ['gas', 'bloating'],
    context_adaptations: {
      travel: 'Can be done anywhere, even through clothing',
      office: 'Discreet massage through clothing at desk',
      limited_space: 'Use lotion or oil if skin is sensitive'
    },
    technique_signature: 'abdominal_massage'
  },
  {
    id: 'movement_015',
    category: 'movement',
    action: 'Lateral side bends for organs',
    coach_delivery: 'Standing or seated, bend sideways alternately to stretch the lateral body. Relieves abdominal tension and encourages digestion.',
    why_practical: 'Increases spinal mobility and gently massages internal organs.',
    why_traditional: 'Supports movement of Vata and balances digestive heaviness.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'universal',
    best_for: ['fullness', 'sluggish_digestion'],
    context_adaptations: {
      travel: 'Can be done seated in airplane or car',
      office: 'Perfect for desk-side stretching breaks',
      limited_space: 'Hold chair for support if needed'
    },
    technique_signature: 'lateral_bends'
  },
  {
    id: 'movement_016',
    category: 'movement',
    action: 'Free-form dance movement',
    coach_delivery: 'Turn on music and move freely — swing arms, lift knees, sway. Boosts circulation and digestion, and uplifts mood.',
    why_practical: 'Improves heart rate, circulation, and lymphatic flow while boosting mood.',
    why_traditional: 'Activates Prana, helping both gut and energy flow.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['sluggish_digestion', 'low_energy'],
    context_adaptations: {
      travel: 'Use headphones for private dance in hotel room',
      office: 'Do seated arm swings and movements if space limited',
      limited_space: 'Upper body movements work in tight spaces'
    },
    technique_signature: 'dance_movement'
  },
  {
    id: 'movement_017',
    category: 'movement',
    action: 'Sun-breath flow sequence',
    coach_delivery: 'Open your chest, inhale lifting arms, exhale lowering. Repeat slowly. Energizes digestion and calms mind.',
    why_practical: 'Opens lungs, stimulates diaphragm, and supports peristalsis.',
    why_traditional: 'Balances Vata and Pitta before meals through breath-coordinated movement.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['low_energy', 'sluggish_digestion'],
    context_adaptations: {
      travel: 'Can be done standing anywhere',
      office: 'Can do seated version in chair if standing uncomfortable',
      limited_space: 'Modify arm range to fit available space'
    },
    technique_signature: 'sun_breath_flow'
  },
  {
    id: 'movement_018',
    category: 'movement',
    action: 'Body shaking release',
    coach_delivery: 'Gently shake arms, legs, torso for 1 minute. Releases tension, wakes circulation, stimulates digestive organs.',
    why_practical: 'Boosts lymphatic flow and circulation while releasing muscular tension.',
    why_traditional: 'Moves stagnant Vata and supports digestive rhythm.',
    time_minutes: 1,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['stiffness', 'gas', 'low_energy'],
    context_adaptations: {
      travel: 'Can be done in hotel room or bathroom',
      office: 'Light shaking can be done at desk',
      limited_space: 'Sit if balance is an issue, focus on arms and shoulders'
    },
    technique_signature: 'body_shaking'
  },
  {
    id: 'movement_019',
    category: 'movement',
    action: 'Upper body tension release',
    coach_delivery: 'Roll shoulders and neck slowly. Relieves tension that may inhibit digestion. Stress in upper body can block gut flow.',
    why_practical: 'Reduces muscular tension that can inhibit digestive function.',
    why_traditional: 'Clears Vata stagnation in upper channels affecting digestion.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['stress-related_bloating', 'tension'],
    context_adaptations: {
      travel: 'Perfect for airplane seats and car rides',
      office: 'Ideal for desk work breaks',
      limited_space: 'Can be done while sitting anywhere'
    },
    technique_signature: 'upper_body_release'
  },
  {
    id: 'movement_020',
    category: 'movement',
    action: 'Mindful walking meditation',
    coach_delivery: 'Walk slowly, notice your steps, breath, and surroundings. Mindful movement reduces stress and improves absorption of food.',
    why_practical: 'Mindful walking lowers cortisol and supports gut-brain axis function.',
    why_traditional: 'Calms Vata and Pitta while supporting healthy Agni.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'universal',
    best_for: ['stress-related_digestive_issues'],
    context_adaptations: {
      travel: 'Can pace in hotel room or walk mindfully in terminals',
      office: 'Use hallways or outdoor space around office',
      limited_space: 'Walking meditation can be done in small room or garden'
    },
    technique_signature: 'mindful_walking'
  },

  // ========================================
  // LIFESTYLE ACTIONS (20) - By Archetype
  // ========================================

  // Wind Archetype (7 actions)
  {
    id: 'lifestyle_001',
    category: 'lifestyle',
    action: 'Morning tongue scraping ritual',
    coach_delivery: 'After waking, use a tongue scraper from back to front gently. Remove the white coating and rinse your mouth. This refreshes breath, stimulates digestion, and clears mental fog.',
    why_practical: 'Reduces bacterial load, improves oral health, and stimulates salivation for better digestion.',
    why_traditional: 'Clears excess Vata from mouth and digestive tract, supporting morning Agni.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['mental_fog', 'digestive_sluggishness'],
    context_adaptations: {
      travel: 'Pack travel tongue scraper or use spoon edge gently',
      office: 'Can be done in office bathroom with minimal water',
      limited_space: 'Requires only bathroom access'
    },
    technique_signature: 'tongue_scraping'
  },
  {
    id: 'lifestyle_002',
    category: 'lifestyle',
    action: 'Warm water morning activation',
    coach_delivery: 'Sip a glass of warm water. If you have acidity, skip lemon. This jump-starts digestion and gently hydrates the body.',
    why_practical: 'Promotes gut motility and mild detoxification after overnight fasting.',
    why_traditional: 'Stimulates Agni (digestive fire) without aggravating Pitta.',
    time_minutes: 1,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['digestive_sluggishness', 'morning_fatigue'],
    context_adaptations: {
      travel: 'Use hotel hot water or ask for warm water',
      office: 'Prepare at home, bring in thermos to office',
      limited_space: 'Add fresh ginger slice if digestion feels very sluggish'
    },
    technique_signature: 'warm_water_morning'
  },
  {
    id: 'lifestyle_003',
    category: 'lifestyle',
    action: 'Gentle morning awakening stretches',
    coach_delivery: 'Reach arms overhead, roll shoulders, and stretch spine lightly. Focus on slow, mindful movements to release tension and awaken circulation.',
    why_practical: 'Increases blood flow, loosens joints, and reduces cortisol levels.',
    why_traditional: 'Reduces excess Vata accumulation, grounding scattered energy.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['stiffness', 'anxiety', 'restlessness'],
    context_adaptations: {
      travel: 'Can be done in hotel room or even airplane aisle',
      office: 'Seated version can be done at desk',
      limited_space: 'Modify range of motion for available space'
    },
    technique_signature: 'morning_stretches'
  },
  {
    id: 'lifestyle_004',
    category: 'lifestyle',
    action: 'Morning sunlight grounding ritual',
    coach_delivery: 'Step outside, feel sunlight on your face and arms. Notice fresh air as you breathe. This stabilizes mood and sets circadian rhythm.',
    why_practical: 'Boosts Vitamin D, regulates melatonin production, and reduces cortisol.',
    why_traditional: 'Grounds airy energy and supports mental clarity through natural light.',
    time_minutes: 10,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['anxiety', 'scattered_thoughts', 'low_energy'],
    context_adaptations: {
      travel: 'Use hotel balcony or step outside briefly',
      office: 'Take morning break outside office or by windows',
      limited_space: 'Balcony or window sunlight provides benefits'
    },
    technique_signature: 'morning_sunlight'
  },
  {
    id: 'lifestyle_005',
    category: 'lifestyle',
    action: 'Grounding foot and leg massage',
    coach_delivery: 'Use warm oil and massage lower legs and soles in circular motions. Focus on grounding the body and waking up circulation.',
    why_practical: 'Stimulates blood flow, reduces stress, and soothes nervous system.',
    why_traditional: 'Grounds Vata energy, balances nervous system, and improves digestion.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['anxiety', 'restlessness', 'cold_extremities'],
    context_adaptations: {
      travel: 'Use small oil bottle or lotion packets',
      office: 'Can be done seated with minimal oil or lotion',
      limited_space: 'Focus on feet and ankles if leg access limited'
    },
    technique_signature: 'foot_leg_massage'
  },
  {
    id: 'lifestyle_006',
    category: 'lifestyle',
    action: 'Calming ear point massage',
    coach_delivery: 'Gently rub behind and around ears in circular motions. Focus on warmth and pressure; notice tension releasing.',
    why_practical: 'Vagus nerve stimulation reduces anxiety and cortisol levels.',
    why_traditional: 'Calms excess Vata energy in head and neck region.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['anxiety', 'nervous_tension', 'headaches'],
    context_adaptations: {
      travel: 'Can be done anywhere, very discreet',
      office: 'Perfect for desk breaks, can be done discreetly',
      limited_space: 'Requires no additional space'
    },
    technique_signature: 'ear_massage'
  },
  {
    id: 'lifestyle_007',
    category: 'lifestyle',
    action: 'Calming diaphragmatic breathing',
    coach_delivery: 'Place hands on your belly. Inhale deeply so your abdomen rises; exhale slowly. Repeat, focusing on breath and abdominal expansion.',
    why_practical: 'Activates parasympathetic nervous system, reduces heart rate and stress.',
    why_traditional: 'Balances airy energy and reduces nervous system overstimulation.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['anxiety', 'scattered_thoughts', 'digestive_issues'],
    context_adaptations: {
      travel: 'Can be done seated or lying down anywhere',
      office: 'Perfect for desk-side stress relief',
      limited_space: 'Requires no additional space, just breath awareness'
    },
    technique_signature: 'calming_breath'
  },

  // Flame Archetype (7 actions)
  {
    id: 'lifestyle_008',
    category: 'lifestyle',
    action: 'Cooling navel oil massage',
    coach_delivery: 'Apply a few drops of warm oil to navel and massage gently in circular motions. Helps relieve bloating and cool excess heat.',
    why_practical: 'Abdominal massage improves gut circulation and supports digestive relaxation.',
    why_traditional: 'Soothes digestive fire (Pitta) and balances internal heat.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['acidity', 'digestive_heat', 'irritability'],
    context_adaptations: {
      travel: 'Use small container of edible oil or almond oil',
      office: 'Can be done in private bathroom or break room',
      limited_space: 'Any edible oil works - coconut, almond, or olive oil'
    },
    technique_signature: 'navel_oil_massage'
  },
  {
    id: 'lifestyle_009',
    category: 'lifestyle',
    action: 'Warm meal prioritization',
    coach_delivery: 'Prioritize warm, cooked meals to support digestion. Avoid cold or raw-heavy meals if digestion feels fiery or upset.',
    why_practical: 'Warm foods aid enzymatic activity and support optimal nutrient absorption.',
    why_traditional: 'Maintains balanced Agni without overheating Pitta constitution.',
    time_minutes: 0,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['acidity', 'irritable_digestion', 'inflammation'],
    context_adaptations: {
      travel: 'Choose warm soups, cooked grains over cold sandwiches when possible',
      office: 'Use microwave to warm meals, avoid very cold lunches',
      limited_space: 'Room temperature foods better than very cold if heating unavailable'
    },
    technique_signature: 'warm_meals'
  },
  {
    id: 'lifestyle_010',
    category: 'lifestyle',
    action: 'Early dinner timing discipline',
    coach_delivery: 'Finish dinner at least 2–3 hours before sleep. Gives digestion time, reduces acidity, and improves sleep quality.',
    why_practical: 'Supports circadian rhythm, improves metabolic efficiency, and enhances sleep quality.',
    why_traditional: 'Prevents accumulation of Pitta heat during nighttime rest.',
    time_minutes: 0,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['acidity', 'poor_sleep', 'morning_sluggishness'],
    context_adaptations: {
      travel: 'Adjust timing based on travel schedule, aim for lighter evening meals',
      office: 'Plan around work schedule, choose lighter options for late dinners',
      limited_space: 'Focus on meal timing and lightness rather than elaborate preparation'
    },
    technique_signature: 'early_dinner'
  },
  {
    id: 'lifestyle_011',
    category: 'lifestyle',
    action: 'Protein-focused morning start',
    coach_delivery: 'Start your day with proteins or light grains instead of sugary items. Maintains energy without spiking blood sugar.',
    why_practical: 'Reduces insulin spikes and prevents energy crashes throughout morning.',
    why_traditional: 'Balances Pitta and prevents overstimulation of digestive fire.',
    time_minutes: 0,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['energy_swings', 'irritability', 'sugar_cravings'],
    context_adaptations: {
      travel: 'Choose protein-rich breakfast options like eggs or nuts',
      office: 'Pack protein-rich breakfast or choose wisely from office options',
      limited_space: 'Simple proteins like nuts or hard-boiled eggs work anywhere'
    },
    technique_signature: 'protein_morning'
  },
  {
    id: 'lifestyle_012',
    category: 'lifestyle',
    action: 'Cooling humming breath practice',
    coach_delivery: 'Close eyes, inhale, exhale with a gentle hum. Feel vibration in head and chest, releasing heat and mental tension.',
    why_practical: 'Vagal stimulation lowers stress and improves heart rate variability.',
    why_traditional: 'Cools Pitta energy and calms overactive mental fire.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['irritability', 'mental_overheating', 'stress'],
    context_adaptations: {
      travel: 'Can be done quietly in hotel room or even airplane bathroom',
      office: 'Use private room or very quiet hum if at desk',
      limited_space: 'Volume can be adjusted for any environment'
    },
    technique_signature: 'cooling_humming'
  },
  {
    id: 'lifestyle_013',
    category: 'lifestyle',
    action: 'Regular mental cooling breaks',
    coach_delivery: 'Step away from work or screens. Walk to another room or outside. Mentally detach to release irritability and overactivity.',
    why_practical: 'Mental breaks reduce cognitive fatigue and lower cortisol buildup.',
    why_traditional: 'Balances fiery energy and resets mental Agni without burnout.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['irritability', 'mental_fatigue', 'burnout'],
    context_adaptations: {
      travel: 'Step away from travel planning, look outside or walk briefly',
      office: 'Use hallway, outdoor area, or different room for mental reset',
      limited_space: 'Even changing visual focus or position helps'
    },
    technique_signature: 'cooling_breaks'
  },
  {
    id: 'lifestyle_014',
    category: 'lifestyle',
    action: 'Cool environment visualization',
    coach_delivery: 'Close eyes, imagine a calm environment — forest, beach, or garden. Feel cool, safe, and relaxed.',
    why_practical: 'Reduces sympathetic nervous system activity and promotes mental relaxation.',
    why_traditional: 'Cools Pitta through mental imagery and balances internal heat.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['overheating', 'irritability', 'mental_agitation'],
    context_adaptations: {
      travel: 'Works anywhere with eyes closed and quiet moment',
      office: 'Use guided meditation apps with headphones if needed',
      limited_space: 'Can be done in any seated or lying position'
    },
    technique_signature: 'cool_visualization'
  },

  // Ground Archetype (6 actions)
  {
    id: 'lifestyle_015',
    category: 'lifestyle',
    action: 'Consistent hydration routine',
    coach_delivery: 'Sip water steadily throughout the day. Prevents sluggishness and supports metabolism and digestion.',
    why_practical: 'Proper hydration maintains blood volume, supports cognitive function and energy levels.',
    why_traditional: 'Reduces Kapha heaviness and stagnation, supporting metabolic flow.',
    time_minutes: 0,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['sluggishness', 'mental_fog', 'low_energy'],
    context_adaptations: {
      travel: 'Carry water bottle, refill at airports or hotels',
      office: 'Keep large water bottle at desk with reminders to drink',
      limited_space: 'Any container works, focus on consistency'
    },
    technique_signature: 'consistent_hydration'
  },
  {
    id: 'lifestyle_016',
    category: 'lifestyle',
    action: 'Energizing protein snack strategy',
    coach_delivery: 'Eat almonds, chia seeds, boiled eggs, or avocado to maintain energy and support blood sugar stability.',
    why_practical: 'Supports satiety, stabilizes blood sugar, and enhances stress resilience.',
    why_traditional: 'Nourishes Kapha constitution while preventing lethargy and heaviness.',
    time_minutes: 5,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['energy_dips', 'sugar_cravings', 'mental_fog'],
    context_adaptations: {
      travel: 'Use portion-controlled packs for convenience',
      office: 'Store healthy snacks in office refrigerator or desk drawer',
      limited_space: 'Pre-portioned snacks work anywhere'
    },
    technique_signature: 'protein_snacks'
  },
  {
    id: 'lifestyle_017',
    category: 'lifestyle',
    action: 'Warming foot care routine',
    coach_delivery: 'Keep feet warm during cold or low-energy periods to maintain circulation and support digestion.',
    why_practical: 'Supports peripheral blood flow and prevents fatigue from cold extremities.',
    why_traditional: 'Keeps Kapha energy grounded and supports stable circulation.',
    time_minutes: 0,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['cold_extremities', 'low_energy', 'poor_circulation'],
    context_adaptations: {
      travel: 'Pack extra socks, use airplane socks if provided',
      office: 'Keep spare socks in office or wear appropriate footwear',
      limited_space: 'Any comfortable socks work for warmth'
    },
    technique_signature: 'foot_warming'
  },
  {
    id: 'lifestyle_018',
    category: 'lifestyle',
    action: 'Energy-supporting oral hygiene',
    coach_delivery: 'Brush thoroughly and floss if possible. Oral hygiene reduces systemic inflammation that can weigh down energy.',
    why_practical: 'Improves oral microbiome, reduces cardiovascular and inflammatory disease risk.',
    why_traditional: 'Supports balanced Kapha and overall body health through oral hygiene.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['low_energy', 'sluggishness', 'overall_health'],
    context_adaptations: {
      travel: 'Pack travel toothbrush and paste, maintain routine anywhere',
      office: 'Keep spare toothbrush at work for after-meal care',
      limited_space: 'Standard oral care requires minimal space'
    },
    technique_signature: 'oral_hygiene'
  },
  {
    id: 'lifestyle_019',
    category: 'lifestyle',
    action: 'Circulation-boosting self-massage',
    coach_delivery: 'Apply oil or lotion to arms and hands, massage in circular motions. Stimulates circulation, energizes body, and grounds Kapha sluggishness.',
    why_practical: 'Increases blood flow, improves mood, and reduces stiffness.',
    why_traditional: 'Energizes Kapha channels and stimulates nervous system function.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['stiffness', 'low_energy', 'poor_circulation'],
    context_adaptations: {
      travel: 'Use small lotion bottles or hotel amenities',
      office: 'Can be done seated at desk with hand lotion',
      limited_space: 'Minimal space needed, works anywhere'
    },
    technique_signature: 'circulation_massage'
  },
  {
    id: 'lifestyle_020',
    category: 'lifestyle',
    action: 'Energizing movement sequence',
    coach_delivery: 'Perform a short sequence of gentle forward folds, arm raises, and side bends. Focus on breath and movement. Stimulates digestion, circulation, and energy.',
    why_practical: 'Mildly increases heart rate, improves flexibility, and energizes body systems.',
    why_traditional: 'Activates Agni, balances Kapha, and energizes both body and mind.',
    time_minutes: 7,
    difficulty: 2,
    archetype_focus: 'earth',
    best_for: ['sluggishness', 'stiffness', 'low_energy'],
    context_adaptations: {
      travel: 'Modify movements for hotel room or small space',
      office: 'Use conference room or outdoor area for movement sequence',
      limited_space: 'Adapt range of motion to fit available space'
    },
    technique_signature: 'movement_sequence'
  },

  // ========================================
  // MINDFULNESS ACTIONS (15)
  // ========================================
  {
    id: 'mindfulness_001',
    category: 'mindfulness',
    action: 'Body awareness check-in',
    coach_delivery: 'Pause for a moment, close your eyes, and scan your body from head to toe. Notice areas of tension, heaviness, or discomfort without judgment. Simply observe.',
    why_practical: 'Enhances interoception, reduces stress, and improves mind-body awareness.',
    why_traditional: 'Cultivates awareness of Prana flow and balances Vata energy.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['anxiety', 'tension', 'scattered_thoughts'],
    context_adaptations: {
      travel: 'Can be done in airplane seat, hotel room, or anywhere seated',
      office: 'Use private office or conference room, can be done seated at desk',
      limited_space: 'Works in any position - sitting, standing, or lying down'
    },
    technique_signature: 'body_scan'
  },
  {
    id: 'mindfulness_002',
    category: 'mindfulness',
    action: 'Gratitude reflection practice',
    coach_delivery: 'Think of 2–3 things you are grateful for today. Notice the small joys or achievements. Let yourself feel appreciation fully.',
    why_practical: 'Boosts positive affect, reduces cortisol, and improves psychological resilience.',
    why_traditional: 'Cultivates inner balance, stabilizes Kapha, and promotes mental contentment.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['low_mood', 'stress', 'negative_thinking'],
    context_adaptations: {
      travel: 'Write in travel journal or note on phone',
      office: 'Keep gratitude list in notebook or reflect mentally during breaks',
      limited_space: 'Mental reflection works anywhere, no materials needed'
    },
    technique_signature: 'gratitude_reflection'
  },
  {
    id: 'mindfulness_003',
    category: 'mindfulness',
    action: 'Mindful eating pause',
    coach_delivery: 'Before eating, take a deep breath, notice your food\'s color, aroma, and texture. Eat slowly, chew fully, and savor every bite.',
    why_practical: 'Improves digestion, reduces overeating, and stabilizes blood sugar levels.',
    why_traditional: 'Enhances Agni and brings awareness to Kapha and Pitta digestive processes.',
    time_minutes: 5,
    difficulty: 2,
    archetype_focus: 'earth',
    best_for: ['overeating', 'poor_digestion', 'mindless_eating'],
    context_adaptations: {
      travel: 'Practice with any meal or snack, even airplane food',
      office: 'Apply to lunch or snacks, even at desk',
      limited_space: 'Can be done with any food, anywhere'
    },
    technique_signature: 'mindful_eating'
  },
  {
    id: 'mindfulness_004',
    category: 'mindfulness',
    action: 'Emotion labeling exercise',
    coach_delivery: 'When a strong emotion arises, pause and name it: "I feel anxious," "I feel frustrated." Naming it reduces its intensity and gives you control.',
    why_practical: 'Activates prefrontal cortex, reduces amygdala overreaction and emotional intensity.',
    why_traditional: 'Awareness of emotional states balances Vata and Pitta disturbances.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['irritability', 'anxiety', 'emotional_reactivity'],
    context_adaptations: {
      travel: 'Can silently label emotions anywhere, anytime',
      office: 'Discrete emotional awareness practice during stressful moments',
      limited_space: 'Requires no space, just moment of awareness'
    },
    technique_signature: 'emotion_labeling'
  },
  {
    id: 'mindfulness_005',
    category: 'mindfulness',
    action: 'Single-point focus meditation',
    coach_delivery: 'Close eyes, focus on a single sensation – your breath, heartbeat, or ambient sound. Let thoughts drift by like clouds. Return focus gently.',
    why_practical: 'Reduces stress hormones, improves attention span and emotional regulation.',
    why_traditional: 'Balances mind fluctuations (Vata) and supports mental clarity.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['scattered_thoughts', 'anxiety', 'mental_agitation'],
    context_adaptations: {
      travel: 'Can be done in transit, hotel room, or any quiet moment',
      office: 'Use during work breaks, can be done at desk with eyes closed',
      limited_space: 'Works anywhere you can close eyes for a moment'
    },
    technique_signature: 'single_point_focus'
  },
  {
    id: 'mindfulness_006',
    category: 'mindfulness',
    action: 'Mindful walking practice',
    coach_delivery: 'Walk slowly, notice each step, the feel of the floor, your posture, and breath. Let your mind anchor in the present moment.',
    why_practical: 'Combines movement with mindfulness, improves mood and reduces stress hormones.',
    why_traditional: 'Grounds Vata, balances Kapha, and harmonizes energy through mindful movement.',
    time_minutes: 5,
    difficulty: 2,
    archetype_focus: 'air',
    best_for: ['restlessness', 'anxiety', 'mental_agitation'],
    context_adaptations: {
      travel: 'Use hotel hallways, airport gates, or any available walking space',
      office: 'Use office hallways, stairwells, or outdoor areas',
      limited_space: 'Even small room pacing or garden walking works'
    },
    technique_signature: 'mindful_walking'
  },
  {
    id: 'mindfulness_007',
    category: 'mindfulness',
    action: 'Sensory awareness practice',
    coach_delivery: 'Pick one sense (sight, sound, touch, taste, smell). Focus entirely on what you perceive through it for a few minutes. Observe subtle details.',
    why_practical: 'Enhances attention, reduces rumination, and improves present-moment awareness.',
    why_traditional: 'Strengthens connection with body and environment, balancing Vata energy.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['scattered_attention', 'anxiety', 'overthinking'],
    context_adaptations: {
      travel: 'Focus on sounds in hotel, taste of tea, or visual details of surroundings',
      office: 'Use cup of tea, office sounds, or textures around workspace',
      limited_space: 'Can focus on ambient environment anywhere'
    },
    technique_signature: 'sensory_awareness'
  },
  {
    id: 'mindfulness_008',
    category: 'mindfulness',
    action: 'Loving-kindness micro-practice',
    coach_delivery: 'Silently repeat phrases like "May I be well, may I be peaceful." Extend it to others: "May others be happy and safe." Feel warmth and compassion expand.',
    why_practical: 'Increases positive affect, reduces stress and social anxiety.',
    why_traditional: 'Cultivates heart energy and harmonizes Kapha and Pitta emotions.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['irritability', 'social_stress', 'self-criticism'],
    context_adaptations: {
      travel: 'Can be done seated, lying, or walking anywhere',
      office: 'Perfect for between meetings or during stressful interactions',
      limited_space: 'Silent practice works anywhere'
    },
    technique_signature: 'loving_kindness'
  },
  {
    id: 'mindfulness_009',
    category: 'mindfulness',
    action: 'Gentle attention redirection',
    coach_delivery: 'When your mind drifts, gently bring it back to your breath, sensation, or task. No judgment — just a gentle return.',
    why_practical: 'Strengthens attention control, reduces rumination, and improves focus.',
    why_traditional: 'Cultivates awareness of Vata fluctuations and calms restless mind.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['scattered_attention', 'overthinking', 'mental_restlessness'],
    context_adaptations: {
      travel: 'Practice during any activity - reading, waiting, or transit',
      office: 'Apply during work tasks, meetings, or computer work',
      limited_space: 'Continuous practice requiring no additional space'
    },
    technique_signature: 'attention_redirection'
  },
  {
    id: 'mindfulness_010',
    category: 'mindfulness',
    action: 'Five senses grounding technique',
    coach_delivery: 'Identify 1 thing you can see, hear, touch, smell, and taste. Fully notice each sensation to anchor in the present.',
    why_practical: 'Reduces stress, activates parasympathetic nervous system, and stops anxiety spirals.',
    why_traditional: 'Grounds excess Vata energy and stabilizes scattered attention.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['anxiety', 'panic', 'scattered_thoughts'],
    context_adaptations: {
      travel: 'Use immediate surroundings - hotel room, airplane, or any environment',
      office: 'Use desk environment, office sounds, textures, or view outside',
      limited_space: 'Works with any available sensory input'
    },
    technique_signature: 'five_senses_grounding'
  },
  {
    id: 'mindfulness_011',
    category: 'mindfulness',
    action: 'Breath counting meditation',
    coach_delivery: 'Inhale slowly, exhale fully, silently count each breath cycle from 1–10. If you lose count, restart gently.',
    why_practical: 'Improves attention span, lowers heart rate, and reduces stress hormone levels.',
    why_traditional: 'Harmonizes Vata fluctuations and regulates mental activity.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['anxiety', 'scattered_thoughts', 'stress'],
    context_adaptations: {
      travel: 'Can be done anywhere - airplane, hotel, or during transit',
      office: 'Perfect for desk-side stress relief or between tasks',
      limited_space: 'Requires no space, just breath awareness'
    },
    technique_signature: 'breath_counting'
  },
  {
    id: 'mindfulness_012',
    category: 'mindfulness',
    action: 'Heart-centered gratitude gesture',
    coach_delivery: 'Place hands on heart, breathe, and silently name one thing you\'re thankful for. Feel warmth in chest spreading outwards.',
    why_practical: 'Boosts positive affect, enhances well-being, and lowers cortisol levels.',
    why_traditional: 'Cultivates Kapha heart energy and balances emotional state.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'earth',
    best_for: ['low_mood', 'self-criticism', 'stress'],
    context_adaptations: {
      travel: 'Can be done anywhere with moment of privacy',
      office: 'Use private moment at desk or in conference room',
      limited_space: 'Works in any position where hands can reach heart'
    },
    technique_signature: 'heart_gratitude'
  },
  {
    id: 'mindfulness_013',
    category: 'mindfulness',
    action: 'Mindful sound listening',
    coach_delivery: 'Choose a sound around you – a bird, wind, music, or ambient noise. Focus fully on it without labeling or judging.',
    why_practical: 'Enhances attention, reduces mental distraction, and lowers stress levels.',
    why_traditional: 'Anchors Vata energy and calms overactive mind through focused listening.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['mental_agitation', 'anxiety', 'overthinking'],
    context_adaptations: {
      travel: 'Use airplane sounds, hotel air conditioning, or any ambient noise',
      office: 'Focus on office sounds, air conditioning, or background noise',
      limited_space: 'Available anywhere there is sound'
    },
    technique_signature: 'sound_listening'
  },
  {
    id: 'mindfulness_014',
    category: 'mindfulness',
    action: 'Self-compassion check-in',
    coach_delivery: 'Recall a small mistake or challenge today. Silently offer yourself understanding and kindness as if speaking to a friend.',
    why_practical: 'Activates prefrontal cortex, reduces self-criticism, and increases psychological resilience.',
    why_traditional: 'Soothes Pitta intensity and balances emotional fire with compassion.',
    time_minutes: 3,
    difficulty: 1,
    archetype_focus: 'fire',
    best_for: ['self-criticism', 'perfectionism', 'irritability'],
    context_adaptations: {
      travel: 'Reflect on travel challenges or mistakes with self-compassion',
      office: 'Apply to work mistakes or stressful interactions',
      limited_space: 'Mental practice requiring no materials or space'
    },
    technique_signature: 'self_compassion'
  },
  {
    id: 'mindfulness_015',
    category: 'mindfulness',
    action: 'Task transition mindful pause',
    coach_delivery: 'Before switching tasks, close your eyes for a moment, inhale deeply, exhale slowly, and feel grounded. Reset mind and body.',
    why_practical: 'Reduces cognitive overload, increases focus and task-switching efficiency.',
    why_traditional: 'Balances Vata energy and prevents mental restlessness between activities.',
    time_minutes: 2,
    difficulty: 1,
    archetype_focus: 'air',
    best_for: ['mental_fatigue', 'task_overwhelm', 'scattered_attention'],
    context_adaptations: {
      travel: 'Use between travel activities like checking in, boarding, etc.',
      office: 'Apply between meetings, emails, or different work tasks',
      limited_space: 'Works anywhere you can pause for a breath'
    },
    technique_signature: 'task_transition'
  }
]

// ========================================
// HELPER FUNCTIONS WITH DEDUPLICATION
// ========================================

export class ActionLibrary {
  // Core filtering functions
  static getActionsByCategory(category: MicroAction['category']): MicroAction[] {
    return ACTION_LIBRARY.filter(action => action.category === category)
  }

  static getActionsByArchetype(archetype: MicroAction['archetype_focus']): MicroAction[] {
    return ACTION_LIBRARY.filter(action => 
      action.archetype_focus === archetype || action.archetype_focus === 'universal'
    )
  }
  
  static getAllActions(): MicroAction[] {
    return [...ACTION_LIBRARY]
  }

  static getActionsByCondition(condition: string): MicroAction[] {
    return ACTION_LIBRARY.filter(action => 
      action.best_for.includes(condition)
    )
  }

  static getActionsByTimeAvailable(maxMinutes: number): MicroAction[] {
    return ACTION_LIBRARY.filter(action => action.time_minutes <= maxMinutes)
  }

  static getActionsByDifficulty(maxDifficulty: 1 | 2 | 3): MicroAction[] {
    return ACTION_LIBRARY.filter(action => action.difficulty <= maxDifficulty)
  }

  static searchActions(query: string): MicroAction[] {
    const lowerQuery = query.toLowerCase()
    return ACTION_LIBRARY.filter(action => 
      action.action.toLowerCase().includes(lowerQuery) ||
      action.coach_delivery.toLowerCase().includes(lowerQuery) ||
      action.why_practical.toLowerCase().includes(lowerQuery) ||
      action.why_traditional.toLowerCase().includes(lowerQuery) ||
      action.best_for.some(condition => condition.includes(lowerQuery))
    )
  }

  // DEDUPLICATION LOGIC
  static deduplicateByTechnique(actions: MicroAction[]): MicroAction[] {
    const seen = new Set<string>()
    return actions.filter(action => {
      if (action.technique_signature && seen.has(action.technique_signature)) {
        return false
      }
      if (action.technique_signature) {
        seen.add(action.technique_signature)
      }
      return true
    })
  }

  static getRecommendedActions(
    archetype: MicroAction['archetype_focus'],
    timeAvailable: number,
    conditions: string[] = [],
    maxDifficulty: 1 | 2 | 3 = 2,
    limit: number = 10
  ): MicroAction[] {
    let actions = this.getActionsByArchetype(archetype)
    
    // Filter by time available
    actions = actions.filter(action => action.time_minutes <= timeAvailable)
    
    // Filter by difficulty
    actions = actions.filter(action => action.difficulty <= maxDifficulty)
    
    // If conditions specified, prioritize actions that help with those conditions
    if (conditions.length > 0) {
      const conditionMatches = actions.filter(action =>
        conditions.some(condition => action.best_for.includes(condition))
      )
      if (conditionMatches.length > 0) {
        actions = conditionMatches
      }
    }
    
    // APPLY DEDUPLICATION
    actions = this.deduplicateByTechnique(actions)
    
    // Sort by relevance (condition matches first, then by time)
    actions.sort((a, b) => {
      const aMatches = conditions.filter(condition => a.best_for.includes(condition)).length
      const bMatches = conditions.filter(condition => b.best_for.includes(condition)).length
      
      if (aMatches !== bMatches) {
        return bMatches - aMatches // Higher matches first
      }
      return a.time_minutes - b.time_minutes // Shorter time first
    })
    
    return actions.slice(0, limit)
  }

  static getActionById(id: string): MicroAction | undefined {
    return ACTION_LIBRARY.find(action => action.id === id)
  }

  static getAllCategories(): MicroAction['category'][] {
    return ['nutrition', 'movement', 'stress', 'lifestyle', 'mindfulness']
  }

  static getAllArchetypes(): MicroAction['archetype_focus'][] {
    return ['air', 'fire', 'earth', 'universal']
  }

  static getActionCount(): number {
    return ACTION_LIBRARY.length
  }

  static getActionsByMultipleFilters(filters: {
    category?: MicroAction['category']
    archetype?: MicroAction['archetype_focus']
    maxTime?: number
    maxDifficulty?: 1 | 2 | 3
    conditions?: string[]
    deduplicate?: boolean
  }): MicroAction[] {
    let actions = [...ACTION_LIBRARY]
    
    if (filters.category) {
      actions = actions.filter(action => action.category === filters.category)
    }
    
    if (filters.archetype) {
      actions = actions.filter(action => 
        action.archetype_focus === filters.archetype || 
        action.archetype_focus === 'universal'
      )
    }
    
    if (filters.maxTime) {
      actions = actions.filter(action => action.time_minutes <= filters.maxTime)
    }
    
    if (filters.maxDifficulty) {
      actions = actions.filter(action => action.difficulty <= filters.maxDifficulty)
    }
    
    if (filters.conditions && filters.conditions.length > 0) {
      actions = actions.filter(action =>
        filters.conditions!.some(condition => action.best_for.includes(condition))
      )
    }
    
    // APPLY DEDUPLICATION if requested (default true)
    if (filters.deduplicate !== false) {
      actions = this.deduplicateByTechnique(actions)
    }
    
    return actions
  }

  // UTILITY FUNCTIONS
  static getTechniqueSignatures(): string[] {
    const signatures = new Set<string>()
    ACTION_LIBRARY.forEach(action => {
      if (action.technique_signature) {
        signatures.add(action.technique_signature)
      }
    })
    return Array.from(signatures)
  }

  static findDuplicateTechniques(): { [key: string]: MicroAction[] } {
    const groups: { [key: string]: MicroAction[] } = {}
    ACTION_LIBRARY.forEach(action => {
      if (action.technique_signature) {
        if (!groups[action.technique_signature]) {
          groups[action.technique_signature] = []
        }
        groups[action.technique_signature].push(action)
      }
    })
    
    // Only return groups with more than one action
    const duplicates: { [key: string]: MicroAction[] } = {}
    Object.keys(groups).forEach(signature => {
      if (groups[signature].length > 1) {
        duplicates[signature] = groups[signature]
      }
    })
    
    return duplicates
  }
}