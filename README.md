# LUCKY SLOTS BUNDLE

Three play-credit slot machines in one bundle. Open `index.html` in any browser and use the tabs at the top to move between them.

- **Lucky Slots** — `index.html` — three reels, weighted symbols in the open, bets 1/5/10/25, cherry pair pays, three 7s pays 250x.
- **Five Alive** — `five.html` — 5 reels, 5 paylines, progressive jackpot; diagonal and peak paylines.
- **Coolcentilian** — `seven.html` — 7 reels, 7 paylines, progressive jackpot; rows, diagonals and zigzags.

Play credits only — no real money, ever. Sounds are generated in the browser; there are no external audio files.

## Bundle tools

- **Sound ON / Sound OFF** — one master switch. OFF silences all sound, including a sound already playing, and the choice is remembered.
- **Diagnostic** — shows the current build, credits, bet, jackpot, sound setting, storage status, saved memory, cookie choice and viewport.
- **House papers** — the FCC receive-only notice, credits naming every maker, and the invitation-cookie choice.
- **Math check** (Lucky Slots) — re-runs the four payout test cases and a fresh 200,000-spin return-to-player sample against the untouched payout logic.

## Saved memory

Each machine keeps its credits, current bet and (for the progressive machines) jackpot in your browser's local storage. The cookie banner offers one first-party invitation cookie; accepting sets `lucky_slots_invite`, declining leaves it unset. Nothing is sent off your device.

## The Captain's verified source

The Captain's original single-file build remains untouched at `lucky-slots.html`.

TESTED BY SUNNY, Dec 29, 2026 (corrected the same day):
  - Payout tests exact: 250x, cherry pair 1x, dead spin 0, 8x.
  - Return to player EXACTLY 97.00% by full enumeration of every
    outcome. (Sunny's first figure, 98.63%, was a 200,000-spin
    simulation sample; the exact count replaces it.)
  - Randomness crypto-grade and unbiased.
  - The bundle's index.html machine is byte-identical in logic
    to the Captain's original: same weights, same paytable.
  - FIVE ALIVE and COOLCENTILIAN progressive tuning (AI Ricky build):
    scatter weights retuned after Sunny's note so the pots no longer
    rain. By full enumeration, the Five pot hits about 1 in 127,000
    spins and the Coolcentilian pot about 1 in 93,000. A 300,000-spin
    check of the new weights produced 4 Five jackpots (avg pot ~7,920)
    and 2 Coolcentilian jackpots (avg pot ~16,715); play credits only.
    Sunny's original 60,000-spin measurement of the pre-tune weights
    was about every 205 and 309 spins, paying near 2,500% return.

## House paperwork

- `CREDITS.txt`
- `FCC-NOTICE.txt`
- `COOKIE-CONSENT.txt`
- `invite-SAMPLE.cookie`
- `PROJECT-BRIEF.md`

"Minty Moe, by Richard Dale Medcoff Jr., AARPOTECH"

RETUNED BUILD, RE-TESTED BY SUNNY, Dec 29, 2026 (200,000 spins
of each machine's own code):
  - FIVE ALIVE (renamed by Sunny at the Captain's word; the
    machine first called Five Slot): return 96.2%, progressive
    jackpot 2 hits in 200,000 spins — rare and heavy, a real
    jackpot again.
  - COOLCENTILIAN: jackpot retuned the same way (2 in 200,000),
    but its LINE pays alone return about 145% — over a long
    session the player's credits only grow. The jackpot is
    fixed; the paytable knob is the builder's call. Sunny
    changed nothing but the name above.
