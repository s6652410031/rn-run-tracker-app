import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://cnfgkfjcyafnzlidtfxz.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNuZ2tiamN5YWZuemxpZHRmeHoiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYyNjU3MDQwMCwiZXhwIjoyMDU1MDU0NDAwfQ.yK2G3G2xX3kqdqF5Q8QzXJx9h8v7x4x2x9x7x6x5x4x3x2x1x0';

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
  },
});

export default supabase;

