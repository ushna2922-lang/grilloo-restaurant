import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : ({
        from: () => ({
          insert: async (rows: unknown[]) => {
            console.warn('[AI Studio] Supabase not configured — order logged in memory only:', rows);
            return { data: rows, error: null };
          },
        }),
      } as unknown as ReturnType<typeof createClient>);