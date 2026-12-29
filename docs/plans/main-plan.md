# Main Plan

This file holds the rules and decisions of the website that the code does not show by itself: why something is the way it is, what must not be done, and what is still left to do.

It does not describe how a page looks. Layout, spacing, sizes, class names and texts are in the code, and the code is the source of truth for them. Open ideas live in `../drafts/initial-plan.md`.

## What is left

- Vercel preview, the "Check after the first deploy" list and Lighthouse, see "Cache and loading".
- Launch: `www.pinkkila.com` is moved from CloudFront to Vercel.

## Working rules

- Before code that uses a Next.js API is written, the matching guide in `node_modules/next/dist/docs/` is read, because this Next.js version differs from older ones.
- A change is done when `pnpm lint`, `pnpm typecheck` and `pnpm build` pass and the result has been looked at in the browser.
- This file is changed only when a rule or decision in it changes or a new one is made. A change to the look of one page is not written here.

## Colors

The look is a violet neon sign in a dark room. It replaced a flat shocking pink, which was too loud as a fill color.

- **One mode, and it is dark.** There is no light mode and no theme switch. A glow needs a dark surface behind it.
- The class `dark` stays on `<html>`, because shadcn components use `dark:` utilities.
- The colors are tokens in `app/globals.css` with shadcn's names. Components use only the tokens, never raw color values.
- The background is midnight violet `#080819`. The glow color is violet `#c58bff`, the token `--brand`.
- There is no pink, although the name suggests it. Pink was tried as the glow color and in the logo, and the violet was chosen because it is calmer and gives the page more depth.

**The glow color is light, not paint.** It is never a flat fill.

**The glow is used for:**
- The logo, at full strength. It is the brightest thing on every page.
- The name on Home, subtly.
- The main button, which is a lit outline and not a filled shape. At most one per view.
- Small lit details: the current page in the navigation, the dots of the timeline, the keyboard focus ring.

**The glow is not used for:**
- Body text, headings other than the name on Home, or links.
- Cards. A card has a faint tint of the glow color, but it does not glow.
- More than one button in the same view. Other buttons are `outline`, `secondary` or `ghost`.

**Text rules:**
- Text that glows is white. The color is only in the glow around it.
- Links are a pale tint of the glow color (`text-link`) with a colored underline. A link is never the full glow color.
- Secondary text is `text-muted-foreground` (zinc-400) and never darker.
- The role line on Home is grey, so the name above it leads.

**Motion:**
- Two things move. The outer bloom of the logo dims and comes back in six seconds, without flicker. The lit line under the current page in the header slides to the new link when the page changes.
- With `prefers-reduced-motion` the logo is still and the line jumps.

**The drafts** that led to this look are `neon-brand-drafts.html`, `neon-brand-drafts-2.html` and `neon-brand-drafts-3.html` in `docs/drafts/`, which is not in git. They are kept.

## Fonts

- **Lato is the only typeface for text.** Three weights are loaded: 400, 700 and 900. No italics. The logo has its own font, see "Logo".
- Only `font-normal`, `font-bold` and `font-black` are used. Lato has no 500 or 600, so `font-medium` and `font-semibold` are never used.
- Emphasis inside text is bold, not italic.
- Geist Mono is for code only and is not preloaded.
- Fonts are self-hosted through `next/font/google`, so the browser makes no request to Google.
- The generic fallback fonts are listed in `app/globals.css` and not in the `fallback` option of `Lato()`. With that option set, `next/font` does not generate the size-adjusted fallback font.

**A new shadcn component** comes with `font-medium` and often `text-xs`. Both are changed in the component's own file: `font-medium` to `font-bold` or `font-normal`, `text-xs` to `text-sm`.

**Sizes:**

| Role | Classes |
| --- | --- |
| Hero title | `text-4xl md:text-6xl font-black tracking-tight` |
| Page title (`h1`) | `text-3xl md:text-4xl font-black tracking-tight` |
| Section heading (`h2`) | `text-2xl font-bold` |
| Sub heading (`h3`) | `text-xl font-bold` |
| Long text | `text-base md:text-lg leading-relaxed` |
| Navigation and UI text | `text-base` |
| Secondary text: dates, labels, captions, badges | `text-sm`, or `text-sm md:text-base` for a sentence |

- The smallest text on the site is 14 px (`text-sm`). `text-xs` is not used.
- Long text is at most about 65 characters wide.

## Header and footer

- Both are in the root layout. The navigation items and the social links come from `lib/navigation.ts`, which the header, the mobile menu and the footer all read.
- The header is sticky and always 72 px tall (`--header-height`), so nothing moves when it changes look. Below 768 px it is the mobile header with the menu button.
- The mobile menu is the shadcn `Drawer`, opening from the right. It was chosen because it can be closed with a swipe. `<body>` has `position: relative`, which the drawer overlay needs on iOS Safari.
- The year in the footer is never hard-coded, see "Footer year".
- The header and footer are server components. Only the current-page marking, the scrolled state, the mobile menu, the footer year and the links to the pages are client components.
- A header, menu or footer link to the page that is already open scrolls to the top. Next.js would keep the scroll position, so the click would do nothing. These links are the client component `TopLink`.

**Accessibility rules for the whole site:**
- The first focusable element on every page is the "Skip to content" link.
- Every link and button shows the lit focus outline. It is one rule in `app/globals.css`.
- Every link and button has a hit area of at least 44 × 44 px.
- External links have `target="_blank"` and `rel="noopener noreferrer"`.
- An icon without text needs an `aria-label` on its link.

## Pages

### Site-wide

- The site is in English only.
- The name is written "Petteri Pinkkilä", with ä. The brand and logo are "pinkkila".
- No portrait photo and no CV download.
- Page content, the header and the footer share one width and side padding, the utility `page-container`. The space above and below a page is the utility `page-padding`.
- There are no boxes around text. A card is used only for a project, and it is always a link.
- A badge means "tech used in this project". It is used on project cards and project pages and nowhere else.
- A shadcn component is used wherever one fits. It is changed in its own file under `components/ui/`, not by overriding its styles where it is used.
- A button that is a link is an `<a>` or `<Link>` with the classes from `buttonVariants`. A link is not rendered through `Button`, because Base UI would give it the role "button".

### Metadata

- Every page gets its title, description, canonical address and link preview fields from `pageMetadata` in `lib/metadata.ts`.
- A description is one or two sentences and at most 160 characters. The descriptions of Home, Projects and About contain the name "Petteri Pinkkilä".
- The canonical address is always on `www.pinkkila.com`, so search engines do not list a Vercel address.
- The sitemap has no dates, because reading the time would make it change on every build.

### Home

- A short page, not a long scroller: the hero and three selected projects (selected three project section might change or removed).

### Projects

- The Projects page has two groups: "Projects" and "Coursework".
- Every project has its own page with the same template. There is no dialog, because a page has an address that can be shared and put in the CV.
- All projects are typed data in `lib/projects.ts`. There is no MDX. The texts are written and reviewed in `docs/content/projects-text.md`, which also has the rules for them, and copied to the data file.
- The order of the projects in the data file is the order on the Projects page and of the previous and next links.
- The order of a project's tech list matters: the first three are shown on its card.

**Project card:**
- The cover is inside the padding of the card, so every card starts with the same frame whatever its cover shows.
- The tech badges are always one row and there is no "+N" badge. A badge that does not fit is hidden as a whole. A second row was considered and left out, because it makes the card look messy.
- So the third badge is not shown everywhere. A wide set of badges loses it on narrow cards: in windows from 1024 to about 1150 px wide, where three cards are side by side at their narrowest, and on small phones, about 360 px wide and narrower. The first two badges of a project are the ones every visitor sees.
- The whole card is one link. The link is on the title and is stretched over the card, so a screen reader reads only the title.
- A project with a live demo has a "Live demo" marker on its cover. It is on the cover so that it takes no height from the card. It is the one exception to "no boxes around text", and it is not a badge.

### About

- The sections are the intro, "My path", "Skills" and "Education".
- The texts come from `docs/bio/bio-text.md` and `docs/cv/cv-text.md`. Both folders are kept out of git.
- The "My path" stories are used exactly as written in the bio text. Nothing is added to them.
- Skills are plain text in groups, not badges.
- Education entries are plain text, not cards, and have no timeline line, so the section does not look like a second "My path".
- The short text of the Haaga-Helia entry is written for the site and is shorter than the CV. It tells the topic of the thesis and not its title, because the thesis has only a Finnish title.

## Project images

**Cover image:**
- Every project has exactly one cover, `assets/projects/<slug>/cover.png`. It is used on the card and at the top of the project page.
- Every cover is 16:9 and 2560 × 1440 px. 1600 × 900 px is the minimum.
- No cover is cropped to 16:9, because cropping cuts off different parts of each image. A picture with another shape is remade, or placed on a 16:9 canvas.
- If an app has a dark theme, the cover is taken in the dark theme.
- Two covers are light: `substitute-scheduling`, because the app has no dark theme, and `ci-cd-pipeline-aws`, because the dark version changed the AWS icons and was harder to read. A light cover is used only for a reason like these.

**How each kind of cover is made:**

| Kind | How |
| --- | --- |
| Web app screenshot | Browser viewport 1280 × 720 at 2× pixel density. In Chrome DevTools: device toolbar, "Responsive", 1280 × 720, DPR 2, "Capture screenshot". |
| Web app that does not fit 1280 × 720 | "Capture full size screenshot" of the whole page. The picture is scaled down to 1440 px high and centered on a 2560 × 1440 canvas in the app's background color. |
| Diagram drawn for the site | Dark, on a 16:9 canvas in the site's background color. |
| Diagram that already exists | It keeps its own colors and background and is placed on a 16:9 canvas of that background color without scaling. |
| Code, terminal or JSON output | The real text, set in Geist Mono on a dark panel with a large font and few lines. A helper page draws it, and the page is captured like a web app screenshot. If lines are left out, the picture says "excerpt". |
| Phone app | Two or three full phone screens side by side on a 16:9 dark canvas. |

- The helper pages are in `docs/covers/`, one for each of the covers `bff-pattern`, `room-reservation-api`, `configuration-management`, `linux-servers`, `penetration-testing` and `network-attacks`. Each page starts with a comment that tells how to capture it and where its text comes from.
- The other covers were made from existing pictures. The original pictures are in `docs/drafts/`, which is not in git.

**More screenshots on a project page:**
- They can have any ratio and are shown one below the other at full width. No pictures are placed side by side.
- Phone screens are combined into one picture, so that a tall phone screenshot is never shown alone at full width.

**Video:**
- No project has a video yet, so it is not built. When one is added it is 16:9, uses the cover as its poster, has visible controls and `preload="none"`.

## Cache and loading

### Decisions

- **The site is hosted on Vercel.** Every push to `main` deploys the site, and every other branch gets a preview address.
- **Every page is static.** No page reads anything when a visitor requests it.
- **There are no page skeletons**, no `loading.tsx` files and no spinners. Every page is a ready-made file and is downloaded before the visitor clicks its link, so a skeleton would almost never be shown.
- **There are no third-party scripts:** no analytics, trackers or embeds.
- The live demos `dev.pinkkila.com` and `shift-cover.pinkkila.com` stay on AWS and are not affected by the launch.

### Static pages

- Cache Components is on. A page that reads request-time data outside a `Suspense` boundary fails the build, so a page cannot become dynamic by accident.
- These are not used anywhere: `cookies()`, `headers()`, `connection()`, `searchParams`, uncached `fetch`, route handlers and server actions.
- Reading the current time counts as request-time data. The only place that needs it is the footer year.

### Prefetching

- All internal links are `next/link`. External links are plain `<a>` elements.
- **Links to Home, Projects and About** leave the `prefetch` prop at its default, which downloads the whole page.
- **Every link to a project page has `prefetch={true}`.** With Partial Prefetching the default prefetch is only the part of a route that all its addresses share, and a project page has no such part. Measured with 0.8 s of added network delay: 0.86 s to the page without `prefetch={true}`, 0.04 s with it.
- **`app/projects/[slug]/page.tsx` has `export const instant = false`.** It tells Next.js that the page has no shared part to show first, and it removes a development warning. A `<Suspense>` placeholder is not used instead, because it would put the placeholder into the HTML of every project page.
- Prefetching works only in a production build. It is tested with `pnpm build` and `pnpm start`, or on a Vercel preview.

### Loading states

- Every project image shows a blurred preview of itself until it has loaded.
- If a page has not appeared about 150 ms after a click, the clicked link or card starts a subtle pulse. `components/link-pending.tsx` goes inside an internal link for this, and the pulse is a rule in `app/globals.css`. The logo links do not have it.

### Images

- Every image has a `sizes` value that matches how wide it is shown, so a phone does not download the 2560 px file.
- The cover on a project page and the first row of cards on the Projects page load eagerly. Everything else is lazy.
- `priority` is deprecated in this Next.js version and is not used. `loading="eager"` is used instead.
- No custom `Cache-Control` headers are added and `images.minimumCacheTTL` is left at its default.

### Footer year

- The year is produced by a cached function on the server (`"use cache"`) with the cache lifetime `max`, and a small client component corrects it in the browser if the year has changed.
- Because of the cache lifetime the build output shows "Revalidate 30d" and "Expire 1y" for every page. The pages are still static.

### Build output

- All eleven project pages are listed as static. The extra line `/projects/[slug]` with the mark "Partial Prerender" is the route for addresses that are not a project.
- An address that is not a project answers with status 200 and a `noindex` tag on the first request and with 404 after that. This is how Next.js works when Cache Components is on.

### Performance target

- Lighthouse on mobile: 95 or higher in Performance, Accessibility, Best Practices and SEO, on Home, Projects, a project page and About.
- It is measured on a Vercel preview, not on the development server.

### Check after the first deploy

1. The build output lists every route as static.
2. In the browser's network panel, clicking a link makes no new page request. This is checked for a navigation link and for a project card.
3. Files under `/_next/static/` have `cache-control: public, max-age=31536000, immutable`.
4. Project images are delivered as AVIF or WebP and at a size close to their shown size.
5. Lighthouse on mobile meets the target.

## Logo

- The logo is the word "pinkkila" in Tilt Neon, lowercase, with a letter spacing of 0.05em: white letters with the violet glow at full strength.
- The logo is real text in `components/logo.tsx`, not an image, because the glow is a text shadow.
- The font file `assets/fonts/tilt-neon-logo.woff2` has only the six letters of the word and is about 1 kB. It is loaded in the root layout, so it is preloaded on every page, with `display: "block"`, so the logo never shows in another font first.
- Tilt Neon is used only for the logo and the favicon. All other text is Lato. Its license is next to the font file.
- The glow of the logo is a little dimmed, and gets its full brightness while the logo link is hovered or has keyboard focus.
- The glow is drawn with copies of the text below the letters. Only their opacity changes, in the pulse and in the dimming, which the browser does without drawing the glow again.
- The favicon is a violet rounded square with a dark "p" in Tilt Neon, drawn as a path. The letter is thickened with a stroke, because the tube is too thin for a 16 px icon.
- The Apple icon is a full violet square without rounded corners and without transparency. iOS rounds the corners itself and shows transparent areas as black.

**Link preview image:**
- One image is used for every page: the lit logo, the name and the role on the background color, 1200 × 630 px.
- It is `public/opengraph-image.png`, and `lib/metadata.ts` names it for every page. It is not in `app/` as `opengraph-image.png`: Next.js adds an image from there only to the pages of the same folder level, and a page that sets its own link preview texts loses it.
- The font file, the favicon and the link preview image were made with one-off scripts that are not kept. The font file was cut from the Tilt Neon variable font in the Google Fonts repository with fonttools.
