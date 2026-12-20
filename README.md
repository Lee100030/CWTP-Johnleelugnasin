# Johnlee Lugnasin · Missionary

Personal portfolio and missionary journey site. The public pages run with `npm run dev` even when Firebase keys are missing.

## Local development

```bash
npm install
npm run dev
```

The home page opens on **Mission Work**. Use the **Professional** tab for education, roles, stack, HIRAYA, and creative work.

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

## Create the admin user

1. In Firebase Console, enable **Authentication → Email/Password**.
2. Disable public sign-up if the console offers that control.
3. Add one user for yourself. That account is the only admin.
4. Enable **Cloud Firestore** and **Storage**.
5. Deploy the rules in `firestore.rules` and `storage.rules`.

Public visitors can read portfolio collections and files. Only a signed-in admin can write.

## Deploy

```bash
npm run build && firebase deploy
```

`firebase.json` already points Hosting at `dist` and rewrites every route to `/index.html`, so `/admin` works on the hosted site.

After the first deploy, connect a custom domain in the Firebase Hosting console. Then replace the `https://example.com/` canonical and Open Graph URLs in `index.html`.

## Admin editor

Open `/admin`, sign in, and edit the profile, landing page text, mission support and bank details, mission timeline photos, Youth Camp videos, and professional items. Photos and videos upload to Firebase Storage. Use **Publish local seed data** once after connecting Firebase if the collections are still empty.

The connected Firebase project is `johnlee-portfolio-1fa53`. Keys live in `.env.local` and are not committed. Cloud Storage uploads need the Blaze billing plan.
