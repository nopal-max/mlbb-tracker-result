# MLBB Tracker AI — V1 Demo

A responsive Mobile Legends player-statistics dashboard with demo mode and a server-side Rantey API adapter.

## Requirements
- Node.js 20.9+
- A Rantey API key for live lookups (optional; demo mode works without one)

## Run locally
1. Extract the ZIP.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Run `npm run dev`.
6. Open http://localhost:3000.

## Demo mode
The site starts in demo mode without an API key. The profile shown is fictional sample data. The search form validates Player ID and Zone ID, then returns a demo profile using the entered identifiers.

## Enable live mode
1. Obtain your API key from Rantey's official site: https://api.rantey.com/mobile-legends-lookup-api
2. Put it in `.env.local`:
   `RANTEY_API_KEY=your_key_here`
3. Set `MLBB_DATA_MODE=live` or remove that line.
4. Restart the development server.

The key is read only by `src/app/api/player/route.js` and is never sent to browser code. Do not commit `.env.local` or share your API key.

## Data handling
- Losses are calculated as `totalMatches - winMatches`.
- Rank text comes from `rank.current.tierName`.
- `rank.mythicPoints` is displayed as Mythic Points; the API's point field is not relabeled as stars for every rank.
- Missing API fields are shown as unavailable rather than invented.
- The current V1 uses the API's `ranked` statistics when present, otherwise `overall`.
- This project does not fetch live/ongoing matches. It displays only data returned by the lookup provider.

## Deploy
This is a Next.js app and can be deployed to a Node-compatible host such as Vercel. Add `RANTEY_API_KEY` as a server-side environment variable in the hosting dashboard. Keep it private.

## Attribution
Independent fan-made project. Not affiliated with or endorsed by Moonton or Mobile Legends: Bang Bang. Player data is provided by the configured third-party API.
