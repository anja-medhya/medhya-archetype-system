import { supabase } from './supabase'
import { UserProfile, DailyCheckin, DailyPlan, DatabaseResult } from '@/types'

export class DatabaseService {
  // User Profile operations
  static async getUserProfile(userId: string): Promise<DatabaseResult<UserProfile>> {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) throw error
      return { data }
    } catch (error: any) {
      return { error: { message: error.message } }
    }
  }

  static async saveUserProfile(profile: Partial<UserProfile>): Promise<DatabaseResult<UserProfile>> {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .upsert(profile)
        .select()
        .single()

      if (error) throw error
      return { data }
    } catch (error: any) {
      return { error: { message: error.message } }
    }
  }

  // Daily Check-in operations
  static async getDailyCheckin(userId: string, date: string): Promise<DatabaseResult<DailyCheckin>> {
    try {
      const { data, error } = await supabase
        .from('daily_checkins')
        .select('*')
        .eq('user_id', userId)
        .eq('date', date)
        .single()

      if (error && error.code !== 'PGRST116') throw error // PGRST116 = no rows returned
      return { data: data || undefined }
    } catch (error: any) {
      return { error: { message: error.message } }
    }
  }

  static async saveDailyCheckin(checkin: Partial<DailyCheckin>): Promise<DatabaseResult<DailyCheckin>> {
    try {
      const { data, error } = await supabase
        .from('daily_checkins')
        .upsert(checkin)
        .select()
        .single()

      if (error) throw error
      return { data }
    } catch (error: any) {
      return { error: { message: error.message } }
    }
  }

  // Daily Plan operations
  static async getDailyPlan(userId: string, date: string): Promise<DatabaseResult<DailyPlan>> {
    try {
      const { data, error } = await supabase
        .from('daily_plans')
        .select('*')
        .eq('user_id', userId)
        .eq('date', date)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      return { data: data || undefined }
    } catch (error: any) {
      return { error: { message: error.message } }
    }
  }

  static async saveDailyPlan(plan: Partial<DailyPlan>): Promise<DatabaseResult<DailyPlan>> {
    try {
      const { data, error } = await supabase
        .from('daily_plans')
        .upsert(plan)
        .select()
        .single()

      if (error) throw error
      return { data }
    } catch (error: any) {
      return { error: { message: error.message } }
    }
  }

  // Batch operations for analytics
  static async getRecentCheckins(userId: string, days: number = 7): Promise<DatabaseResult<DailyCheckin[]>> {
    try {
      const { data, error } = await supabase
        .from('daily_checkins')
        .select('*')
        .eq('user_id', userId)
        .gte('date', new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
        .order('date', { ascending: false })

      if (error) throw error
      return { data: data || [] }
    } catch (error: any) {
      return { error: { message: error.message } }
    }
  }
}