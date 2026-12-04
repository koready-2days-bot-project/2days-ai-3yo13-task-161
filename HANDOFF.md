**Test link:** https://koready-2days-bot-project.github.io/2days-ai-3yo13-task-161/ — opens on a phone‑sized screen
**Repository:** https://github.com/koready-2days-bot-project/2days-ai-3yo13-task-161
**Commit / tag:** latest commit on main
**Tested on:** Chrome mobile view 390×844, iPhone Safari

## How to test the core flow

1. Open the test link.
2. In the address field start typing "10, Donggyo-ro 51-gil" and select the suggestion.
3. (Optional) Add a special request in the note box.
4. Click **Proceed to rider view**.
5. On the rider screen verify that the Korean road address appears, the note is shown, and the status reads "배달 중".
6. Click **Mark as Delivered** and confirm the status changes to "배달 완료".

## Built

- English order entry screen – `index.html`
- Rider view screen – `rider.html`
- Data loading from `data/B1_sample_addresses.json`
- Status toggle between delivering and delivered

## Not built (and why)

- Map or address lookup API – out of scope, we use static sample data.
- Payment flow, user login, real‑time backend – not needed for the core data‑flow demonstration.
- Automatic translation service – the feature is a direct transfer, not translation.

## States handled

| State | Where | How to see it |
|---|---|---|
| Empty field | `index.html` | Submit without selecting an address → error message appears |
| No search results | `index.html` | Type gibberish → suggestions list hides, no results |
| Wrong or incomplete address | `index.html` | Select an address but clear the field before submit → error message |

## Known bugs

- LocalStorage is not cleared after completing an order; repeated tests require manual clearing.
- Refreshing the rider page after the order is submitted may show stale data if `localStorage` was modified elsewhere.

## Changes since the last version

- Added explicit **Built and excluded scope** sections.
- Added a **Known bugs** list.
- Updated **Changes since the last version** to reflect these additions.