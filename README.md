# GRADENCE • SSIT frontend edition

The prototype represents Sri Siddhartha Institute of Technology, Tumakuru, Karnataka, Department of Computer Science and Engineering (Data Science). Independent demonstration with fictional student data. No institutional endorsement. The [original institution logo](https://ssahe.edu.in/ssit/img/ssit-logo.png) is stored in client/public/ssit.png. The compact layout displays the emblem portion.

See [Firebase setup](FIREBASE.md) for Google sign-in and Firestore. The public demo works without configuration.

## Preview on a phone

Keep the laptop and phone on the same trusted private Wi-Fi network. With Node installed, run `npm run phone` from the source folder after exporting, or `node preview.mjs --phone` inside the extracted static folder. Open the Wi-Fi address printed in the terminal on the phone. The loopback address 127.0.0.1 works only on the laptop. Use Ctrl+C to stop. This optional server listens on all IPv4 interfaces on port 4174 and serves only the built static demo files. The bundled demo has no Firebase configuration. No network preview starts by default.

The mobile landing menu contains the section links and account access. Dashboard tabs open Home, Twin, Skills, Copilot and More. More opens the full navigation drawer. Swipe sideways to rotate a scene and tap a node to inspect it. Browser viewport QA covered 320, 390 and 430 pixels in portrait and 844 pixels in landscape. Physical phones and LAN connectivity have not been tested.

## Interactive motion edition

The desktop header and dashboard sidebar include a Motion control. On smaller screens it appears below the core. The initial setting follows your device. Changes are remembered per browser and origin. Open /?motion=on to enable effects or /?motion=off to disable them. The cursor needs a hover-capable mouse and a viewport at least 800 CSS pixels wide. Touch and narrow screens keep native input. Drag the identity core to rotate. Shift-scroll over the dashboard twin to zoom. Hover a project card to see EXPLORE and the assistant orb for its shortcut.

Pointer.tsx owns a shared frame loop for the starfield, pointer, ripples and particle trail. motion.ts manages the reduced-motion preference and manual override. The foreground particle buffer is limited to 85 sparks, the background to 220 stars. Offscreen 3D views pause rendering. The desktop lighting uses layered CSS gradients and canvas particles.

The static release was checked in the in-app browser for reduced-motion rendering, desktop cursor feedback, text input mode, project hover, the Copilot dialog, demo navigation and cursor shutdown at 390px. No fixed frame rate is guaranteed. Browser rendering performance depends on GPU acceleration.

## Presentation mode

Run `node preview.mjs` in the extracted static package, or `npm run frontend` in this workspace. Open http://127.0.0.1:4173/ and use Explore Live Demo. The static package requires only a static HTTP host, no API or database. The included preview command uses Node to serve files. If using another host, serve at the domain root and rewrite /portfolio/prototype to index.html. Use /demo for public access. /dashboard requires Google authentication.

The showcase uses six fixed example metrics, including CGPA 8.72 and readiness 78%. The working dashboard independently computes values from Manikanta K’s editable fictional records, initially CGPA 8.75 and readiness 72%. The identity card contains an illustrative ID and a QR text preview. It is not a credential. Student Profile opens the card and Attendance supports subject updates.

Demo edits persist in localStorage under gradence.ssit.v1. Reset demo restores the fixtures. Demo portfolios stay local to the same browser and origin. Use fictional data only. Local email sign-in and model-backed chat belong to the optional server edition. Run npm ci and npm run export to rebuild the static directory from source. To present the standalone edition, keep the entire extracted directory together.

## Optional account server

The following instructions describe the full-stack edition. The new Explore Live Demo action runs locally in both editions. The legacy demo API remains available for integration tests. Earlier server QA below covers the initial release.
# GRADENCE

Beyond Academics. Towards Excellence.

## Run locally

Use Node 22.23+ and npm. Open a terminal in this folder. For a fresh checkout run `npm ci`. The current workspace already has dependencies installed. Run `npm run dev` to type-check, build and serve both layers together. This command rebuilds once, without hot reload. Use `npm run build` then `npm start` for a production build. If Windows blocks npm scripts, run the following in PowerShell.

```powershell
node node_modules/typescript/bin/tsc --noEmit
node node_modules/vite/bin/vite.js build --configLoader native
node --experimental-strip-types server.ts production
```

[Frontend](http://127.0.0.1:5173) and [API base](http://127.0.0.1:5173/api/) share one origin. The base has no index. POST JSON {} to /api/me to check a session. Stop with Ctrl+C before starting a second instance. Open Explore Live Demo then Start Guided Demo. The local demo reopens the browser fixture. Reset demo replaces its data and unpublishes its page.

## Configuration and deployment

Copy .env.example to .env beside server.ts if no local .env exists. Set JWT_SECRET to a private random value of at least 32 bytes to retain sessions across restarts. A secret was generated for this local workspace. Add GEMINI_API_KEY in the same server-only file and optionally change GEMINI_MODEL. Restart. With an empty key or model failure Copilot uses labelled local guidance. The local server uses gemini-3.6-flash for demo, email and Google dashboards. It sends the question, career goal, up to five skill gaps and four recent messages. Keep this server on loopback. Require authentication and enforce quotas before public deployment. Do not use sensitive personal data for demonstrations.

For a private pilot, install on a single Node host with persistent writable storage for gradence.db. Build and run as above behind a same-host HTTPS reverse proxy to 127.0.0.1:5173, preserve the Host header and set HTTPS=true in .env. Only proxy the application port. Keep source, credentials and database outside web roots. Back up the database. Public URLs and QR codes use the browser origin and a UUID. Local links work only on this computer. No remote deployment is included.

## Code map

- server.ts handles Express routes, cookie authentication, SQLite, versioned updates, validation and Gemini.
- schema.sql is the idempotent initial migration applied on startup. Demo seeding runs at POST /api/demo.
- client/model.ts holds fixtures, scoring and the public allowlist. client/main.tsx contains the React interface and simulation. Core.tsx renders procedural Three.js. pdf.ts generates a text PDF.
- npm run lint checks Biome errors. npm test requires the running local app and creates isolated test accounts. test.mjs includes a tiny PNG fixture.

## QA and limits

TypeScript, Biome error checks, Vite build and API assertions passed using direct CLI calls. Build warnings include ignored dependency directives. Node marks SQLite experimental. Checked registration, invalid and valid login, logout, demo identity, saved profile and five record categories including PNG certificate data, XP, duplicate rejection, stale write rejection, offline reply, public allowlist, unpublish and independent database read. Browser checked demo, guided start, 390px landing and overview, simulator 72→76 and twin baseline 72. No console errors observed during those checks. PDF function returned a PDF 1.3 header. Browser download, all onboarding steps, notification interactions, full device matrix, and external deployment remain unverified.

This is a hackathon prototype. It uses custom CSS, direct Three.js and Node SQLite in place of the requested UI kits, Fiber and Prisma. The build uses TypeScript transpilation without minification to avoid blocked native subprocesses. Subject grades use a 10-point scale. Entered CGPA is a fallback until you add subjects. Skill records drive scoring after onboarding. Update those records in Skill DNA. Dates use UTC. Files are inline, 2 MB each, 12 MB total JSON request limit. Image/PDF signature checks do not scan for malware. Public sections update on save. Review all selected text before publishing. Résumé overrides save on blur. Use browser print for scripts outside standard PDF fonts. See HACKATHON.md for other limitations.






