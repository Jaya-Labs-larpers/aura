# Menu page: scroll recheck handover (2026-12-26)

Task: check `/menu` in Chrome DevTools while you scroll. Fix each issue that you find.

## Before you start

- Branch `redesign`. All menu work is **uncommitted**. Do not commit or push unless the user asks.
- Other Claude sessions have edited `MenuTabs.tsx` ("Category sidebar scroll sync"). Run `ListAgents` and re-read the file first. Only one session edits it at a time.
- A dev server runs on `http://localhost:3000`. Use it. Do not stop it.
- Read `AGENTS.md`. Read the Next.js guide in `node_modules/next/dist/docs/` before you write code.
- Chrome DevTools MCP failed earlier with "browser is already running" (profile lock). If it fails again, ask the user to close that browser. The fallback is claude-in-chrome.

## What the page must do

1. The layout has the title and Main Menu / Drink Menu tabs, a category list on the left, and a card grid on the right.
2. The page has one scroll. No inner scroll panel for the cards.
3. From 768px up, the category list stays pinned. It lets go when the **bottom of the last category name meets the bottom of the last photo** (user's words). Then both scroll up together.
4. The reservation card and footer come after the last card. They never cover cards.
5. Below 768px, the category list is a sticky bar across the top.
6. Items and prices are the live site's (`https://www.auracambodia.asia/menu`). Photos are placeholders. Do not change names, prices or descriptions.

## Files

| File | Content |
|---|---|
| `src/components/features/menu/MenuTabs.tsx` | Layout, tabs, pinning, `fit()` sets the list's bottom margin |
| `src/app/(home)/menu/page.tsx` | Menu, `ReserveCard`, `Footer` |
| `src/content/menu.json` | `menus`, `categories` |
| `public/_redirects` | `/menu/*` to `/menu` |
| `docs/reference/live-menu-wireframe.html` | Copy of the live page, for reference only |

`fit()` uses `PHOTO_INSET = 17` and `LETTER_INSET = 10`. Both are fixed pixel values.

## Checks

Run these at 1488x778, 1024x768, 1440x600 (short), 768x1024, and 390x844 (mobile, touch).

Scroll with the wheel from top to bottom in small steps. Do this for **all 9 categories**. Take a screenshot at the pin point, the release point and the page end.

- [ ] Release point: last name bottom and last photo bottom align (within 3px). Wait 2s for the card entrance animation before you measure.
- [ ] No jump or flicker when the list pins or lets go.
- [ ] Short categories (Soup, Sharing Platters, Signature Cocktails, Beer): no large blank area below the cards. The list does not jump.
- [ ] Drink Menu: not checked yet.
- [ ] Short viewport: the list does not clip or show its own scrollbar in a bad way.
- [ ] The pinned list does not go under the header. The title and tabs scroll away cleanly.
- [ ] "Show more" on a card in the last row: alignment updates.
- [ ] Resize across 768px in both directions: the list margin updates or clears.
- [ ] Click a category while deep in the page: the new category starts at its top.
- [ ] Click Main Menu / Drink Menu while deep in the page.
- [ ] Open `/menu#beer` and `/menu#dessert` directly. Also use the home page links to `/menu#main-course` and `/menu#signature-cocktails`.
- [ ] Mobile: the bar sticks under the header, the open category is in view, and the page has no sideways scroll. Not checked since the single-scroll change.
- [ ] Reduced motion on: scroll and category clicks still work.
- [ ] Console: no errors or hydration warnings.

## Finish

1. Run `npm run check`. Stop any `wrangler dev` first, because it locks `out/`. The build has not run since the single-scroll and alignment changes. Lint and typecheck passed (7 old warnings).
2. Report each issue: what you saw, the viewport, the fix.

## Open questions for the user (do not fix without an answer)

- Lamb Rack is listed twice in Main Course (same on the live site).
- "fiv e sashimi" typo in Aura Combo (same on the live site).
- Home page "Explore our Steak Menu" opens Main Course. "See Our Lunch Menu" opens `/menu`, which has no lunch section.
