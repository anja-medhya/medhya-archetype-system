const archetypePlans = {
  // Single Archetypes
  wind: {
    name: "Wind (Restless Wind)",
    description: "Scattered, anxious, bloated, irregular appetite",
    day1: {
      morning_ritual: {
        actions: [
          "Warm lemon water (or plain warm water if acidic)",
          "3 min alternate nostril breathing to center your mind",
          "10 min brisk walk outside or gentle yoga stretches (cat-cow, child's pose, forward fold)"
        ],
        mindfulness_action: "Before you eat, pause and notice your breath for 3 rounds"
      },
      breakfast: {
        actions: [
          "Warm oatmeal with baked apple, cinnamon + pumpkin seeds",
          "OR veggie omelet with sautéed spinach + sweet potato"
        ],
        coaching_note: "Cooked, soft, grounding. Avoid smoothies/cold breakfast"
      },
      midday_reset: {
        actions: [
          "Stand up, roll shoulders back, deep chest opening stretch",
          "Place a hand on belly + breathe slowly for 1 min → signals 'I'm safe'"
        ]
      },
      lunch: {
        actions: [
          "Quinoa or rice bowl with roasted carrots, zucchini, chickpeas + olive oil drizzle",
          "OR grilled chicken with mashed sweet potato + steamed broccoli"
        ],
        coaching_note: "Warm + hearty but not heavy. Calms bloating, steadies energy"
      },
      afternoon_support: {
        actions: [
          "Herbal tea (ginger or fennel) + a small handful of soaked almonds/walnuts",
          "5 min step outside for sunlight → stabilizes circadian rhythm + mood"
        ]
      },
      dinner: {
        actions: [
          "Lentil + veggie soup with sourdough toast",
          "OR baked salmon with steamed asparagus + rice"
        ],
        coaching_note: "Light and digestible to prevent nighttime bloating"
      },
      evening_ritual: {
        actions: [
          "2-min oil massage of feet + soles",
          "Write down one thought you'll leave behind today"
        ]
      }
    }
  },

  flame: {
    name: "Flame (Burning Flame)",
    description: "Sharp hunger, acidity, irritability, restless sleep",
    day1: {
      morning_ritual: {
        actions: [
          "Warm water (skip lemon if acidity-prone)",
          "3 min cooling breath (inhale left nostril, exhale right)",
          "15 min morning walk or yoga flow (gentle sun salutations, twists)"
        ],
        mindfulness_action: "Notice your hunger cues today — eat before 'hangry' strikes"
      },
      breakfast: {
        actions: [
          "Oatmeal cooked with pear/apple + chia seeds + sunflower seeds",
          "OR avocado & egg wrap on whole grain tortilla",
          "OR buckwheat groats cooked with beet + cardamom"
        ],
        coaching_note: "Always warm + substantial to meet strong appetite, but gentle on digestion"
      },
      midday_reset: {
        actions: [
          "Step away from screens for 2 min. Place palm on chest + breathe slowly",
          "Drink room-temp water (avoid ice)"
        ]
      },
      lunch: {
        actions: [
          "Brown rice or quinoa with lightly cooked seasonal veggies + fresh cilantro",
          "OR turkey wrap with avocado, cucumber, greens"
        ],
        coaching_note: "Avoid chili, vinegar, too much spice — fuels acidity + irritability"
      },
      afternoon_support: {
        actions: [
          "Sliced apple/pear with almond butter",
          "5 min outdoors — get natural light, regulate cortisol"
        ]
      },
      dinner: {
        actions: [
          "Steamed veggies + tofu with rice",
          "OR grilled fish with quinoa + steamed greens"
        ],
        coaching_note: "Light evening meal → prevents overheating at night"
      },
      evening_ritual: {
        actions: [
          "Gentle seated twists or child's pose",
          "Rub behind ears (vagus nerve)",
          "1-minute gratitude journaling"
        ]
      }
    }
  },

  ground: {
    name: "Ground (Stagnant Ground)",
    description: "Heavy, sluggish, low motivation, cravings",
    day1: {
      morning_ritual: {
        actions: [
          "Warm lemon water to wake digestion",
          "2 min vigorous arm swings + 10 squats",
          "20 min brisk walk, dance, or light strength training (gets circulation going)"
        ],
        mindfulness_action: "Set one energizing intention for the day: 'I choose movement over stagnation'"
      },
      breakfast: {
        actions: [
          "Warm quinoa porridge with berries + chia seeds",
          "OR boiled eggs with sautéed veggies + avocado"
        ],
        coaching_note: "Light but energizing, no creamy/sugary starts"
      },
      midday_reset: {
        actions: [
          "Stand, stretch arms overhead, deep breath",
          "Walk stairs or quick 3 min pace walk"
        ]
      },
      lunch: {
        actions: [
          "Lentil soup with spinach + whole grain bread",
          "OR grilled chicken/fish with roasted veggies + small portion rice"
        ],
        coaching_note: "Light proteins + warming spices → stoke sluggish digestion"
      },
      afternoon_support: {
        actions: [
          "Herbal tea (ginger/fennel) + apple slices or hummus + veggies",
          "2 min heel drops → activates circulation + lymph flow"
        ]
      },
      dinner: {
        actions: [
          "Veggie soup with beans",
          "OR baked fish with steamed broccoli + quinoa"
        ],
        coaching_note: "Skip fried or creamy foods — increase heaviness"
      },
      evening_ritual: {
        actions: [
          "Oil massage lower legs + soles",
          "Write down one small clutter you'll clear tomorrow (mental or physical)"
        ]
      }
    }
  },

  // Mixed Archetypes
  wind_flame: {
    name: "Wind + Flame (Storm Energy – Overextended Achiever)",
    description: "Scattered + driven, anxious + irritable, bloating + acidity, insomnia",
    day1: {
      morning_ritual: {
        actions: [
          "Start with warm water (no lemon if acidity-prone)",
          "3 min alternate nostril breathing → calms both racing mind (Wind) + overheated nerves (Flame)",
          "10 min yoga flow: grounding poses (child's pose, forward fold) + gentle twists for digestion"
        ],
        mindfulness_action: "Before opening phone, place hand on chest, notice 3 breaths, say: 'I choose steadiness today'"
      },
      breakfast: {
        actions: [
          "Warm oatmeal cooked with pear/apple + sunflower/pumpkin seeds",
          "Alternative: Egg + avocado wrap on whole grain"
        ],
        coaching_note: "Keeps digestion steady, prevents 'hangry crashes'"
      },
      lunch: {
        actions: [
          "Quinoa or rice bowl with roasted root veggies (carrot, zucchini, beet) + grilled chicken/fish",
          "Drizzle with olive oil + fresh cilantro"
        ],
        coaching_note: "Balances lightness of Wind with substance, cools Fire without heaviness"
      },
      afternoon_support: {
        actions: [
          "Herbal tea (fennel or chamomile)",
          "2-min belly breathing if anxiety builds",
          "Step outdoors for sunlight → natural stress reset"
        ]
      },
      dinner: {
        actions: [
          "Light vegetable + lentil soup with sourdough toast",
          "OR steamed fish + rice + asparagus"
        ],
        coaching_note: "Warm + light → supports digestion, prevents night acidity/bloating"
      },
      evening_ritual: {
        actions: [
          "Oil massage on soles + lower legs",
          "Journal one scattered thought + let it go",
          "End with 3 cooling breaths (inhale left nostril, exhale right)"
        ]
      }
    }
  },

  flame_ground: {
    name: "Flame + Ground (Volcano Energy – Pressured Stabilizer)",
    description: "Irritable + heavy, hot + sluggish, inflammation + fatigue",
    day1: {
      morning_ritual: {
        actions: [
          "Warm water (skip lemon)",
          "5 min brisk walk or 15 bodyweight squats → wakes up circulation",
          "2 min chest-opening stretches → release irritability"
        ],
        mindfulness_action: "Ask yourself, 'Where can I let go of pressure today?'"
      },
      breakfast: {
        actions: [
          "Buckwheat porridge with blueberries + pumpkin seeds",
          "Alternative: 2 boiled eggs + sautéed spinach with avocado toast"
        ],
        coaching_note: "Light proteins, cooling fruits — fuel without heaviness or overheating"
      },
      lunch: {
        actions: [
          "Lentil + spinach soup with whole grain bread",
          "OR grilled chicken/fish with quinoa + steamed zucchini",
          "Add cooling herbs (mint, cilantro)"
        ],
        coaching_note: "Stimulates sluggish digestion while calming heat"
      },
      afternoon_support: {
        actions: [
          "Herbal tea (mint, fennel)",
          "Heel drops (20x) to activate lymph + energy",
          "5 min outdoor walk"
        ]
      },
      dinner: {
        actions: [
          "Steamed tofu/fish with quinoa + broccoli",
          "OR veggie stir fry with brown rice"
        ],
        coaching_note: "Light evening meal → prevents night heat + heaviness"
      },
      evening_ritual: {
        actions: [
          "Rub behind ears (vagus nerve) + 2 min slow breathing",
          "Gratitude journaling → reduces irritability",
          "Legs-up-the-wall pose for 2 min before bed → circulation boost"
        ]
      }
    }
  },

  wind_ground: {
    name: "Wind + Ground (Cloud Energy – Heavy Drifter)",
    description: "Fatigue + anxiety, bloating + sluggish digestion, scattered yet stuck",
    day1: {
      morning_ritual: {
        actions: [
          "Warm lemon water to kickstart digestion",
          "3 min belly breathing (hands on abdomen)",
          "10 min brisk walk → wakes body + clears fog"
        ],
        mindfulness_action: "Write down 1 small action you'll do today, however tiny"
      },
      breakfast: {
        actions: [
          "Warm oatmeal with apple + cinnamon + walnuts",
          "Alternative: Veggie omelet with sautéed spinach + sweet potato"
        ],
        coaching_note: "Grounds scattered energy but keeps it light to avoid sluggishness"
      },
      lunch: {
        actions: [
          "Grain bowl: quinoa + roasted sweet potato + chickpeas + greens",
          "OR grilled salmon with mashed carrots + steamed broccoli"
        ],
        coaching_note: "Cooked + balanced → avoids bloating and heaviness together"
      },
      afternoon_support: {
        actions: [
          "Herbal tea (ginger + fennel)",
          "3 min arm swings or torso twists → stimulates sluggish digestion",
          "Quick outdoor sunlight break"
        ]
      },
      dinner: {
        actions: [
          "Light lentil soup with sourdough toast",
          "OR baked chicken/fish with zucchini + green beans"
        ],
        coaching_note: "Easier to digest, reduces evening gas + heaviness"
      },
      evening_ritual: {
        actions: [
          "Warm oil foot massage",
          "Write down 1 thought to release + 1 small win today",
          "Child's pose or seated forward fold → calms anxiety before sleep"
        ]
      }
    }
  },

  // Tri-imbalance Archetype
  tri_imbalance: {
    name: "Tri-imbalance (Disharmony State)",
    description: "Energy swings, mood instability, unpredictable digestion, fatigue",
    day1: {
      morning_ritual: {
        actions: [
          "Warm water, sip slowly",
          "3 min mindful breathing (hand on belly + chest → balance both anxiety + heaviness)",
          "Gentle yoga flow (cat-cow, twists, child's pose)"
        ],
        mindfulness_action: "Say: 'I will do one thing at a time today'"
      },
      breakfast: {
        actions: [
          "Warm oatmeal with stewed apple + chia + sunflower seeds",
          "OR 2 eggs with sautéed spinach + roasted beets"
        ],
        coaching_note: "Stable, balanced, nourishing"
      },
      lunch: {
        actions: [
          "Lentil soup with root veggies + whole grain toast",
          "OR grilled fish with quinoa + steamed broccoli"
        ],
        coaching_note: "Easy to digest, cooling + grounding together"
      },
      afternoon_support: {
        actions: [
          "Herbal tea (chamomile + fennel)",
          "2 min heel drops + 1 min chest stretch",
          "Quick journaling: 'Where did I push too hard today?'"
        ]
      },
      dinner: {
        actions: [
          "Light veggie stir fry with rice",
          "OR chicken/bean soup with cooked zucchini + carrot"
        ],
        coaching_note: "Soothes digestion, avoids overload before bed"
      },
      evening_ritual: {
        actions: [
          "Oil massage feet/legs",
          "Write 3 gratitude notes",
          "Seated twist + cooling breath before bed"
        ]
      }
    }
  }
};

export default archetypePlans;