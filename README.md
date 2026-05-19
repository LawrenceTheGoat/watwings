# WATWINGS

> Fly a biplane over a real 3D model of the University of Waterloo.

**▶ Play it: <https://lawrencethegoat.github.io/watwings/>**

WATWINGS is a browser-based flight game built on the actual photorealistic 3D mesh of Waterloo, Ontario. Pilot a biplane around campus and the city, race through hoop courses tied to UW landmarks, swoop low between buildings, or just explore.

---

## Features

- **Real campus, real city.** Streams Google's [Photorealistic 3D Tiles](https://developers.google.com/maps/documentation/tile/3d-tiles-overview) for a 1:1 model of UW main campus, Uptown Waterloo, Wilfrid Laurier, and the surrounding 5 km radius.
- **Two race courses with global leaderboards:**
  - **City Tour** — 8 landmarks across the region: Dana Porter Library → Eby Farmstead → Perimeter Institute → Uptown Waterloo → Wilfrid Laurier → Conestoga Mall → Albert McCormick CC → The Boardwalk.
  - **Campus Low Sweep** — 8 tight hoops at rooftop altitude, threading between Engineering 7, Federation Hall, Conrad Grebel, MC, SLC, Dana Porter, Davis Centre, and QNC.
- **Per-course top-5 leaderboards** with name entry, persisted globally in Firebase Firestore and live-updated across devices.
- **18 interactive landmarks** with vertical beacons and proximity-triggered info cards (8 race + 10 points-of-interest).
- **Address search + teleport** anywhere within the 5 km bound (Google Places Autocomplete).
- **Synthesized audio** — engine drone scales with throttle, wind whoosh scales with speed, hoop chimes, race-completion fanfare. No audio files.
- **Cockpit view** (`C`) for first-person flying, with a Fortnite-style horizontal heading bar + off-screen turn arrows for the next hoop.

---

## Controls

| Input | Action |
|---|---|
| `W` | Throttle up |
| `S` | Throttle down |
| `A` / `D` | Yaw left / right |
| `SPACE` | Climb |
| `L-SHIFT` | Dive |
| `C` | Toggle cockpit / chase view |
| `WHEEL` | Camera distance (chase view) |
| Search bar | Type any address within 5 km of UW → teleport |

The race starts automatically when you fly through the first hoop of a course.

---

## Stack

Three.js · [3d-tiles-renderer](https://github.com/NASA-AMMOS/3DTilesRendererJS) · Google Maps Platform (Map Tiles + Places) · Firebase Firestore (leaderboards) · Web Audio API · vanilla JS, single HTML file, no build step.

---

## Known limits

- **Desktop browsers only.** No touch controls or mobile UI yet.
- **5 km radius cap** around UW campus. Flying beyond loses local-coordinate accuracy.
- **Landmark coordinates are approximate.** A few beacons may sit slightly off their actual building.

---

Built by **Lawrence Wang** — [GitHub](https://github.com/LawrenceTheGoat) · [LinkedIn](https://www.linkedin.com/in/lawrence-wang-uw/)

Heritage names and the rough "City Tour" route follow real Waterloo landmarks. Photoreal terrain © Google. UW is its own thing and bears no responsibility for any virtual buildings I've flown a virtual plane through.
