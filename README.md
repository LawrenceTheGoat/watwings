# WATWINGS

> Fly a biplane over a real 3D model of the University of Waterloo.

WATWINGS is a browser-based flight game built on the actual photorealistic 3D mesh of Waterloo, Ontario. Pilot a biplane around campus and the city, race through hoop courses tied to UW landmarks, swoop low between buildings, or just explore.

*Add a screenshot or short GIF here once you've recorded one — e.g. `docs/demo.gif`*

---

## Features

- **Real campus, real city.** Streams Google's [Photorealistic 3D Tiles](https://developers.google.com/maps/documentation/tile/3d-tiles-overview) for a 1:1 model of UW main campus, Uptown Waterloo, Wilfrid Laurier, and the surrounding 5 km radius.
- **Two race courses with leaderboards:**
  - **City Tour** — 8 landmarks across the region: Dana Porter Library → Eby Farmstead → Perimeter Institute → Uptown Waterloo → Wilfrid Laurier → Conestoga Mall → Albert McCormick CC → The Boardwalk.
  - **Campus Low Sweep** — 8 tight hoops at rooftop altitude, threading between Engineering 7, Federation Hall, Conrad Grebel, MC, SLC, Dana Porter, Davis Centre, and QNC.
- **Per-course top-5 leaderboards** with name entry, persisted globally in Firebase Firestore (live-updates across devices). Falls back to `localStorage` if no Firebase config is provided.
- **18 interactive landmarks** with vertical beacons and proximity-triggered info cards (8 race + 10 points-of-interest).
- **Address search + teleport** anywhere within the 5 km bound (Google Places Autocomplete).
- **Synthesized audio** — engine drone scales with throttle, wind whoosh scales with speed, hoop chimes, race-completion fanfare. No audio files.
- **Cockpit view** (`C`) for first-person flying, with a Fortnite-style horizontal heading bar + off-screen turn arrows for the next hoop.
- **Course banners** that float above each starting hoop so you can pick which race to fly.

---

## Stack

- [Three.js](https://threejs.org/) r170 — 3D rendering, scene graph, materials
- [3d-tiles-renderer](https://github.com/NASA-AMMOS/3DTilesRendererJS) — streams the OGC 3D Tiles format Google publishes
- [Google Maps Platform](https://mapsplatform.google.com/) — Map Tiles API (terrain) + Places API New (search)
- [OpenStreetMap Nominatim](https://nominatim.openstreetmap.org/) — geocoding fallback
- Wikipedia REST API — landmark descriptions fallback
- Web Audio API — all sound synthesized live
- Vanilla JS, single HTML file, no build step, no framework

---

## Controls

| Input | Action |
|---|---|
| `W` | Throttle up |
| `S` | Throttle down (back to MIN_SPEED) |
| `A` / `D` | Yaw left / right |
| `SPACE` | Climb |
| `L-SHIFT` | Dive |
| `C` | Toggle cockpit / chase view |
| `WHEEL` | Camera distance (chase view) |
| Search bar | Type any address within 5 km of UW → teleport |

The race starts automatically when you fly through the first hoop of a course. Pre-race, both courses' hoops are visible with banners above the first one of each.

---

## Running it locally

1. **Get a Google Maps Platform API key:**
   - Visit [console.cloud.google.com](https://console.cloud.google.com/) → APIs & Services → Credentials → Create Credentials → API key
   - Enable: **Map Tiles API** + **Places API (New)**
   - Restrict the key to those two APIs
   - Set HTTP referrer restrictions: `http://localhost:*/*` (and your eventual deploy domain)
   - Set daily quota caps (e.g., 1,000 tile requests/day, 200 Places sessions/day)

2. **Paste the key into `config.js`:**
   ```js
   window.WATWINGS_API_KEY = 'AIzaSy...';
   ```

3. **(Optional) Enable the global leaderboard.** Without this, the leaderboard works but only saves locally per browser. Follow the inline instructions at the bottom of `config.js`: create a Firebase project, enable Firestore, paste the security rules, and fill in `window.WATWINGS_FIREBASE_CONFIG`. Free tier easily covers normal traffic.

4. **Serve the directory** (a plain `file://` open won't work because of ES module CORS):
   ```bash
   python3 -m http.server 8000
   ```

5. Open <http://localhost:8000>.

If `config.js` is empty, WATWINGS falls back to a "paste your key" modal for single-session use.

---

## Deployment

This is a static site — GitHub Pages, Vercel, Netlify, S3, etc. all work out of the box. No build step needed.

**Before going public:**

1. Add your production domain to the API key's HTTP referrer restrictions.
2. Confirm daily quota caps are in place.
3. Set a $1 budget alert in Google Cloud Billing so you're notified instantly if anything ever bills you.

The key is exposed in client JS — that's the standard pattern for the Google Maps APIs and is safe *only if* the restrictions above are configured.

---

## Known limits

- **Desktop browsers only.** Pointer Lock, ES modules, and Web Audio all work, but no touch controls or mobile UI yet.
- **5 km radius cap** around UW campus. Flying beyond loses local-coordinate accuracy because the scene is centered on UW.
- **Landmark coordinates are approximate.** A few beacons may sit slightly off their actual building. PRs welcome.

---

## Credits

Built by **Lawrence Wang** — [GitHub](https://github.com/LawrenceTheGoat) https://www.linkedin.com/in/lawrence-wang-uw/

Heritage names and the rough "City Tour" route follow real Waterloo landmarks. Photoreal terrain © Google. UW is its own thing and bears no responsibility for any virtual buildings I've flown a virtual plane through.
