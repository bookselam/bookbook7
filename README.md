# Peace Book Admin

Next.js 14 App Router admin dashboard for Peace Book, with password-based admin sessions and Supabase-backed article management.

## Run locally

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values.
3. Run `supabase/schema.sql` in the Supabase SQL Editor. The schema creates the `articles` table and public `article-covers` Storage bucket.
4. Start the app with `npm run dev`.

Required environment variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (kept for compatibility with the project configuration; server data operations use the service role key)
- `SUPABASE_SERVICE_ROLE_KEY` (server-only; never expose this to browser code)
- `ADMIN_PASSWORD` (use a long, unique password)

## Routes

- `/login` — password login; creates a signed, HTTP-only `admin_session` cookie.
- `/` — dashboard counts and five most recent articles.
- `/articles` — searchable and filterable article table.
- `/articles/new` — create a draft or submit an article for review; optional cover image upload.
- `/review` — approve or reject pending articles.

The middleware protects all app routes other than `/login`. Every database mutation is a server action that validates the signed admin session and uses `SUPABASE_SERVICE_ROLE_KEY` only on the server.

## Deployment

Set the four environment variables in the hosting provider, apply the SQL schema, then redeploy. The storage bucket must be public for the dashboard's cover-image URLs to render.
