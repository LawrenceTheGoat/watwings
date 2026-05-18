// =============================================================
// WATWINGS — runtime configuration
// =============================================================
// Paste your Google Maps Platform API key between the quotes below.
//
// BEFORE PUSHING THIS KEY TO A PUBLIC REPO, you MUST lock it down
// in Google Cloud Console (console.cloud.google.com → Credentials):
//
//   1. APIs enabled on this key:
//        - Map Tiles API
//        - Places API (New)
//
//   2. Application restriction: HTTP referrers (websites)
//        Add ONLY the domains you actually serve from, e.g.:
//          - http://localhost:*/*
//          - https://yourdomain.com/*
//        Without this, anyone can copy your key and run up your bill.
//
//   3. Daily quota cap on each API (APIs & Services → Quotas):
//        - Map Tiles renderer requests:  ~1000 / day
//        - Places Autocomplete sessions: ~200  / day
//        Caps mean requests just fail past the limit — no surprise charges.
//
//   4. (Optional but recommended) Set a $1 budget alert in Billing.
//
// If WATWINGS_API_KEY is left empty, the site falls back to the manual
// "paste your key" modal — fine for personal dev, useless for public visitors.
// =============================================================

window.WATWINGS_API_KEY = 'AIzaSyDaGUZ2Sn6vXmb-3Fv3mZ1UHErr_DwkM6Q';
