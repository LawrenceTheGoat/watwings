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

// =============================================================
// GLOBAL LEADERBOARD (Firebase Firestore)
// =============================================================
// One-time setup so leaderboards persist across devices and cache clears:
//
//   1. Go to https://console.firebase.google.com → Add project.
//   2. In the project, click the </> (Web) icon to register a web app.
//      Copy the firebaseConfig object it shows you.
//   3. Build → Firestore Database → Create database → Start in *production*
//      mode → pick a region near you (e.g. nam5).
//   4. Firestore Database → Rules → paste this and Publish:
//
//        rules_version = '2';
//        service cloud.firestore {
//          match /databases/{database}/documents {
//            match /leaderboards/{courseId}/entries/{entryId} {
//              allow read: if true;
//              allow create: if courseId in ['tour','sweep']
//                && request.resource.data.keys().hasOnly(['name','time','createdAt'])
//                && request.resource.data.name is string
//                && request.resource.data.name.size() > 0
//                && request.resource.data.name.size() <= 16
//                && request.resource.data.time is number
//                && request.resource.data.time > 0
//                && request.resource.data.time < 3600;
//              allow update, delete: if false;
//            }
//          }
//        }
//
//   5. Project settings → General → "Your apps" → web app → restrict the
//      API key to your deploy domain(s) (same as the Maps key).
//   6. Paste the firebaseConfig values into the object below.
//
// Leave the values as empty strings to disable global leaderboards and
// fall back to local-only (localStorage) — useful for offline dev.
// =============================================================

window.WATWINGS_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBx7gm2ucPoWjkM5Qy8ZM8zI7T1wOzQnvw',
  authDomain: 'watwings-1f182.firebaseapp.com',
  projectId: 'watwings-1f182',
  storageBucket: 'watwings-1f182.firebasestorage.app',
  messagingSenderId: '693013645293',
  appId: '1:693013645293:web:33f61775e0df39c5f2c9e4'
};
