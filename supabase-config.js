/* ==========================================
   Dream Fit - Supabase Configuration
   Backend setup for authentication and database
   ========================================== */

// Import Supabase client
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

// Supabase configuration
// IMPORTANT: Replace these placeholders with your actual Supabase credentials
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

// Initialize Supabase
let supabase;

try {
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log('Supabase initialized successfully');
} catch (error) {
    console.error('Supabase initialization error:', error);
    supabase = null;
}

export { supabase };
