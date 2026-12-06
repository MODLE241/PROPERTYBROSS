# Jagdalpur Property Manager
Node.js 22+ web service; Supabase JS v2 pinned with npm lockfile. INR and square feet are the database units.
## Database and authentication
1. In PROPERTYBROSS Supabase project, open SQL Editor and run setup.sql once on a fresh schema (does not alter app_state).
2. Authentication > Users: create or invite mindsetaisuccess@gmail.com, verify email and set a strong password privately.
3. Authentication settings: enable email/password and turn off new user signup and anonymous sign-ins. Disable other providers if not needed. Other pre-existing users cannot access private tables under the included policies.
4. Copy project URL and publishable (or legacy anon) key from the project's Connect/API Keys panel. Never use a service_role or secret key.
5. Only upload public marketing brochures and site plans: bucket is publicly readable by URL. No confidential owner or identity documents.
## Deployment
Commit these files to the intended GitHub repository root (do not include node_modules or .env).
Render Dashboard > New > Blueprint > select repo > supply SUPABASE_URL and SUPABASE_ANON_KEY > Deploy. Alternatively New Web Service, Node, Singapore, Free, npm ci, npm start, /health and same two env vars. Free services may cold start.
## Offline CRM
After first successful admin login, the browser stores CRM rows and an idempotent UUID-keyed pending mutation queue in localStorage. Sync runs on reconnection and every 15 seconds; pending operations are retained on failures. Last writer wins across devices. Logout blocks until pending queue drains, then clears that cache. Cached records are not encrypted and cannot be recovered after local storage is cleared; use trusted devices and regular backups. First launch requires internet. The service worker caches the app shell. Properties are online-only. No data migration from app_state is done.
## Acceptance tests
- Open app in incognito; only public properties readable; clients and editing blocked.
- Login as admin; create property and client; edit price and verify second browser updates.
- Disconnect internet while signed in; create/edit/delete client; reconnect and verify database and pending indicator.
- Test PDF/JPEG upload, maximum 10 MB; verify public brochure link.
- Verify direct REST calls with anon and non-admin JWT cannot write properties or read clients. Verify private data and storage policy with another account.
- Confirm no secret keys in Git or /config; inspect security advisors and backups before production.
