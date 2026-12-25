# Johnlee Lugnasin · Missionary IT

Mission journey site for Johnlee Lugnasin. The public pages run with `npm run dev` even when Firebase keys are missing.

## Local development

```bash
npm install
npm run dev 
```

The home page is a single mission layout: hero profile, then Story, Timeline, Youth Camp Videos, and Support.

## Firebase keys

1. Copy `.env.example` to `.env.local`.
2. Paste the web app values from Firebase Console → Project settings → Your apps:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
3. Restart `npm run dev`.

If any key is missing, `src/config/firebase.js` exports `db`, `storage`, and `auth` as `null`, logs one warning, and the public site reads `src/data/seedData.js`. `/admin` shows a banner until the keys are connected.

## Admin sign-in

1. In Firebase Console, enable **Authentication → Email/Password**.
2. Open `/admin` and sign in with the admin username and password.
3. Enable **Cloud Firestore** and **Storage**.
4. Deploy the rules in `firestore.rules` and `storage.rules`.

Public visitors can read portfolio collections and files. Only a signed-in admin can write.

## Deploy

```bash
npm run build && firebase deploy
```

`firebase.json` already points Hosting at `dist` and rewrites every route to `/index.html`, so `/admin` works on the hosted site.

After the first deploy, connect a custom domain in the Firebase Hosting console. Then replace the `https://example.com/` canonical and Open Graph URLs in `index.html`.

## Admin editor

Open `/admin`, sign in, and edit the profile, mission timeline photos, Youth Camp videos, and support goal. Photos and videos upload to Firebase Storage. Use **Publish local seed data** once after connecting Firebase if the collections are still empty.

The connected Firebase project is `johnlee-portfolio-1fa53`. Keys live in `.env.local` and are not committed. Cloud Storage uploads need the Blaze billing plan.
