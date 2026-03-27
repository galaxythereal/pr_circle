import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;

// If the environment variables are not strictly set (e.g. at build time without them), 
// we provide empty strings to prevent crashing, though queries will fail.
export const supabase = createClient(
    supabaseUrl || 'https://placeholder.supabase.co',
    supabaseAnonKey || 'placeholder'
);

export type Guest = {
    id: string;
    slug: string;
    name: string;
    title?: string;
    status: 'pending' | 'attending' | 'declined';
    created_at: string;
    updated_at: string;
};
