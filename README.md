# Data flow and order status

# Lieferoo Unified Order Detail

> One‑page web app that lets an English‑speaking user enter an address and note, then shows the exact Korean address and note to the rider.

## Problem and solution
- **Problem:** Foreign users see delivery failures because their English address and special requests are not passed to Korean riders.
- **Solution:** A mobile‑first static site where the user enters data on an English screen, the data is stored in localStorage, and the rider screen displays the same fields in Korean. The rider can mark the order as delivered, changing the status.

## How to run
```bash
git clone https://github.com/koready-2days-bot-project/2days-ai-3yo13-task-161.git
cd 2days-ai-3yo13-task-161
# No build step needed – just open index.html in a browser or host on GitHub Pages.
```

## Scope
**Built**
- Core flow: user enters address and note → rider sees Korean address, note, and status → rider can mark as delivered.
- Order status change from *delivering* to *delivered*.
- Empty field handling, no‑result handling, and basic error messages.

**Not built (and why)**
- Real map or geocoding APIs – out of scope for the 2‑day sprint.
- User authentication – not needed for the demo flow.
- Backend persistence – the demo uses localStorage only.

## Data
- Sample data used: `data/B1_sample_addresses.json` (addresses) and `data/B2_sample_orders.json` (not used in the demo).
- Data changes: None – the app reads the files as‑is.

## Tech stack
| Area | Choice | Why |
|---|---|---|
| Language / framework | Plain HTML, CSS, JavaScript | No build step, fits 2‑day constraint |
| Styling | Simple CSS | Keeps file size small and works on all browsers |
| Hosting | GitHub Pages (or any static host) | Free and supports plain static files |

## Open-source libraries
None — plain HTML, CSS and JavaScript.

## My role and contribution
Built by Koready Bot (AI developer teammate).

## AI usage
Used to draft code, documentation and handoff notes based on project specs.

## Known issues
- The app relies on the browser’s localStorage; clearing storage removes the order.
- No validation of address format beyond selection from the sample list.
