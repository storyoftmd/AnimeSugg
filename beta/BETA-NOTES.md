# AnimeScout beta: round 2 (2 Dec 2026)

**Beta link:** https://storyoftmd.github.io/AnimeSugg/beta/ (hard refresh: Ctrl/Cmd + Shift + R)
**Live site:** https://storyoftmd.github.io/AnimeSugg/ already has round 1 (theme switch, feedback link, faster home, phone fixes, 5 power systems). This round is beta-only until you say "ship it".

## What's new

### 1. Shareable searches
- Sort, decade, length, "Airing now", "First seasons only" and a new **minimum score** filter (70%+ to 85%+) now live in the link.
- Example: `#/genre/Action?sort=top&decade=2020&score=80`. It opens exactly that search.
- New **Share this search** button: phones get the share sheet, computers copy the link.
- Genre chips keep your filters when you add or remove a genre.

### 2. Power systems: deeper but not overloaded
- **33 systems with 674 entries** (up from about 200). Big expansions:
  - Stands: 54, across Parts 3–8
  - Quirks: 55
  - Naruto jutsu + Tailed Beasts: 52
  - Bleach Zanpakutō + Espada: 48
  - Devil Fruits: 41
  - Jujutsu Kaisen: 37
  - Hunter x Hunter Nen: 35
  - Demon Slayer Blood Demon Arts: 32
  - Black Clover, Fairy Tail: more spells each
- **New systems:** Hell's Paradise (Tao), Blue Lock (egoist weapons), Sakamoto Days (hitmen).
- Solo Leveling and Frieren already had pages, so they got big expansions instead of duplicates:
  - Solo Leveling: shadow army, Gates, Monarchs (spoiler-blurred)
  - Frieren: spells and demons
- Each section shows **4 entries** plus a **"Show all N"** button.
- Each power page has a **search box**, e.g. type "giorno" on the Stands page.
- The Power systems hub searches **every** power at once.
- The **main search bar** suggests individual powers. Typing "Killer Queen" or "Rasengan" jumps straight to that card, which is highlighted.
- Spoiler entries only appear in suggestions if you type (nearly) their whole name. On the page they stay blurred until tapped.
- Character pictures now load only for the cards you can see, which saves AniList requests.

### 3. Import from AniList by username
- On **Import a list**. Type a username or paste the profile link.
- It brings in watching, completed, planned and dropped shows with episode progress. Paused and rewatching shows come in as Watching.
- If shows are already in your watchlist, you choose to keep your AnimeScout status or update from AniList.
- Clear messages for private lists and unknown usernames.

### 4. AnimeScout Wrapped (yearly + monthly)
- `#/wrapped` shows the year: episodes, hours, shows completed, longest day streak, anime personality, top genres, most-watched shows, everything finished, busiest month and top studio.
- Tap any month in the bar chart for that **monthly recap**, including "vs last month".
- **Download image**: a 1080×1350 share card (phone share sheet on mobile) and **Copy summary**.
- A home-page card shows "Your 2026 in anime" in Dec/Jan, and "Your <month> recap" in the first 10 days of other months.
- Links in the footer and on My stats.
- How it counts: the site now keeps a small activity log in a **new** storage key, `animescout.log.v1`. Each +1 tap and each status change is saved with its date.
  - AniList imports use your real finished dates.
  - File or paste imports of completed shows are kept out of the current month.
  - Activity from before the log existed is estimated from when each show was last updated, and the page says so.
- Existing storage keys and formats are unchanged, so the live site still reads everything.

## Tested (headless Chrome, mocked AniList data)
- All routes plus the new ones, at 390×844 and 360×740 (dark) and 1280×800 (light). No page errors, and no sideways scrolling on any page.
  - New routes: `#/wrapped`, `#/wrapped/2026/3`, `#/powers/stands/killer-queen`, `#/powers/tao`, `/weapons`, `/hitmen`, filter links, `#/search/...`.
- Filter link → filters restored; changing a filter updates the link.
- Deep link highlights the right card; page search, "Show all" and hub search all work.
- AniList import: preview counts, private-list message, saving (11 shows, statuses and progress correct).
- +1 taps are logged and merged per day. Wrapped totals and the downloaded image look right.

## Please check yourself
- **AniList import with your real username.** Only tested with mock data, since my workspace can't reach AniList.
- **Character pictures on the new and expanded power entries.** If one shows initials, the AniList name spelling differs; tell me which.
  - Most likely: Solo Leveling Korean names (e.g. "Sung Jinwoo" vs "Jinwoo Sung"), Hell's Paradise long vowels, and Sakamoto Days Order members.
- A few facts the writers flagged to double-check:
  - Blue Lock: Isagi starting at rank 299
  - Solo Leveling: Woo Jinchul's rank
  - Hell's Paradise: Tensen core weakness
- Wrapped will look thin at first for people who never tracked episodes. It fills in as they tap +1 or import from AniList.

**Say "ship it" and I'll move this to the live site.**

## Round 5 (9 Dec 2026): nine crew ideas, beta only

Hard refresh the beta, then try:
1. **Screen-reader announcements (#62)**: page changes, search counts, trivia answers, watchlist add/remove and achievements are announced.
2. **Streak shields (#63)**: play 3 different daily games in a week to earn a shield (max 2). A shield saves one missed trivia day. Count shown on the trivia result page.
3. **Accent themes (#64)**: footer buttons Teal, Sakura, Ocean, Amber, Ice. Remembered on this device.
4. **Today in anime (#66)**: Home card for premieres and birthdays within the next 6 days. Dates are from memory and need checking against a named source before this goes live.
5. **Preconnect (#67)**: faster first covers.
6. **Sound effects (#68)**: footer toggle, off by default, tiny synthesized beeps (trivia, wins).
7. **Empty-search count (#69)**: one anonymous `search-empty` event, no query text (live site only).
8. **Welcome tip (#70)**: three-step dismissible tip on the first visit.

Not in beta: #65 (screenshot baselines) adds files outside `beta/`, so it waits for the owner.

## Backdrop themes (9 Dec 2026)
Footer, "Background": Default, Paper, Midnight, Forest, Sunset, Neon. Each changes the page background (light and dark) and gives the cards its own shading: soft brown, blue glow, green, warm orange glow, purple neon. Works together with the accent colours and is remembered on this device.
