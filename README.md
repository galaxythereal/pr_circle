# PR Circle Forum: invitations

The invitation site for the PR Circle Forum. Each guest gets a personal link (`/[slug]`) that
opens their invitation with the event details; guests can also enter their invitation code on
the home page. The admin page creates invitations (guest name, title and an optional custom
code) and lists their links.

Next.js 16 and React 19 with Supabase for the invitations; deployed on Vercel at
https://pr-circle.vercel.app.

## Run locally

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` first.
