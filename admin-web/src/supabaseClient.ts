// admin-web/src/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables in admin-web!');
}

// Export this client to use it anywhere in your admin dashboard
export const supabase = createClient(supabaseUrl, supabaseAnonKey);