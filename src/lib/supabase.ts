import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://pikrqawhtbuobqfcdvul.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpa3JxYXdodGJ1b2JxZmNkdnVsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk0MzQzODMsImV4cCI6MjA5NTAxMDM4M30.dVahW-87ySZM0mmm6xw32qulMc6dUSlwKHCZ0beFe-Y';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);