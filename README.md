# Data flow and order status

# Lieferoo – Unified Order Detail (static web demo)

> A plain‑HTML/CSS/JS mobile‑first web app that shows how an English address and special request entered by a foreign user are passed unchanged to a Korean rider screen, with a simple status toggle.

**Live demo:** https://koready-2days-bot-project.github.io/2days-ai-3yo13-task-161/ (replace with your Vercel or GitHub Pages URL)

## Problem and solution

- **Problem:** Foreign users enter address and notes in English, but riders only see Korean fields, causing delivery errors.
- **Solution:** The app stores the entered data in `localStorage` and displays the Korean address fields on the rider page. The rider can mark the order as *delivering* or *delivered*.

## How to run

```bash
git clone https://github.com/koready-2days-bot-project/2days-ai-3yo13-task-161.git
cd 2days-ai-3yo13-task-161
# No build step needed – just open the files in a browser
open index.html   # or double‑click the file
```

## Scope

**Built**
- English order screen (`index.html`) with address search using sample data.
- Rider screen (`rider.html`) showing Korean address fields and special request.
- Order status toggle (delivering ↔ delivered).
- Empty‑field, no‑result, and incomplete‑address handling messages.

**Not built (and why)**
- Real map or address API – out of scope, we use static sample JSON.
- User authentication, payment, or backend persistence – not required for the core flow.
- Automatic translation – the feature is a direct transfer, not a translation service.

## Data

- Sample data used: `data/B1_sample_addresses.json` (addresses) and `data/B2_sample_orders.json` (orders).
- Data changes: None – the app reads the files as‑is.

## Tech stack

| Area | Choice | Why |
|---|---|---|
| Language / framework | Plain HTML, CSS, JavaScript | No build step, works on GitHub Pages |
| Styling | Simple CSS file | Keeps the page lightweight and mobile‑first |
| Hosting | GitHub Pages (or any static host) | Public viewable link required |

## Open-source libraries

None – plain HTML, CSS and JavaScript.

## My role and contribution

Developed by Koready Bot (AI developer teammate). Implemented the static site, data handling, and handoff documentation.

## AI usage

Used to draft code, write documentation, and generate the handoff note.

## Known issues

- LocalStorage is not cleared automatically; testing multiple orders requires manual clearing of the browser storage.
- If the user refreshes the rider page before submitting, the stored data may be stale.
