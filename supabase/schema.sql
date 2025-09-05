-- Medhya Wellness App - Lean Database Schema
-- Execute this SQL in Supabase SQL Editor

-- Core user profiles with constitution results
CREATE TABLE user_profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT,
  name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constitution data
  constitution_percentages JSONB NOT NULL DEFAULT '{"air": 33, "fire": 33, "earth": 34}',
  dominant_archetype TEXT NOT NULL DEFAULT 'mixed',
  archetype_name TEXT,
  
  -- Current context
  current_context JSONB DEFAULT '{
    "work_schedule": "day",
    "living_situation": "alone", 
    "current_stressors": [],
    "available_resources": {"time": "moderate", "space": "home"}
  }',
  
  -- Wellness tracking
  wellness_score INTEGER DEFAULT 50,
  timezone TEXT DEFAULT 'UTC'
);

-- Daily wellness check-ins (text-based responses)
CREATE TABLE daily_checkins (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Text-based wellness metrics
  sleep_quality TEXT NOT NULL,
  sleep_hours TEXT NOT NULL, 
  digestion TEXT NOT NULL,
  bowel_movement TEXT NOT NULL,
  energy_level TEXT NOT NULL,
  mood TEXT NOT NULL,
  skin_condition TEXT NOT NULL,
  
  -- Optional context
  context_notes TEXT,
  completed_actions TEXT[] DEFAULT '{}',
  
  -- Prevent duplicate entries per day
  UNIQUE(user_id, date)
);

-- Generated daily action plans
CREATE TABLE daily_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Plan data
  actions JSONB NOT NULL DEFAULT '[]',
  contextual_factors JSONB DEFAULT '{}',
  wellness_focus TEXT, -- Primary focus for the day
  
  UNIQUE(user_id, date)
);

-- Constitution assessment history (track changes over time)
CREATE TABLE constitution_assessments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Assessment data
  responses JSONB NOT NULL, -- Store raw questionnaire responses
  constitution_percentages JSONB NOT NULL,
  dominant_archetype TEXT NOT NULL,
  assessment_reason TEXT DEFAULT 'initial', -- 'initial', 'retake', 'suggested'
  
  -- Link to interpretation
  interpretation_text TEXT
);

-- Performance indexes
CREATE INDEX idx_user_profiles_archetype ON user_profiles(dominant_archetype);
CREATE INDEX idx_daily_checkins_user_date ON daily_checkins(user_id, date DESC);
CREATE INDEX idx_daily_plans_user_date ON daily_plans(user_id, date DESC); 
CREATE INDEX idx_constitution_user_date ON constitution_assessments(user_id, created_at DESC);

-- Row Level Security policies
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE constitution_assessments ENABLE ROW LEVEL SECURITY;

-- RLS Policies (users can only access their own data)
CREATE POLICY "Users can view own profile" ON user_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON user_profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON user_profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own checkins" ON daily_checkins FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own checkins" ON daily_checkins FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own checkins" ON daily_checkins FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own plans" ON daily_plans FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own plans" ON daily_plans FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own assessments" ON constitution_assessments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own assessments" ON constitution_assessments FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Auto-update timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE 'plpgsql';

CREATE TRIGGER update_user_profiles_updated_at BEFORE UPDATE ON user_profiles FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();