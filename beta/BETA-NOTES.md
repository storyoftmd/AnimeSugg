# AnimeScout beta — overnight changes (2 Dec 2026)

**Beta link:** https://storyoftmd.github.io/AnimeSugg/beta/
**Live site (unchanged):** https://storyoftmd.github.io/AnimeSugg/

## How to review
1. Open the beta link and **hard refresh** (Ctrl/Cmd + Shift + R on a computer; on a phone, pull to refresh once or twice).
2. Your watchlist, lists, game streak, achievements and tier list show up in the beta too. Both sites read the same browser storage. The beta doesn't change how anything is saved, so the live site still reads it all fine.
3. A purple banner in the bottom-left marks the beta. Tap × to hide it.

Only files inside `beta/` were added. None of the root-level live files were changed.

## What changed

### 1. Light/dark switch
- New round button in the header. It cycles **Auto → Light → Dark**, and the icon shows the current mode.
- It is remembered in the new key `animescout.theme.v1`. Auto deletes the key, so Auto is the default.
- The theme is applied before the page draws, so you don't get a flash of the wrong colours. The browser bar colour (`theme-color`) follows it too.

### 2. Feedback link
- "Report a problem / suggest a feature" is in the footer and at the bottom of the Play page. It opens https://github.com/storyoftmd/AnimeSugg/issues/new in a new tab.
- Visitors need a GitHub account to post there. If that's a barrier, a free Google Form link could replace it (it's one URL in two places).

### 3. Speed: fewer AniList requests on the home page
- On load, the home page used to fire about 7–9 requests (genres, browse grid, spotlight, anime of the day, birthdays, up to 3 "For you" rows, airing info). Now it sends only **3** on a first visit (spotlight, genres, airing info for Continue watching) and 2 after that.
- Anime of the day, Birthdays, the "For you" rows and the big "Browse all anime" grid at the bottom now load when you scroll near them, the same way mood rows and Free to watch already did. The request throttle in `gql()` is unchanged.
- The genre list is kept in `sessionStorage` for the tab, so reloading doesn't fetch it again.
- Lazy images now also decode in the background (`decoding="async"`). Posters already had fixed aspect ratios, so nothing jumps around while loading.

### 4. Phone polish (checked at 390×844 and 360×740)
- **Header:** at 360px wide, "Watchlist" used to wrap onto its own line, so the header took up about a third of the screen. On narrow phones it now shows just the heart and count (screen readers still hear "My watchlist"). The theme button sits on the same row.
- **Show page bug:** opening a show on a phone used to jump you straight down to the Seasons row. That came from `scrollIntoView` on the current season. The rail now scrolls sideways only.
- **Sideways scrolling, fixed:**
  - Show page: the hidden "Add to list" / "Add to calendar" pop-ups and the long "Full watch-order guide" link made the page wider than the screen.
  - Power-system pages: the section jump bar made the page wider than the screen.
  - Every route now has page width = screen width at both phone sizes.
- **Tap targets raised to 40px or more:** section nav links, footer links, spotlight genre chips, spotlight dots on touch screens, "+1 ep", episode ticks and the power-page jump links.
- Pop-up menus now move back on screen if they would open off the right edge.

### 5. Accessibility
- Pop-up menus (Add to list, Add to calendar) close with **Escape** or a click outside. Focus goes back to the button. The trailer modal and the search box already closed with Escape. Search boxes with suggestion lists (versus, tier list, list add, daily game) now clear their suggestions on Escape.
- Added labels to the import text box, the tier-list search, the "Add a list" picker and the import match pickers.
- Duplicate poster links next to a title link (Top 100, schedule, list items, watch order, anime of the day) are skipped by keyboard and screen readers, so each show is announced once. They can still be tapped.
- Small red text (See all, kickers, link buttons, footer feedback link) uses a deeper red in light mode, about 5.6:1 contrast instead of about 3.4:1. Dark mode is unchanged.
- Focus outlines were already present (`:focus-visible`) and are kept.

### 6. Five new power systems (now 30 in total)
| Key | Franchise |
|---|---|
| `combat-power` | Kaiju No. 8: combat power %, kaiju fortitude, Defense Force ranks |
| `skills` | That Time I Got Reincarnated as a Slime: skill grades, Great Sage/Predator, naming, demon lords |
| `magic-ranks` | Mushoku Tensei: seven ranks Beginner→God, three sword styles, Eye of Foresight |
| `yokai-psychics` | Dandadan: psychokinesis, mediums, yokai curses |
| `tier-magic` | Overlord: 1st–10th tier and Super-Tier, Nazarick, martial arts and talents |

All are written in our own words. Big reveals are marked as spoilers: Raphael, Beelzebub, Rimuru becoming a true demon lord, the Numbers weapons and the Evil Eye. Where I wasn't sure of exact numbers (for example, most officers' combat-power percentages), I left them out.

### Beta-only settings
- `GOATCOUNTER = ''`, so beta visits don't count in your stats.
- `<meta name="robots" content="noindex">` and a canonical link to the live site, so Google doesn't list the beta as a duplicate.
- `beta/sw.js` uses cache `animescout-beta-1`. It only clears old `animescout-beta*` caches. The original worker deletes every cache except its own, so an unchanged copy would have wiped the live site's offline cache.
- The beta manifest is named "AnimeScout Beta", so installing it can't be mistaken for the real app.

## What I tested
- Headless Chrome with mocked AniList responses (no live API is reachable from my workspace) and the real Dela Gothic One / Zen Kaku Gothic New fonts.
- Routes checked: `#/`, `#/anime/<id>`, `#/play`, `#/guess`, `#/wheel`, `#/tiers`, `#/whoami`, `#/powers`, `#/powers/<key>` (including all 5 new ones), `#/lists`, `#/import`, `#/watchlist`, `#/stats`, `#/achievements`, `#/season`, `#/schedule`, `#/top`, `#/free`, `#/quiz`, `#/vs/0/0`.
- Each route was checked at 390×844 and 360×740 in dark mode, and at 360×740 and 1280×800 in light mode.
- Results: no page errors, and page width equals screen width on every phone check. I looked at the screenshots.
- Theme switch: Auto → Light → Dark → Auto, kept across reloads, and Light overrides a dark device setting.
- Escape closes the Add-to-list menu.

## Please check yourself
- How the new power-system pages read to you as a fan, and whether character pictures load. Some names (e.g. "Turbo Granny", "Jin Enjoji", "Soshiro Hoshina") may be spelled differently on AniList. If one shows initials instead of a picture, tell me and I'll adjust the name.
- Real-device feel on your phone, especially the header and the bottom banner.
- The home page with real data. With fewer upfront requests, the first screen should fill faster.

## Skipped / not done
- Nothing from the list was skipped.
- I didn't add per-request caching across reloads beyond the genre list, to avoid stale data.

**Say "ship it" and I'll move the beta to the live site.**
