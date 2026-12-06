# CampusFlow privacy inventory

This inventory describes the Week 10 client-side app. It is an educational project, not a legal compliance assessment.

## 1. Data inventory

| Data | Where | Why it is needed | How long it stays | Who else can see it |
|---|---|---|---|---|
| Projects a user creates | This browser's `localStorage`, `campusflow.week10.localProjects` | Keep user-created work available in the app | Until the user chooses **Delete my data** or clears this origin's browser storage; there is no automatic expiry | No remote service; the value stays in this browser |
| Weather choice (`true`/`false`) | This browser's `localStorage`, `campusflow.week10.weatherConsent` | Remember whether the user asked to load weather | Until the user turns weather off, chooses **Delete my data**, or clears browser storage | No remote service; the preference stays in this browser |
| Previous project keys | This browser's `localStorage`; earlier app versions used `campusflow.week05.localProjects` through `campusflow.week09.localProjects` | They were used by those earlier weekly versions | They remain until deleted; Week 10 does not read or migrate them | No remote service; **Delete my data** removes these keys when they share the current origin |
| Older project key seen in the browser profile | `campusflow.week02.localProjects` appeared under `http://127.0.0.1:5173` during the inventory check | It belongs to an earlier exercise | It remains in that browser origin until deleted there | It is not accessible from `http://localhost:5173`; those hostnames have separate browser storage |
| Projects and deadlines sample data | Same-origin requests to `/api/projects.json` and `/api/deadlines.json` | Populate the dashboard and project pages | No user data is sent in these requests; responses are fetched as needed | The local CampusFlow origin only |
| Weather request | After the user presses **Show weather**, the browser requests `api.open-meteo.com` with fixed Riga coordinates and current weather fields | Display Riga weather | CampusFlow does not retain the request; Open-Meteo says its API server logs may include IP addresses and coordinates and are deleted after 90 days | Open-Meteo can receive the IP address and normal browser request metadata; CampusFlow does not send project data |

At the assignment's `http://localhost:5173` origin, Local Storage had no entries when checked. A separate `127.0.0.1:5173` origin contained the older Week 2 key shown above. The app lists all `campusflow.` keys at its current origin, including older version keys if present. It never uses `localStorage.clear()`, so data belonging to other apps is left alone.

Before Week 10, the Dashboard loaded weather automatically. Opening it could therefore contact Open-Meteo without an in-app choice. Week 10 gates the request behind **Show weather** and allows the user to withdraw that choice with **Turn off**. The browser necessarily sends its IP address when connecting to a remote service. The browser also controls standard request headers such as `User-Agent` and `Accept-Language`; under the configured `strict-origin-when-cross-origin` referrer policy, a cross-origin request sends the site origin as the referrer rather than the full page path. Open-Meteo's [published privacy notice](https://open-meteo.com/en/terms) says its free API may collect IP addresses for technical reasons and that API log files that may include coordinates are deleted after 90 days.

## 2. What CampusFlow does not collect, and why

- **Precise device location:** weather is for fixed Riga coordinates, so `navigator.geolocation` would collect more location detail than the feature needs.
- **Project content on a server:** user-created projects stay in this browser; no analytics or account service needs their titles or descriptions.
- **Analytics identifiers, tracking cookies, CDN fonts, or third-party scripts:** the learning dashboard works without them, so adding them would create more data flows without a project need.

## 3. GDPR principles reflected in CampusFlow

- **Data minimisation (Article 5(1)(c)):** the weather feature uses fixed Riga coordinates and requests only current weather fields; it does not ask for a user's location.
- **Data protection by design and by default (Article 25):** weather starts off, and the request is made only after a clear user action; the user can turn it off again.
- **Right to erasure (Article 17):** **Delete my data** requires a confirmation step and removes CampusFlow-prefixed storage keys from this browser origin while preserving other apps' keys.
- **Right to data portability (Article 20):** **Export my data** creates a local JSON file containing the CampusFlow-prefixed storage values.
- **Storage limitation (Article 5(1)(e)):** CampusFlow provides a one-step way to remove saved values, although it does not automatically expire project data; values otherwise remain until the user deletes them or clears browser storage.

See the [EUR-Lex text of Regulation (EU) 2016/679](https://eur-lex.europa.eu/legal-content/LV-EN/ALL/?uri=CELEX%3A32016R0679), including Articles 5, 17, 20, and 25.

## 4. Older keys

At `localhost:5173`, the initial inventory was empty. The browser profile's separate `127.0.0.1:5173` origin contained `campusflow.week02.localProjects`; the domain separation means it is not visible to CampusFlow at `localhost:5173`. The Week 5–9 application branches used their own `campusflow.week05.localProjects` through `campusflow.week09.localProjects` keys. Week 10 does not load or migrate those values, but **Delete my data** removes any of them that exist on the current origin. The deletion helper snapshots matching keys before removing them, and its tests confirm that another app's key remains untouched.
