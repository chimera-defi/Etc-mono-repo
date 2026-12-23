# Phantom "gn, 2026" recap: how the slideshow works

Notes for a Sealdrop wrapped deck. Observed on `gn2026.phantom.com` on 2026-12-22 with headless Chrome at 390x844 and 1280x800. No account's recap data is reproduced here.

Stack: Next.js App Router, React, Motion, CSS modules and a small haptics library. The deck is server-rendered; share cards are PNGs made on the server.

## Entry

1. An intro screen has one button, **Show me**. The first share image is preloaded behind it.
2. The button plays a short transition and opens the 13-slide deck.
3. `?slide=N` opens a slide directly, and the URL stays in sync as the viewer moves.
4. Mobile and desktop show the same slides and controls. Desktop puts the same narrow stage on a wider backdrop.

## Slides

One JSON object per user drives the deck. Each slide has `type`, its data, and `share: {stat, line}`, which feeds both the share card and the screen-reader text.

| # | Type | What it shows | Advance |
|---|------|---------------|---------|
| 1 | `welcome` | First trade of the year on a calendar sticker | 6 s |
| 2 | `peak` | Busiest day and longest streak | 6 s |
| 3 | `trades` | Total trades counter | 5 s |
| 4 | `daysActive` | Full-year activity heatmap | 5 s |
| 5 | `favorites` | Most-bought tokens on scratch cards | Waits: flip, then scratch |
| 6 | `leastFavorites` | Worst token on a scratch card | Waits: flip, then scratch |
| 7 | `sawComing` | A token sold before it fell | 7 s |
| 8 | `bestCalls` | Best trades | Waits: shake the ball |
| 9 | `worstCalls` | Worst trades | Waits: shake the ball |
| 10 | `archetype` | Trader type on a flip card | Waits: tap anywhere |
| 11 | `company` | Company-wide totals, "I'm one of them" | 7 s |
| 12 | `summary` | Totals, top tokens, best and worst | 9 s |
| 13 | `seeYouSoon` | Closing slide, not shareable | End |

The code also defines a 9 s `gotAway` slide that did not appear in the deck we saw.

## Timing and feedback

- Each passive slide has a fixed timer. Nothing is synced to music, and no audio was requested.
- Slides that ask for a gesture have no timer and wait for the viewer.
- Phones vibrate on taps, swipes and reveals.
- Reduced-motion mode slows the timers by 1.5x and turns off movement.

## Share card

- Every slide except the last has a server-made PNG in two sizes: Story (1080x1920) and X post (1080x1350).
- The share window previews the image and offers **Share** (the browser's share sheet, when it accepts files) and **Save**.
- The current and next Story images are prepared early, so the window opens without a wait.
- The page itself has a separate 1200x630 link preview.

## Controls

- Tap the left third to go back and the rest to go forward. Swipe also works.
- Hold for 250 ms to pause. Space pauses, and the arrow keys move.
- A thin bar shows progress and is hidden on slides that wait.
- A live region announces "Slide N of 13", and the reveal controls have labels.

## What to reuse for Sealdrop

1. Build 10 to 13 slides from one JSON object per user.
2. Design for a phone story first, then centre the same stage on desktop.
3. Time only the passive slides. Let reveal slides wait.
4. Make share images on the server in 9:16 and 4:5.
5. Use haptics and light motion instead of audio, with reduced-motion, keyboard and swipe support from the start.
6. Keep personal data out of the link. Phantom puts the username in the URL, which would be wrong for a private vault.
