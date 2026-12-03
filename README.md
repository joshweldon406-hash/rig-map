# Rig Map

Interactive US map of drilling rig locations: paste a Google/Apple Maps pin, coordinates or an address, name each rig, keep notes, flag rig/not-rig, and get Mapbox driving distances between pins.

- **Android:** download `rig-map.apk` from the latest [release](../../releases/latest) on your phone and open it.
- **Desktop:** open the GitHub Pages site in Chrome or Edge and click **Install app** (or the install icon in the address bar).
- **Sync:** both sign in to the same Firebase project, so changes show up everywhere.

## Setup
1. `web/config.js` holds the Firebase web config.
2. Firestore rules are in `firestore.rules` (paste into Firebase console → Firestore → Rules).
3. Repository secrets `RIGMAP_KEYSTORE_B64` and `RIGMAP_KS_PASS` sign the APK so updates install over the old version.
4. Settings → Pages → Source: **GitHub Actions**.

Every push to `main` builds a new APK release and redeploys the site.
