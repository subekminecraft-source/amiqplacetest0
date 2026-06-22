/**
 * 1. Skopiuj jako auth-config.js (ten plik jest w .gitignore — nie commituj kluczy).
 * 2. Supabase → Project Settings → API:
 *    - Project URL  → supabaseUrl
 *    - anon public  → supabaseAnonKey  (zaczyna się od eyJ...)
 *    NIE używaj: sb_secret_..., service_role, secret key
 * 3. Authentication → URL Configuration:
 *    Site URL: https://amiqplace.com
 *    Redirect URLs: https://amiqplace.com/auth-callback.html
 *                   https://amiqplace.com/reset-password.html
 */
window.AmiQAuthConfig = {
  supabaseUrl: "https://TWOJ-PROJEKT.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9....",
  enabled: true
};
