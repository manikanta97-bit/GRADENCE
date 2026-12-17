# GRADENCE Google sign-in setup

## Connect your project

1. In [Firebase Console](https://console.firebase.google.com/), open your project. In Project settings > General > Your apps, register a Web app or select an existing one. Choose the SDK configuration view.
2. In the source folder beside package.json, edit .env.local. If absent, copy .env.example to .env.local. Match the Web config properties to the VITE_FIREBASE_ entries below. Leave measurement ID blank if unavailable. Never include service account credentials, OAuth client secrets, or server keys in VITE_ variables. Web configuration is public in the built JavaScript.

| Web property | .env.local |
|---|---|
| apiKey | VITE_FIREBASE_API_KEY |
| authDomain | VITE_FIREBASE_AUTH_DOMAIN |
| projectId | VITE_FIREBASE_PROJECT_ID |
| storageBucket | VITE_FIREBASE_STORAGE_BUCKET |
| messagingSenderId | VITE_FIREBASE_MESSAGING_SENDER_ID |
| appId | VITE_FIREBASE_APP_ID |
| measurementId | VITE_FIREBASE_MEASUREMENT_ID |

3. In Authentication > Sign-in method, enable Google, select a support email and save. Under Settings > Authorized domains, add localhost, 127.0.0.1 and the actual production hostname where GRADENCE runs. Enter hosts without ports or paths. The external portfolio needs no authorization. Use one origin consistently when testing persistence. See [Google sign-in](https://firebase.google.com/docs/auth/web/google-signin) and [redirect setup](https://firebase.google.com/docs/auth/web/redirect-best-practices) for browsers blocking cross-site storage.
4. Create the default Cloud Firestore database in production mode. In Firestore Database > Rules, paste firestore.rules and publish. For a shared project, review and merge existing rules first. Broad allow rules can defeat these restrictions. Alternatively use the [Firebase CLI](https://firebase.google.com/docs/firestore/security/get-started) from the source folder after signing in.

    npx firebase-tools login
    npx firebase-tools deploy --only firestore:rules --project YOUR_PROJECT_ID

## Run and verify

Use Node 22.18+ or 24. From a fresh extraction run npm ci then npm run dev. Open http://127.0.0.1:5173/login in Chrome. With the server already running, run npm run build after editing .env.local and reload. For static hosting run npm run export and serve static at the root with SPA fallback to index.html. The prebuilt ZIP has no Firebase configuration. The local email API needs the full server.

- Without configuration, check the setup notice and /demo. Logged-out visits to /dashboard and /onboarding should lead to /login.
- Run node --experimental-strip-types student.test.mjs for profile checks and npm test for local regressions.
- With Firebase connected, choose a Google account and verify one users/{uid} document, onboarding, profile save, personalized dashboard, reload, logout, and a second login without losing edits. Check lastLogin and createdAt in the console.
- Verify another account cannot read or edit the first private document. Check anonymous reads and collection listing are denied. A published portfolios/{uid} document is publicly readable by direct link. Verify unpublishing removes access.
- Google profiles use Firestore transactions. Private details and workspace records are serialized in detailsJson and workspaceJson. Keep uploads small. The local email database, browser demo and Google accounts are independent. Run the full local server for Gemini Copilot on Google, email and demo dashboards. Static hosting alone provides offline guidance.

## Files

Added client/firebase.ts, client/AuthContext.tsx, client/cloud.ts, client/student.ts, client/Access.tsx, client/access.css, client/public/google.png, firebase.json, firestore.rules, student.test.mjs, FIREBASE.md and a blank local .env.local excluded from downloads.

Updated client/main.tsx, client/Experience.tsx, client/phone.css, package.json, package-lock.json, vite.config.mjs, preview.mjs, .env.example, .gitignore and README.md. Rebuilt client/dist, static and both archives.

