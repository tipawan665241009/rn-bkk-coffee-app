import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://eslihxywbjwkrqhlfivk.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzbGloeHl3Ymp3a3JxaGxmaXZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2NDU3MjksImV4cCI6MjA4OTIyMTcyOX0.1Ia12R6b3qNEtbrktwFtQCDblyFgnPH_PBDtZtv5VOo";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
