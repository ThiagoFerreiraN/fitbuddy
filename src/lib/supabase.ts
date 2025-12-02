import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos para o banco de dados
export interface FunnelLead {
  id?: string;
  created_at?: string;
  exercise_frequency: string;
  activity_preferences: string[];
  gender: string;
  birth_date: string;
  current_weight: number;
  desired_weight: number;
  urgency: string;
  food_cravings: string[];
  exercise_motivation: string;
  reasons_to_start: string[];
  name: string;
  email: string;
  rating: number;
  feedback_comments: string;
  payment_completed: boolean;
  payment_method?: string;
  updated_at?: string;
}
