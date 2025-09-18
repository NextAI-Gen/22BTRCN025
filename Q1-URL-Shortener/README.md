# URL Shortener (React + Vite)

## Run locally
1. npm install
2. npm run dev
3. Open http://localhost:3000

## Features
- Material UI-only UI, responsive 2-column layout
- Custom logging middleware (no console.log) with localStorage persistence
- Shorten up to 5 URLs at once with Zod validation
- Custom shortcode attempt, uniqueness ensured; default validity 30 minutes
- Client-side redirection route `/:code` with click tracking
- Statistics page with list, counts, and click details (timestamp, referrer, coarse location)

## Design notes
- Data: `urls.items[{id, code, longUrl, createdAt, expiresAt, clicks}]`, `clicks.events`
- Persistence: localStorage for urls, clicks, and logs (client-only)
- Routing: `/` (shorten), `/:code` (redirect), `/stats` (overview)
- Error handling: invalid URL, non-integer validity, shortcode format; expiry handled on redirect
- Assumption: APIs are pre-authorized/not required; client manages everything per instructions
