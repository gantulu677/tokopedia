import { createClient } from "@supabase/supabase-js";

// Project configuration uses the public publishable key only.
// Never place service_role or secret keys in a browser application.
const SUPABASE_URL = "https://bkyqbbigfvfaobblxziu.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_HIzGXC7XaboKJQzF8sztiQ_Qoh4B4Gr";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
});
