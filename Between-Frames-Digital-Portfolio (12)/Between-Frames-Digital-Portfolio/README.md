# BETWEEN FRAMES — Digital Portfolio

**Project:** Between Frames
**Owner:** Peter Frellvynch Noel A. Miranda
**Program:** Bachelor of Science in Information Systems
**Year & Section:** BSIS 3 D
**Course:** GE Elect 3
**Assessment:** Final Summative Assessment · 2026
**Version:** v2.4 — Image sources added to References ("Image sources" group); v2.3 — Chapter images added (Darna, Alamat, RPG: Metanoia, Moira Dela Torre, Ed Sheeran, Panabo City Hall, Park, Seawall, Binulig Festival); Profile is a regular slide
**Last updated:** 2026-12-08

---

## 1. Project overview and purpose

Between Frames is a **single-page, single-screen academic digital portfolio** that behaves like an interactive presentation. It is not a multi-page or scrolling website. It presents three assessment chapters:

1. **Philippine popular culture in cartoons and animation**
2. **Singers and influence** (one Filipino performer, one foreign performer)
3. **Panabo City's experience economy** (Marxist and Functionalist perspectives)

The site is a frontend foundation. Chapter slides contain summaries and clearly marked placeholders. The required research and personal reflections have **not** been written yet (see section 13).

## 2. Personal and academic information

Confirmed by the owner and safe to display:

- **Name:** Peter Frellvynch Noel A. Miranda
- **Program:** Bachelor of Science in Information Systems
- **Year & Section:** BSIS 3 D
- **Course:** GE Elect 3
- **Academic year:** 2026
- **Project title:** BETWEEN FRAMES

Do **not** invent a biography, hobbies, skills, contact details, achievements, or any other personal facts. Add them only after Peter provides them.

## 3. Design concept

The design follows Peter's Canva wireframe (dark stage, arched top bar, large circles at the left/right edges, centered content, arched dock with fanned cards, dots and footer). Written requirements decide functionality.

Layout, top to bottom:

- **Arched black top bar** holding a **rounded (pill) navigation bar**: Home · Culture · Music · Panabo · Profile.
- **Two large concentric circles** at the left and right edges (decorative only, `aria-hidden`). Their dark centers gently follow the mouse.
- **Center stage**: the selected slide's title, short description and three slim content cards (no "Chapter One…" kicker lines and no "01 / A" card numbers — removed by owner to keep it less wordy; the chapter cards in the dock also have no numbers).
- **Arched dock** at the bottom holding **three rounded-square chapter cards** fanned along an arc, plus a half-round **hub** holding the three slide indicator dots (no arrow buttons).
- **Footer**: `GE ELECT 3 · DIGITAL PORTFOLIO` (left) and `© 2026` (right).

The center "light" behind the content shifts very subtly in tone per chapter (warm gray, violet gray, green gray). This is the only color used on the stage.

## 4. Visual design requirements (owner rules — do not break)

- **One page, one screen.** The page never scrolls. No scroll bar and **no scroll arrow / scroll cue** anywhere. (Scroll bars are hidden even in the rare internal overflow on very small phones.)
- **Everything black / dark charcoal.** No white fills or white sections anywhere, including the Profile page. Text is soft off-white only. The only exception: the portrait photo keeps its original white background (owner's choice).
- **Rounded navigation bar** (pill).
- **Rounded-square** cards, buttons and image frames. **No** circular or oval photos, no irregular masks. (The two background circles are decoration, not images.)
- **Slim** content cards. Avoid oversized, thick or cluttered cards.
- **Typography:** Manrope (display) and DM Sans (body) via Google Fonts, with system fallbacks.
- Smooth, restrained transitions. Reduced-motion is respected.
- Must look like a unique interactive portfolio, **not** a normal business website.

## 5. The three assessment sections

### Chapter 1 — Philippine popular culture in cartoons

"Filipino cartoons" means (a) cartoons animated in the Philippines, **or** (b) cartoons that Philippine television played and that became part of Filipino popular culture.

Peter mostly watched Cartoon Network. Cartoons he remembers: Adventure Time, Oggy and the Cockroaches, Teen Titans, We Bare Bears, Steven Universe, The Amazing World of Gumball. These are **remembered viewing examples, NOT confirmed Filipino productions.** Never present foreign cartoons as Filipino-made; distinguish production origin from local broadcast/popularity.

To research and verify per final selection: creator/studio/producer and origin; whether Filipino-made or foreign-but-popular locally; Filipino values/traditions/beliefs/social issues reflected; influence on children's attitudes; contribution to Philippine pop culture; Peter's own reflection.

### Chapter 2 — Singers and influence

Previously mentioned Filipino preferences: Moira Dela Torre, Ben&Ben. Foreign influences mentioned: YouTube creators / internet personalities, IShowSpeed (Speed), MrBeast. These are **starting points, not final selections**, and online creators are not automatically "foreign singers/performers."

Needs: one Filipino performer, one foreign performer, pictures (with proper credit/permission) and short backgrounds, foreign influences in the Filipino performer's work, messages/values of the foreign performer, and Peter's own explanation of how this shapes his philosophy, beliefs and aspirations. **Leave editable placeholders; never invent his reflections.**

### Chapter 3 — Panabo City's experience economy

Panabo City, Davao del Norte. Do **not** write a broad overview of every establishment. Choose **at least two** relevant local establishments, events, businesses or tourism activities, then cover: what it is and what it offers; contribution to local livelihoods/economy; who benefits and who controls resources; **Marxist** perspective; **Functionalist** perspective; comparison and Peter's personal critical assessment. **Research and verify everything; never invent businesses, statistics or economic claims.**

## 6. Navigation and interaction behavior

Slide numbers used in code: `0` = Home (cover), `1` = Culture, `2` = Music, `3` = Panabo.

| Control | Behavior |
|---|---|
| Reflections / References | Slides `4` and `5` of the same slideshow (nav pills + extra dots). Arrow keys/swipe cycle slides 1→6 (Profile included). The dock cards stay neutral on these two slides. |
| Home | Shows the cover slide (title, name, "select a frame"). All three cards sit at equal neutral size. |
| Culture / Music / Panabo | Selects that slide. |
| **Profile** | Slide `6` of the same slideshow — a normal page like the others (no pop-up). Portrait on the left, details on the right; stacks on phones. |
| Three chapter cards | Select a chapter. The selected card becomes **larger, raised and highlighted** (glow + light border); the other two become smaller and dimmer. |
| Previous / Next | No on-screen arrow buttons (removed by owner). Use the ← / → keys or swipe; they move through chapters 1→2→3 and wrap around. From Home, next goes to Culture, previous goes to Panabo. |
| Slide indicators (3 dots) | Jump to a chapter. The active dot stretches into a bar. None is active on Home. |
| Keyboard | ← / → move to the previous / next slide. |
| Touch swipe | Swipe left / right on phones and tablets to change chapter. |

**Profile slide content:** complete name ("Peter Frellvynch Noel" highlighted, "A. Miranda" in gray), portrait, program, year & section (shown as `3 - D`), course, academic year, and a labeled placeholder for more personal details.

## 7. Project folder structure

```text
Between-Frames-Digital-Portfolio/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    │   ├── peter-miranda-portrait.jpg          (the ORIGINAL supplied photo — untouched)
    │   ├── peter-miranda-portrait-black.jpg    (optional black-backdrop version — NOT used right now)
    │   ├── cartoons/   darna.jpg, alamat.jpg, rpg-metanoia.jpg
    │   ├── music/      moira-dela-torre.jpg, ed-sheeran.jpg
    │   └── panabo/     panabo-city-hall.jpg, panabo-park.jpg, panabo-seawall.jpg, binulig-festival.jpg
    └── icons/
        └── favicon.svg
```

## 8. Run the website locally

No build tools, packages or frameworks are needed.

- **Option A:** double-click `index.html` to open it in a modern browser.
- **Option B:** open the folder in VS Code and use the **Live Server** extension.

Google Fonts load when online; local fallback fonts are used offline.

## 9. How to edit the project

### HTML (`index.html`)
- Everything is inside `<div class="stage">`. The Profile is `<section data-slide="6">` after References.
- Each slide is a `<section class="slide" data-slide="N">` (N = 0–6). Edit titles, intros and content blocks inside each. (The three short intro cards under the Culture / Music / Panabo intros were removed in v2.2.) Placeholder text is wrapped in `<em class="ph">`.
- Chapter cards in the dock use `data-go="1|2|3"` and `data-slot="left|center|right"`. The small SVG inside each card is its icon.
- Keep the `data-go` and `data-slide` numbers in sync with the JavaScript.

### CSS (`css/style.css`)
- `:root` variables at the top: colors, `--card` (the size that drives the whole dock), `--top`, `--eye`.
- `.stage` + `.stage[data-chapter="N"]` — background and per-chapter light tint.
- `.eye` — side circles. `.topbar`, `.nav` — arched bar and pill nav.
- `.main`, `.slide`, `.title`, `.info-card` — center content.
- `.dock`, `.dock-arc`, `.chapter-card` (positions: `--bx`, `--by`, `--r`; selected: `.is-selected`; others: `.is-dim`), `.hub`, `.dot`.
- `.profile-layout`, `.portrait-frame`, `.details` — Profile slide.
- Breakpoints: 900px (tablet), 700px (phone), 700×700 (very small phones), 560px height (short laptops).

### JavaScript (`js/script.js`)
- `go(index)` is the single function that changes the slide and updates cards, dots and nav.
- `step(±1)` handles keyboard/swipe next-previous.
- Keyboard, swipe and pointer-parallax code is at the bottom. No libraries.

## 10. Add or replace images

- The Profile slide uses **`assets/images/peter-miranda-portrait.jpg`** — the owner's original photo with its white background, kept on purpose by owner request (the portrait is the one allowed white area).
- An optional black-backdrop version, `peter-miranda-portrait-black.jpg`, is included. To use it, change the `src` of the Profile `<img>`.
- To replace the portrait: add the new file to `assets/images/`, update the `src`, keep the `alt` text and the `.portrait-frame` wrapper (`object-fit: cover`; adjust `object-position` only if the face needs recentering).
- **Chapter images (v2.3):** all nine placeholders are now filled with the owner-supplied images, each with alt text. Crops are set in the "CHAPTER IMAGES" block at the end of `css/style.css` (`object-position`); Panabo photos use a 4:3 rounded frame because they are landscape. The Binulig Festival photo carries a visible "The Davao Reef" credit and the Darna cover a visible Mars Ravelo's Darna watermark; image credits are listed under References → Image sources. Still missing: the Panabo City Hall source, and original (non-Pinterest) sources and URLs for Ed Sheeran, Moira Dela Torre and Darna, plus URLs for the Facebook, Davao Reef and Wheree entries.
- For future chapter images use descriptive filenames, accurate `alt` text, rounded-square frames, and credit/verify usage rights. Never use stock or generated images as if they depict a real artist, cartoon, business or Peter's real experience.

## 11. GitHub Pages deployment

1. Unzip the project and open the `Between-Frames-Digital-Portfolio` folder.
2. Create a new GitHub repository (e.g. `between-frames-digital-portfolio`).
3. Upload the **contents** of the folder so that `index.html` is at the repository root.
4. Commit the files.
5. In the repository open **Settings → Pages**.
6. Under *Build and deployment*, choose **Deploy from a branch**.
7. Select branch `main` and folder `/ (root)`, then **Save**.
8. Wait a minute, then open the URL shown in Settings → Pages.

All paths are relative (`css/style.css`, `js/script.js`, `assets/...`), so the site works from a GitHub Pages sub-path.

## 12. Current implementation status

**Done (v2.0):**
- One-screen presentation based on the Canva wireframe: arched top bar, side circles, arched dock, hub, footer.
- Rounded pill navigation (Home, Culture, Music, Panabo, Profile).
- Home cover slide + three chapter slides with slim content cards (prompts/placeholders only).
- Three rounded-square chapter cards with larger/highlighted selected state and dimmed others.
- 3 slide indicators (no arrow buttons), keyboard arrows, touch swipe, smooth transitions.
- Profile page with portrait, name, program, year & section, course, academic year.
- No page scroll, no scroll bar, no scroll cue, no profile section below the page.
- Responsive desktop / tablet / phone layouts; reduced-motion support; relative paths.
- Verified in Chromium at 1134×647, 1440×900, 1366×600, 820×1180, 390×844 and 360×640.

**Known issues / limitations:**
- On very small phones (about 360×640) the chapter content area can scroll internally by a few dozen pixels (scroll bar hidden); on all larger screens everything fits without scrolling.
- Chapter card art is simple SVG icons — no cartoon, artist or Panabo photos are used yet.
- - Google Fonts need internet access (fallback fonts are used otherwise).
- `color-mix()` and `@property` are used (all current browsers). Older browsers lose the smooth tint transition but still work.

## 12b. Prompt 04 additions (v2.1)

- **Slide 4 — Personal Reflections and Insights:** three cards (Filipino Cartoons, Music and Cultural Influences, Panabo City) with Peter's reflections, word for word. Reflections are not repeated in the chapters and carry no citations.
- **Slide 5 — References:** one alphabetical APA 7 list (17 entries, every URL clickable). Same-author/same-year entries are lettered: `City Government of Panabo (n.d.-a/-b, 2025a/b)` and `OpenStax (2021a/b)`.
- **In-text citations** (`<span class="cite">`) added in the three chapters; each matches an entry in the list.
- **Source notes:** Panabo Park notes the source describes a *proposed* redevelopment; Panabo Seawall notes that no verified source was supplied (general/personal observation).
- Fix: hidden slides are now clipped (`.slides { overflow: clip }`) so a tall slide cannot add blank scroll space under a short one.
- Nav labels shorten on phones (Reflect / Refs).

## 12c. v2.2 changes

- **Removed** the three short intro cards (Animated worlds / Filipino performer / Local experiences, etc.) from the Culture, Music and Panabo slides.
- **Personal Reflections:** card paragraphs are now justified (`text-align: justify` with automatic hyphenation).
- **Profile:** the pop-up was removed. Profile is now slide `6` (nav pill + sixth dot), styled like the other slides. All modal HTML/CSS/JS and the Esc handler were deleted.

## 13. Remaining tasks and content placeholders

- Choose and verify Filipino cartoon / animation selections (creators, origin, cultural values, influence) and add them to Chapter 1.
- Choose one Filipino performer and one foreign performer; add verified backgrounds, images with credit, influences, messages, values.
- Choose at least two Panabo City experiences; verify facts; write Marxist, Functionalist, comparison.
- Peter writes his own reflections and critical assessment (placeholders marked `[Add your own …]`).
- Add any extra profile details only when Peter provides them.
- Decide how to show the finished research (e.g. richer per-chapter cards, a detail view per entry) **while keeping the one-screen slideshow concept.**
- Final check on the live GitHub Pages URL.

---

## CONTINUATION PROMPT FOR ANOTHER AI

You are continuing Peter Frellvynch Noel A. Miranda's existing academic digital portfolio project, **BETWEEN FRAMES** (BSIS 3 D, GE Elect 3, 2026). The repository holds a working single-page HTML5 / CSS3 / vanilla JavaScript website.

**First read this README completely. Then inspect `index.html`, `css/style.css`, `js/script.js` and the `assets/` folder before changing anything. Do not rebuild the project from scratch.** Preserve the established design and extend it.

**Non-negotiable design rules from the owner:**
- It stays a **one-page, one-screen slideshow-style portfolio.** The page must never scroll. Do **not** add a scroll bar, scroll arrow/cue, extra sections or extra pages. Do **not** add a profile section below the presentation.
- **Profile is a regular slide** inside the slideshow (changed from a pop-up in v2.2) — not a modal, drawer or new page.
- **Everything is black / dark charcoal.** No white backgrounds, panels or sections (including the Profile). The only exception is the portrait, which keeps its original white photo background by owner choice.
- The navigation bar is **rounded (pill)** and centered at the top inside the arched black bar: Home, Culture, Music, Panabo, Profile.
- Keep the Canva-wireframe layout: arched top bar, large side circles, centered title/description/cards, arched bottom dock with three rounded-square chapter cards (selected one larger and highlighted, others smaller and dimmer), slide indicator dots (the on-screen previous/next arrow buttons were deliberately removed — do not re-add), footer "GE ELECT 3 · DIGITAL PORTFOLIO" and "© 2026".
- Rounded-square cards and image frames only; no circular or oval photos or irregular masks. Content cards stay slim and uncluttered.
- Fonts: Manrope and DM Sans. Keep HTML/CSS/vanilla JS only — no frameworks or heavy dependencies; keep it easy for an Information Systems student to read and edit.
- Preserve working features: navigation, chapter cards, active highlighting, slide-indicator dots, keyboard arrows, touch swipe, responsive layouts, reduced-motion support, relative paths for GitHub Pages.

**Never invent** Peter's personal information, reflections, beliefs, experiences, or academic research. Use only the confirmed details in section 2. Where his own words are needed, leave a clearly marked editable placeholder or ask him.

**Content rules:**
- Chapter 1: the cartoons Peter remembers (Adventure Time, Oggy and the Cockroaches, Teen Titans, We Bare Bears, Steven Universe, The Amazing World of Gumball; mostly Cartoon Network) are **not confirmed Filipino productions.** "Filipino cartoons" means animated in the Philippines **or** played on Philippine TV and part of Filipino pop culture. Never misrepresent a foreign cartoon as Filipino-made; verify creators/producers and origins.
- Chapter 2: Moira Dela Torre and Ben&Ben are candidate Filipino artists; IShowSpeed and MrBeast are internet-creator influences, not automatically the required foreign singer/performer. Ask Peter to confirm his final two choices.
- Chapter 3: Panabo City, Davao del Norte; select at least two real establishments/events/businesses/tourism activities; research and verify names, services, livelihood/economic claims, ownership and who benefits; analyze with Marxist and Functionalist perspectives, compare, then ask Peter for his critical assessment. No invented businesses, statistics or economic claims.
- Separate verified, cited facts from interpretation and from Peter's own perspective. Credit sources and images.

**Working rules:** Update this README whenever you make significant design, behavior, content, asset or structure changes (including the version line, status and remaining tasks). After changes, test the JavaScript, all navigation controls, the Profile slide, the portrait loading, responsive layouts (desktop, tablet, phone) and relative paths. When asked for a packaged handoff, deliver the complete updated project as `Between-Frames-Digital-Portfolio.zip`, not snippets.
