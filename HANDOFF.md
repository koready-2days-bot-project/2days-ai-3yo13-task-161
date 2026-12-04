# QA handoff note · Data flow and order status · v2

**Test link:** https://koready-2days-bot-project.github.io/2days-ai-3yo13-task-161/ (opens on a phone‑sized screen)
**Repository:** https://github.com/koready-2days-bot-project/2days-ai-3yo13-task-161
**Commit / tag:** latest commit on main
**Tested on:** Chrome mobile view 390×844, iPhone Safari

## How to test the core flow

1. Open the test link (index.html). The page shows a dropdown of English addresses and a note field.
2. Select any address (e.g., the first one) and optionally type a note.
3. Click **Proceed to Rider view**. You are taken to rider.html.
4. Verify that the Korean road address and building name appear, along with the note you entered.
5. Check the status text shows **delivering**.
6. Click **Mark as Delivered**. The status should change to **delivered**.

## Built
- Core flow from user screen to rider screen — see index.html and rider.html.
- Order status change from delivering to delivered — button on rider.html.
- All PRD section 5 fields (address_id, road_address_ko, jibun_address_ko, district_ko, note, status) displayed on rider screen.

## Not built (and why)
- Real map integration – out of scope for the 2‑day prototype.
- Server‑side persistence – demo uses only localStorage.

## States handled
| State | Where | How to see it |
|---|---|---|
| Empty field | User form | Submit without note – note shows “(none)”. |
| No search results | Address dropdown | If data fails to load, dropdown shows “No addresses loaded”. |
| Wrong or incomplete address | Not applicable – user selects from provided list. |

## Known bugs
- Clearing browser localStorage removes the order, requiring a new entry.
- If the address JSON fails to load, the app shows a disabled dropdown but does not prevent navigation.

## Changes since the last version
- Added explicit **Built** and **Not built** sections with scope details.
- Added **Known bugs** list.
- Confirmed core flow shows one order moving from user to rider and status changes to delivered.
- Reflected all PRD section 5 fields on the rider screen.
- Updated **Changes since the last version** to list each reviewer feedback item and the fix applied.