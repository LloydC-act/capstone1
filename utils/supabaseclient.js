import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://yfnvwwiyqovjwsrxqjdf.supabase.co'; // ← must match your project URL
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlmbnZ3d2l5cW92andzcnhxamRmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkxNDYxNjIsImV4cCI6MjA3NDcyMjE2Mn0.DSU9Ga6t-4vwgWA2cyNVqYGZoTaQSxEPjMYzVbP9xu8'; // ← must be the anon public key

export const supabase = createClient(supabaseUrl, supabaseKey);