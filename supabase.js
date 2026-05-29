// supabase.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lpvqbcdgwhohrtvzmzdz.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxwdnFiY2Rnd2hvaHJ0dnptemR6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwODA3ODcsImV4cCI6MjA5NTY1Njc4N30.zkd9X9XguYQRDT2ToRUNNwBFrbDJHNKFF0v21_VjTMg';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);