# LUCKY SLOTS BUNDLE

Three play-credit slot machines in one bundle. Open `index.html` in any browser and use the tabs at the top to move between them.

- **Lucky Slots** — `index.html` — three reels, weighted symbols in the open, bets 1/5/10/25, cherry pair pays, three 7s pays 250x.
- **Five Alive** — `five.html` — 5 reels, 5 paylines, progressive jackpot; diagonal and peak paylines.
- **Coolcentilian** — `seven.html` — 7 reels, 7 paylines, progressive jackpot; rows, diagonals and zigzags.

Play credits only — no real money, ever. Sounds are generated in the browser; there are no external audio files.

## Bundle tools

- **Sound ON / Sound OFF** — one master switch. OFF silences all sound, including a sound already playing, and the choice is remembered.
- **Diagnostic** — shows the current build, credits, bet, jackpot, sound setting, storage status, saved memory, cookie choice and viewport, and carries the **Run full test** button.
- **Full test** — checks the live payout cases, exact return, exact progressive odds, win/loss split, RNG weight fairness, storage, sound API, and controls on each machine.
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
  - FIVE ALIVE and COOLCENTILIAN final balance pass (AI Ricky build):
    paytables and scatter weights retuned after Sunny's note so the
    pots no longer rain and the line pays do not run above 100%.
    Exact return at the 1-credit bet: Five Alive 95.37% and
    Coolcentilian 95.45%. Measured win/loss: Five Alive about 22.6%
    wins / 77.4% losses; Coolcentilian about 28.6% wins / 71.4%
    losses. Progressive hit odds: Five Alive about 1 in 123,000,
    Coolcentilian about 1 in 86,000. Lucky Slots stays unchanged at
    exactly 97.00% return (about 11.7% wins / 88.3% losses). Play
    credits only. Sunny's original 60,000-spin measurement of the
    pre-tune weights was about every 205 and 309 spins, paying near
    2,500% return.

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

FINAL BALANCE PASS, AI RICKY, Dec 29, 2026:
  - After Sunny's re-test, the Five Alive and Coolcentilian
    paytables were lowered to stop Coolcentilian's line pays from
    running above 100%. Exact return is now Five Alive 95.37% and
    Coolcentilian 95.45% at the 1-credit bet, with win/loss splits
    of about 22.6%/77.4% and 28.6%/71.4%. The full test in each
    machine reports these exact figures and rechecks the live
    evaluator, RNG weights, storage, sound API and controls.

FIXED BUILD, RE-TESTED BY SUNNY, Dec 29, 2026 (200,000 spins of
each machine's own code):
  - FIVE ALIVE: 92.9% total return; line pays 86.4%; progressive
    jackpot 2 hits in 200,000 spins.
  - COOLCENTILIAN: line pays 80.3% — the open knob from the
    last report is FIXED (was about 145%). Total return in this
    sample 100.1%, and the record says why: 4 jackpots hit in
    the sample against about 2 expected at her rate, each
    paying 7,000+. That is jackpot luck in the sample, not a
    paytable leak; the lines — the part that was broken — are
    sound. Diagnostics and verifier aboard; the machines carry
    the house integrity kit.
