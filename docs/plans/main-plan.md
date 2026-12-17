# Main Plan

This is the decided plan for the website. Open ideas and questions live in `../drafts/initial-plan.md` and move here one section at a time once they are decided.

## Progress

| Step | Section | Status |
| --- | --- | --- |
| 1 | Colors | Decided |
| 2 | Fonts | Decided |
| 3 | Header and footer | Decided |
| 4 | Pages: Home, Projects, About | Decided |
| 5 | Cache and loading | Decided |
| 6 | Logo | Decided |

**Content that is ready:**

| Content | Where |
| --- | --- |
| Page titles, page descriptions and the not-found text | This plan, "Pages" |
| "My path" texts for the About page | `docs/bio/bio-text.md` |
| Intro, skills and education for the About page | `docs/cv/cv-text.md` |
| Texts of the ten projects | `docs/content/projects-text.md` |
| Covers and screenshots of the ten projects | `assets/projects/<slug>/` |

**Postponed:**
- Contact email in the footer. It is added once the address is chosen.

## Build order

The site is built in nine phases, in this order. There is no separate implementation plan: each phase follows the "Implementation" parts of the sections below.

| Phase | What is built | Sections | Status |
| --- | --- | --- | --- |
| 1 | Foundation: colors, fonts, `next.config.ts`, theming removed | Colors, Fonts, Cache and loading | Done |
| 2 | Logo, favicon, apple icon, GitHub and LinkedIn icons | Logo, Header and footer | Done |
| 3 | Layout shell: header, mobile menu, footer, skip link, footer year, `lib/navigation.ts` | Header and footer, Cache and loading | Done |
| 4 | Data: `lib/projects.ts`, `lib/about.ts` | Pages | Done |
| 5 | Project card, tech badge, Projects page, project page, pending pulse | Pages, Cache and loading | Done |
| 6 | Home | Pages | Done |
| 7 | About | Pages | Done |
| 8 | Not-found page, page metadata, link preview image, sitemap and robots file | Pages, Logo | Done |
| 9 | Vercel preview, "Check after the first deploy", Lighthouse | Cache and loading | |

After phase 5 the mobile menu was changed to the shadcn `Drawer`, and the tech badge and project card were changed to the shadcn `Badge` and `Card`.

**Rules for every phase:**
- Before code is written, the matching guide in `node_modules/next/dist/docs/` is read, because this Next.js version differs from older ones.
- A phase is done when `pnpm lint`, `pnpm typecheck` and `pnpm build` pass and the result has been looked at in the browser.
- Each phase is one commit.
- A decision made during a phase (for example spacing or the look of a badge) is written back to the section it belongs to.

## Colors

### Decisions

- **One mode, and it is dark.** There is no light mode and no theme switch.
- **Background is zinc-950 (`#09090b`)**, not pure black. It looks almost black but is softer to read long text on.
- **Neutrals are Tailwind/shadcn zinc.** No other neutral palette is used.
- **Brand color is Shocking pink `#fc0fc0`**, named `--brand`.
- **The primary button is pink with dark (zinc-950) text.** White text on the pink is not used.

### Why dark

The brand pink only works as text on a dark background. WCAG needs a contrast of at least 4.5 for normal-size text.

| Pair | Contrast | Result |
| --- | --- | --- |
| Pink on zinc-950 (background) | 5.65 | Passes |
| Pink on zinc-900 (card) | 5.04 | Passes |
| Pink on white | 3.52 | Fails |
| Zinc-950 text on pink (button) | 5.65 | Passes |
| White text on pink (button) | 3.52 | Fails |
| Zinc-50 text on zinc-950 | 19.05 | Passes |
| Zinc-400 text on zinc-950 | 7.56 | Passes |
| Zinc-400 text on zinc-900 (card) | 6.74 | Passes |
| Zinc-500 text on zinc-950 | 4.12 | Fails |

### Tokens

The site uses shadcn's token names. Components never use raw color values, only these tokens.

| Token | Value | Tailwind name | Used for |
| --- | --- | --- | --- |
| `--brand` | `oklch(0.6664 0.2815 343.01)` | `#fc0fc0` | Logo and everything that is "the pink" |
| `--background` | `oklch(0.141 0.005 285.823)` | zinc-950 | Page background |
| `--foreground` | `oklch(0.985 0 0)` | zinc-50 | Headings and body text |
| `--card`, `--popover` | `oklch(0.21 0.006 285.885)` | zinc-900 | Cards, menus, dialogs |
| `--card-foreground`, `--popover-foreground` | `oklch(0.985 0 0)` | zinc-50 | Text on cards and menus |
| `--primary` | `var(--brand)` | | Main button background, link text |
| `--primary-foreground` | `oklch(0.141 0.005 285.823)` | zinc-950 | Text and icons on the pink button |
| `--secondary`, `--muted`, `--accent` | `oklch(0.274 0.006 286.033)` | zinc-800 | Secondary buttons, badges, hover surfaces |
| `--secondary-foreground`, `--accent-foreground` | `oklch(0.985 0 0)` | zinc-50 | Text on those surfaces |
| `--muted-foreground` | `oklch(0.705 0.015 286.067)` | zinc-400 | Secondary text: dates, captions, inactive nav |
| `--border` | `oklch(1 0 0 / 10%)` | white 10% | Borders and dividers |
| `--input` | `oklch(1 0 0 / 15%)` | white 15% | Input and outline-button borders |
| `--ring` | `var(--brand)` | | Keyboard focus ring |
| `--destructive` | `oklch(0.704 0.191 22.216)` | red-400 | Errors only |

The `--chart-*` and `--sidebar-*` tokens that shadcn generated are not used by this site. They are removed, and added back only if a component needs them.

### How the pink is used

The pink is very saturated, so it is an accent and never a surface.

**Pink is used for:**
- The logo.
- The main call-to-action button, at most one per view.
- Links inside text, and the hover or active state of navigation links.
- The keyboard focus ring.
- Small highlights, such as a "Featured" badge: pink text on a `bg-brand/15` background.

**Pink is not used for:**
- Body text or headings.
- Large backgrounds, sections or cards.
- More than one button in the same view. Other buttons are `outline`, `secondary` or `ghost`.

**Text rules:**
- Text on a pink background is always zinc-950, never white.
- Secondary text is never darker than zinc-400. Zinc-500 fails contrast on the background.

### Implementation

All changes are in `app/globals.css`, `app/layout.tsx` and `components/theme-provider.tsx`.

1. **`app/globals.css`, `:root`:** replace the light values with the tokens above, and add `color-scheme: dark` so scrollbars and form controls are dark too.
2. **`app/globals.css`, `.dark` block:** delete it. The values now live in `:root`.
3. **`app/globals.css`, `@theme inline`:** add `--color-brand: var(--brand);` so the `text-brand`, `bg-brand` and `border-brand` utilities exist. Remove the `--color-chart-*` and `--color-sidebar-*` lines.
4. **`app/layout.tsx`:** put the class `dark` on `<html>` permanently and remove `<ThemeProvider>` and `suppressHydrationWarning`. The class must stay, because shadcn components use `dark:` utilities (for example in `components/ui/button.tsx`) that only apply inside `.dark`. Keep the `@custom-variant dark` line in `globals.css` for the same reason.
5. **Remove theming:** delete `components/theme-provider.tsx` and uninstall `next-themes`.

Resulting `:root`:

```css
:root {
  color-scheme: dark;

  --brand: oklch(0.6664 0.2815 343.01); /* #fc0fc0, Shocking pink */

  --background: oklch(0.141 0.005 285.823);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.21 0.006 285.885);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.21 0.006 285.885);
  --popover-foreground: oklch(0.985 0 0);
  --primary: var(--brand);
  --primary-foreground: oklch(0.141 0.005 285.823);
  --secondary: oklch(0.274 0.006 286.033);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.274 0.006 286.033);
  --muted-foreground: oklch(0.705 0.015 286.067);
  --accent: oklch(0.274 0.006 286.033);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: var(--brand);
  --radius: 0.625rem;
}
```

Usage in components:

```tsx
<Logo />                                              {/* logo, pink by itself */}
<Button>Explore projects</Button>                     {/* pink, dark text */}
<Button variant="outline">About me</Button>           {/* neutral */}
<span className="bg-brand/15 text-brand">Featured</span>
```

## Fonts

### Decisions

- **Lato is the only typeface** for text, headings, navigation and buttons.
- **The logo is drawn in Oxanium**, see the Logo section. It is an image made of shapes, so Oxanium is not loaded as a font.
- **Three weights are loaded: 400, 700 and 900.** No italics.
- **Geist Mono is used for code only** (inline code and code blocks). It is not preloaded, so it costs nothing on pages without code.
- **Fonts are self-hosted through `next/font/google`.** They are downloaded at build time and served from the site's own domain, so the browser makes no request to Google.

### Weights

Lato is not a variable font. Google Fonts offers it only in 100, 300, 400, 700 and 900, and each weight is a separate file, so only the weights below are loaded.

| Weight | Tailwind class | Used for |
| --- | --- | --- |
| 400 Regular | `font-normal` | Body text, navigation, captions |
| 700 Bold | `font-bold` | Section headings, buttons, emphasis inside text |
| 900 Black | `font-black` | Hero title, page titles |

**Rules:**
- Only `font-normal`, `font-bold` and `font-black` are used.
- `font-medium` (500) and `font-semibold` (600) are never used, because Lato has no such weights. The browser would show `font-medium` as Regular and `font-semibold` as Bold.
- shadcn components come with `font-medium`. When a component is added, its `font-medium` is changed to `font-bold` or `font-normal`. `components/ui/button.tsx` gets `font-bold`.
- A shadcn component that comes with `text-xs` is changed to `text-sm`, because of the 14 px minimum below.

| shadcn component | Changed in its file |
| --- | --- |
| `button` | `font-bold`. New sizes `xl` and `icon-xl`, both 44 px. |
| `badge` | 28 px tall, `text-sm`, `font-normal`. |
| `card` | The title is `text-xl font-bold`. Text in a card is `text-base` instead of `text-sm`. |
| `drawer` | The title is `font-bold`. |
| `separator` | Nothing. |
- Emphasis inside text is bold, not italic. If italic is ever needed, Lato 400 italic is added as a real font file instead of letting the browser slant the regular one.

### Sizes

Lato looks slightly smaller than most UI fonts at the same pixel size, so text is never set small.

| Role | Classes | Size (mobile / desktop) |
| --- | --- | --- |
| Hero title | `text-4xl md:text-6xl font-black tracking-tight` | 36 / 60 px |
| Page title (`h1`) | `text-3xl md:text-4xl font-black tracking-tight` | 30 / 36 px |
| Section heading (`h2`) | `text-2xl font-bold` | 24 px |
| Sub heading (`h3`) | `text-xl font-bold` | 20 px |
| Long text (About, Bio, project descriptions) | `text-base md:text-lg leading-relaxed` | 16 / 18 px |
| Navigation and UI text | `text-base` | 16 px |
| Buttons | `text-sm font-bold` or `text-base font-bold` | 14–16 px |
| Captions, dates, badges | `text-sm` | 14 px |

**Rules:**
- The smallest text on the site is 14 px (`text-sm`). `text-xs` is not used for anything a visitor needs to read.
- Long text is at most about 65 characters wide (`max-w-prose`).
- Long text uses `leading-relaxed`. Headings use `leading-tight`.

These sizes are the starting point. They can be adjusted when the pages are designed, and any change is written back to this table.

### Implementation

1. **`app/layout.tsx`:** replace Inter with Lato, and remove the unused `Geist` import.

   ```tsx
   import { Geist_Mono, Lato } from "next/font/google"

   const lato = Lato({
     subsets: ["latin"],
     weight: ["400", "700", "900"],
     variable: "--font-lato",
   })

   const geistMono = Geist_Mono({
     subsets: ["latin"],
     variable: "--font-geist-mono",
     preload: false,
   })
   ```

   Both variables go on `<html>` together with the `dark` class from the Colors step:

   ```tsx
   <html lang="en" className={cn("dark antialiased", lato.variable, geistMono.variable)}>
   ```

2. **`app/globals.css`, `@theme inline`:** point Tailwind's font families at the new variables.

   ```css
   --font-sans: var(--font-lato), system-ui, sans-serif;
   --font-heading: var(--font-lato), system-ui, sans-serif;
   --font-mono: var(--font-geist-mono), ui-monospace, monospace;
   ```

   The generic fallback fonts are listed here and not in the `fallback` option of `Lato()`. With that option set, `next/font` does not generate the size-adjusted fallback font.

3. **`components/ui/button.tsx`:** change `font-medium` to `font-bold`.

Notes:
- The `latin` subset contains ä, ö and å, so Finnish names and words render in Lato.
- `next/font` generates a size-adjusted fallback font ("Lato Fallback", based on Arial), so the page does not jump when Lato finishes loading.

## Header and footer

Both are part of the root layout, so they are on every page.

### Navigation items

The same items are used in the header, the mobile menu and the footer.

| Item | Target | Opens in |
| --- | --- | --- |
| Logo | `/` | Same tab |
| Home | `/` | Same tab |
| Projects | `/projects` | Same tab |
| About | `/about` | Same tab |
| GitHub | GitHub profile | New tab |
| LinkedIn | LinkedIn profile | New tab |

### Header

**Decisions:**
- The header stays at the top of the window on every page (`sticky`).
- It is 72 px tall on mobile and desktop. The height never changes, so nothing on the page moves when it changes look.
- Below 768 px (Tailwind `md`) the mobile header is used, from 768 px up the desktop header.
- The content is at most as wide as the page content and uses the same side padding.

**Look:**

| State | Background | Bottom border |
| --- | --- | --- |
| At the top of the page | Transparent | None |
| Scrolled more than 8 px | `bg-background/80` with `backdrop-blur-md` | 1 px `border-border` |

- The change between the two states is a 250 ms transition of background and border color.
- With `prefers-reduced-motion`, the change happens without a transition.

**Desktop layout:**

| Left | Center | Right |
| --- | --- | --- |
| Logo | Home, Projects, About | GitHub and LinkedIn as icons |

- The center group is centered on the page, not just placed between the other two. The layout is a three-column grid: `1fr auto 1fr`.
- The GitHub and LinkedIn links are icons only, 22 px inside a 44 px round hit area. Each has an `aria-label` ("GitHub", "LinkedIn").

**Mobile layout:**

| Left | Right |
| --- | --- |
| Logo | Hamburger button |

- The hamburger button is 44 px.

**Navigation link states:**

| State | Look |
| --- | --- |
| Normal | `text-muted-foreground` (zinc-400) |
| Hover | `text-foreground` |
| Current page | `text-foreground` with a 2 px pink underline, and `aria-current="page"` |
| Keyboard focus | Pink focus ring |

- "Projects" is also the current page on a single project's page (`/projects/...`).
- Icon links are zinc-400, and on hover they turn `text-foreground` on a `bg-muted` circle.

### Mobile menu

**Decisions:**
- The menu is a drawer that slides in from the right edge, built with the shadcn `Drawer` component. It was chosen because it can be closed with a swipe.
- The drawer is a rounded panel, 75% of the screen wide, with a small gap to the screen edges. The page behind it is dimmed and blurred.
- Its top row has the title "Menu" and an X button.
- From top to bottom: Home, Projects, About, then a separator line, then GitHub and LinkedIn.
- Home, Projects and About are large text links: 22 px bold, each row at least 60 px tall and full width.
- GitHub and LinkedIn are rows with icon and text, 18 px, at least 56 px tall, with a "↗" at the right edge to show that they leave the site.
- Links are `text-muted-foreground` (zinc-400). The current page is `text-foreground`.
- The current page is marked with a 3 px pink bar on the left edge of its row.
- The hamburger button stays a hamburger. It is behind the dimmed layer while the menu is open.

**Behavior:**
- It opens and closes with the slide animation of the drawer.
- It closes with a swipe to the right, a tap on the dimmed page, the X button, Escape and a tap on a link.
- A swipe closes it when it is long enough or fast enough. A short, slow swipe lets the panel snap back.
- It closes if the window becomes 768 px or wider.
- The page behind does not scroll while it is open.
- Keyboard focus stays inside the menu while it is open and returns to the hamburger button when it closes.

### Footer

**Decisions:**
- One layout for mobile and desktop: a centered column.
- It is separated from the page by a 1 px `border-border` line at the top.

**From top to bottom:**
1. Logo.
2. Home, Projects, About in a row. Same link states as the header, but without the current-page underline.
3. GitHub and LinkedIn in a row, each as an 18 px icon plus text, on both mobile and desktop. Each link is at least 44 px tall.
4. `© 2026 pinkkila. All rights reserved.` in `text-sm text-muted-foreground`.

- The year in the copyright line is not hard-coded. It is always the current year.

### Accessibility

- The header is a `<header>` with `<nav aria-label="Main">`. The footer is a `<footer>` with `<nav aria-label="Footer">`.
- The logo link has the accessible name "pinkkila, home".
- The first focusable element on every page is a "Skip to content" link. It is visible only when focused and jumps to `<main>`. When visible it is a pink button in the top left corner.
- Every link and button shows a 2 px pink outline with a 2 px gap when it has keyboard focus. This is one rule in `app/globals.css`.
- External links have `target="_blank"` and `rel="noopener noreferrer"`.
- Every link and button has a hit area of at least 44 × 44 px.

### Implementation

- **Components:** `components/site-header.tsx`, `components/mobile-menu.tsx`, `components/site-footer.tsx`, rendered in `app/layout.tsx` around `<main id="content">`.
- **Navigation data:** one shared list of the navigation items and one of the social links, in `lib/navigation.ts`. Header, mobile menu and footer all read from it. The same file has `isCurrentPage`, which decides the current page.
- **Shared sizes:** the header height is the CSS variable `--header-height` (72 px). The width and side padding of page content, header and footer is the utility class `page-container`. Both are in `app/globals.css`.
- **Anchor links:** `<html>` has `scroll-padding-top` of the header height, so a target is not hidden behind the sticky header.
- **Icons:** GitHub and LinkedIn are inline SVG components in `components/icons.tsx` (`GitHubIcon`, `LinkedInIcon`), with shapes from Simple Icons (CC0). They are hidden from screen readers, so each link needs text or an `aria-label`. The installed `lucide-react` has no brand icons. The hamburger and X use lucide's `MenuIcon` and `XIcon`.
- **Internal links:** `next/link`.
- **Current page:** `components/header-nav.tsx`, a small client component, reads the path with `usePathname`. The mobile menu does the same. If a route has dynamic params that are not listed in `generateStaticParams` and `cacheComponents` is on, that component needs a `Suspense` boundary. This is checked when the project pages are planned.
- **Scrolled state:** `components/header-frame.tsx`, a small client component, renders the `<header>` element and sets `data-scrolled` on it when the page is scrolled more than 8 px. All styling is CSS on that attribute.
- **Mobile menu:** the shadcn `Drawer` with `swipeDirection="right"`. It is built on the Base UI drawer, which handles the swipe, focus, Escape and scroll lock. The hamburger and the X are shadcn buttons of the size `icon-xl`. `<body>` has `position: relative`, which the drawer overlay needs on iOS Safari.
- **Server and client:** the header and footer are server components. Only the current-page marking, the scrolled state, the mobile menu and the footer year are client components.

## Pages

### Site-wide

- The site is in English only (`<html lang="en">`).
- The name is written "Petteri Pinkkilä", with ä. The brand and logo are "pinkkila".
- No portrait photo and no CV download.
- Page content, the header and the footer are at most 1152 px wide (`max-w-6xl`) and have 20 px side padding.

| Route | Page | Title in the browser tab |
| --- | --- | --- |
| `/` | Home | Petteri Pinkkilä \| Full-stack Web Developer |
| `/projects` | Projects | Projects \| pinkkila |
| `/projects/[slug]` | One project | Project title \| pinkkila |
| `/about` | About | About \| pinkkila |
| Anything else | Not found | Page not found \| pinkkila |

**Not-found page:**

| Part | Text |
| --- | --- |
| Heading (`h1`) | Page not found |
| Message | The page you are looking for does not exist or has been moved. |
| Button | Go to home (pink, goes to `/`) |

- The three parts are centered on the page.
- An address under `/projects/` that is not a project shows the same page with the same title.

**Page descriptions:**

Every page has a short description for search engines. The same text is used as the description in link previews.

| Route | Description |
| --- | --- |
| `/` | Portfolio of Petteri Pinkkilä, a full-stack web developer who builds reliable, secure and well-tested web applications with Java, Spring Boot and React. |
| `/projects` | Projects by Petteri Pinkkilä: web applications with Java, Spring Boot, React and Next.js, a CI/CD pipeline to AWS and course reports on Linux and security. |
| `/projects/[slug]` | The one-line summary of the project, from `docs/content/projects-text.md`. |
| `/about` | The background of Petteri Pinkkilä: the path from business studies and music to software development, with skills and education. |
| Not found | None. Next.js marks a not-found page as `noindex`, so search engines do not list it. |

- A description is one sentence and at most 160 characters, because search engines cut longer ones.
- Link previews use the same title as the browser tab and the same description.
- Every page states its own address on `www.pinkkila.com` as its canonical address, so search engines list that address and not a Vercel address.

**Sitemap and robots file:**
- `/sitemap.xml` lists the 13 pages: Home, Projects, the ten project pages and About.
- `/robots.txt` allows search engines to read every page and points to the sitemap.
- Both are built ahead of time, from `app/sitemap.ts` and `app/robots.ts`. The sitemap has no dates, because reading the time would make it change on every build.
- The descriptions of Home, Projects and About contain the name "Petteri Pinkkilä", so they fit a search for the name.

### Home

A short page, not a long scroller. It has three parts and nothing else.

**1. Hero**
- Name: "Petteri Pinkkilä", in the hero title style.
- Role: "Full-stack Web Developer", in pink (`text-brand font-bold`).
- One concrete sentence instead of a motto: "I build reliable, secure and well-tested web applications with Java, Spring Boot and React." The wording can still change.
- Two buttons: "Explore projects" (pink, goes to `/projects`) and "About me" (outline, goes to `/about`).
- The role is `text-xl`, and `text-2xl` from 768 px. The sentence is balanced over its lines, so no single word is left alone on the last line.

**2. Main stack**
- One row of text badges that wraps on mobile: Java, Spring Boot, TypeScript, React, Next.js, PostgreSQL, AWS, Docker.
- The row has the small label "Main stack" above it, in `text-sm text-muted-foreground`. It is an `h2` for screen readers, but does not look like a section heading.

**3. Selected projects**
- Three project cards, the same card as on the Projects page.
- The heading "Selected projects" (`h2`) above the cards.
- A link "All projects" to `/projects` after the cards, as an outline button.
- The cards load their images lazily, because they are below the hero.
- The three projects are the ones marked "On Home" in "Project list".

### Projects

**Decisions:**
- The Projects page has two groups, each a grid of project cards: "Projects" first, then "Coursework".
- The heading of the first group is only for screen readers, because it would repeat the page title "Projects" right below it. "Coursework" is a visible heading.
- Every project has its own page at `/projects/[slug]`. There is no dialog. A page has a URL that can be shared and put in the CV, the back button works, and long text, images and video have room.
- Every project page uses the same template.

**Grid:**

| Screen | Columns |
| --- | --- |
| Mobile | 1 |
| From 768 px (`md`) | 2 |
| From 1024 px (`lg`) | 3 |

**Project card, from top to bottom:**
1. Cover image, 16:9, inside the padding of the card.
2. Title, bold.
3. One-line summary, at most 120 characters.
4. The first three tech badges, in one row.

- The card is the shadcn `Card`: the cover image first, then a header with the title and the summary, then a footer with the badges.
- The cover does not fill the top of the card. It has 24 px of card surface above it and on both sides, the same padding as the text, and its own rounded corners (`rounded-lg`) and 1 px border. Every card then starts with the same frame, whatever its cover shows. A cover that filled the top made each card look different and the grid crowded.
- The padding makes the cover about 48 px narrower, and the card stays about as tall as before.
- The whole card is one link to the project page. The link is on the title and is stretched over the card, so a screen reader reads only the title as the link text.
- A tech badge is the shadcn `Badge` in its `secondary` variant: 28 px tall with `text-sm` text and fully rounded.
- The badges of a card are always one row, so the cards of a grid row end at the same height. Two rows of badges with a "+N" badge at the end made the cards busy.
- There is no "+N" badge. Three badges and a "+N" do not fit on one row in the narrowest cards, and the whole tech list is on the project page.
- The row never wraps. When the third badge does not fit, it is hidden as a whole and the card shows two. This happens in the narrowest cards, for example at 1024 px. The list is as tall as one badge and cuts off what wraps below it.
- The card uses `bg-card` and a thin outline. On hover the outline gets lighter. Keyboard focus shows the pink ring.

**Project page, from top to bottom:**
1. A link "All projects" back to `/projects`.
2. Title (`h1`) and the one-line summary.
3. Buttons: "View live demo" (pink, only if the project has one) and "View on GitHub" (outline). Both are 44 px tall. A note is shown as a line below the buttons: "Live demo: in Finnish" or "Live demo: desktop only".
4. Cover image, or a video.
5. Description: one to three paragraphs.
6. "What I built": a bullet list. Optional.
7. Tech: all tech badges of the project. From 1024 px the tech list is beside the description and "What I built", in a second column. Below that it follows them.
8. More screenshots, under the heading "Screenshots". Optional.
9. Extra links, such as the thesis, under the heading "Links". Optional.
10. Links to the previous and the next project, in the order of "Project list" across both groups.

- The first project has no "previous" link and the last one has no "next" link.
- A link to a project that does not exist shows the not-found page. The first request for such an address answers with status 200 and a `noindex` tag, later requests with 404. This is how Next.js works when Cache Components is on.

**Project data:**
- All projects are typed data in one file, `lib/projects.ts`. There is no MDX.
- The same file has the functions that pages use: `getProject`, `getProjectsByGroup`, `getSelectedProjects` and `getAdjacentProjects`. The first project has no previous project and the last one has no next project.
- The order of the projects in the file is the order inside each group on the Projects page.
- The order of a project's tech list matters: the first three are shown on its card.

| Field | Required | Used for |
| --- | --- | --- |
| `slug` | Yes | URL |
| `title` | Yes | Card and page |
| `summary` | Yes | Card and page, one line |
| `description` | Yes | Page, list of paragraphs |
| `highlights` | No | Page, "What I built" bullets |
| `tech` | Yes | Card (first three) and page (all) |
| `cover` | Yes | Card and page, with alt text |
| `gallery` | No | Page, more screenshots, each with alt text |
| `github` | Yes | Page, "View on GitHub" |
| `liveDemo` | No | Page, "View live demo", with an optional note |
| `links` | No | Page, extra links |
| `group` | Yes | `project` or `coursework`, the group on the Projects page |
| `selected` | No | Shown on Home |

### Project images

**Cover image:**
- Every project has exactly one cover image, and every cover is 16:9.
- The cover file is 2560 × 1440 px PNG. 1600 × 900 px is the minimum.
- The same file is used on the card and at the top of the project page.
- Covers have rounded corners and a 1 px `border-border` border.
- If an app has a dark theme, the cover is taken in the dark theme.
- Two covers are light: `substitute-scheduling` and `ci-cd-pipeline-aws`. A light cover is used only when the dark version would be wrong or harder to read.

**How each kind of cover is made:**

| Kind | How |
| --- | --- |
| Web app screenshot | Browser viewport 1280 × 720 at 2× pixel density. In Chrome DevTools: device toolbar, "Responsive", 1280 × 720, DPR 2, "Capture screenshot". |
| Web app that does not fit 1280 × 720 | "Capture full size screenshot" of the whole page. The picture is scaled down to 1440 px high and centered on a 2560 × 1440 canvas in the app's background color. |
| Diagram | A diagram that is drawn for the site is dark, on a 16:9 canvas in the site's background color. A diagram that already exists and uses the colors of its icon set, such as an AWS architecture diagram, keeps its own colors and its white background. It is placed on a white 16:9 canvas without scaling. |
| Code, terminal or JSON output | The real text, set in Geist Mono on a dark panel with a large font and few lines. A helper page draws it, and the page is captured like a web app screenshot. If lines are left out, the picture says "excerpt". |
| Phone app | Two or three full phone screens side by side on a 16:9 dark canvas. |

- No cover is cropped to 16:9, because cropping cuts off different parts of each image. A picture with another shape is remade, or scaled down and centered.
- The helper pages that draw the diagram and text covers are in `docs/covers/`. Each page starts with a comment that tells how to capture it and where its text comes from.
- The covers of `ci-cd-pipeline-aws`, `vocabulary-practice-app` and `electricity-data-dashboard` were made from existing pictures with one-off scripts, which are not kept.
- The original pictures are in `docs/drafts/`, which is not in git.

| Helper page | Cover |
| --- | --- |
| `docs/covers/bff-diagram.html` | `bff-pattern` |
| `docs/covers/room-reservation-cover.html` | `room-reservation-api` |
| `docs/covers/configuration-management-cover.html` | `configuration-management` |
| `docs/covers/penetration-testing-cover.html` | `penetration-testing` |
| `docs/covers/network-attacks-cover.html` | `network-attacks` |

**More screenshots on a project page:**
- They can have any ratio and are shown in their natural shape.
- They are shown one below the other, each at the full width of the page content. No pictures are placed side by side.
- Phone screens are combined into one picture, as in the cover of the vocabulary app, so that a tall phone screenshot is never shown alone at full width.

**Video:**
- A project page can have a video. It is 16:9, uses the cover image as its poster, has visible controls and is not downloaded before the visitor presses play.
- No project has a video yet, so the video is not built. It is added when the first project needs it.

### Project list

**Decisions:**
- All ten projects from the current site (www.pinkkila.com) move to the new site.
- Every project has its own page, including the homework reports.
- The Projects page shows two groups: "Projects" with seven projects, then "Coursework" with the three homework reports.
- The order inside each group is the order of the current site, which is the order of the tables below.
- The projects that are also in the CV use the same titles as the CV. The exception is the online store: its site title is "Full-stack Online Store", and the CV gets the same title when it is updated.

**Projects:**

| # | Title | Slug | GitHub repo | Live demo | On Home |
| --- | --- | --- | --- | --- | --- |
| 1 | Full-stack Online Store | `online-store` | `pinkkila/pinkkstore` | | Yes |
| 2 | Backend for Frontend (BFF) | `bff-pattern` | `pinkkila/bff-pattern` | | |
| 3 | Substitute Scheduling Demo | `substitute-scheduling` | `pinkkila/shift-cover` | shift-cover.pinkkila.com (in Finnish) | Yes |
| 4 | REST API and Dashboard for Electricity Data | `electricity-data-dashboard` | `pinkkila/dev-academy-spring-2025-exercise` | dev.pinkkila.com (desktop only) | Yes |
| 5 | Room Reservation API | `room-reservation-api` | `pinkkila/room-reservation-api` | | |
| 6 | CI/CD Pipeline to AWS | `ci-cd-pipeline-aws` | `pinkkila/stories` | | |
| 7 | Vocabulary Practice App | `vocabulary-practice-app` | `pinkkila/words` | | |

**Coursework:**

| # | Title | Slug | GitHub repo |
| --- | --- | --- | --- |
| 8 | Palvelinten Hallinta - Homework Reports | `configuration-management` | `pinkkila/palvelinten-hallinta` |
| 9 | Tunkeutumistestaus - Homework Reports | `penetration-testing` | `pinkkila/tunkeutumistestaus` |
| 10 | Verkkoon tunkeutuminen ja tiedustelu - Homework Reports | `network-attacks` | `pinkkila/verkkoon-tunkeutuminen` |

- On Home the three selected projects are shown in the order 1, 3, 4.
- The BFF project is the project of the thesis, so its page has an extra link to the thesis. The online store's page has no thesis link.

**Titles changed from the current site:**

| Current site | New site |
| --- | --- |
| Webstore | Full-stack Online Store |
| REST API and Dashboard exercise | REST API and Dashboard for Electricity Data |
| AWS GitHub CI/CD Project | CI/CD Pipeline to AWS |

**Cover images:**

All ten covers are made. Each one is `assets/projects/<slug>/cover.png`, and the files under "More screenshots" are in the same folder.

| # | Project | Cover shows | Kind of cover | More screenshots |
| --- | --- | --- | --- | --- |
| 1 | Online Store | A product category page with the price filter and sorting | Web app screenshot | `front-page.png`, `cart.png` |
| 2 | BFF | The login flow as a sequence diagram | Diagram | |
| 3 | Substitute Scheduling | The day view with an absence and two open visits. The app has no dark theme, so this cover is light. | Web app screenshot | `select-substitute.png`, `log.png` |
| 4 | Electricity Data Dashboard | The whole daily statistics page: filters, table and paging | Web app that does not fit 1280 × 720 | `chart.png` |
| 5 | Room Reservation API | A `POST` request and its `409 Conflict` response | Code, terminal or JSON output | |
| 6 | CI/CD Pipeline | The AWS architecture diagram in its original colors on white. A dark version was tried first, but it changed the inside of the AWS icons and was harder to read. | Diagram | |
| 7 | Vocabulary Practice App | Two phone screens: the normal game and the ChatGPT game | Phone app | |
| 8 | Palvelinten Hallinta | An excerpt of a Salt state file | Code, terminal or JSON output | |
| 9 | Tunkeutumistestaus | An excerpt of an `ffuf` terminal session against a practice target | Code, terminal or JSON output | |
| 10 | Verkkoon tunkeutuminen | An excerpt of an ARP poisoning capture from an emulated network | Code, terminal or JSON output | |

**Content:**
- All project texts are written in `docs/content/projects-text.md` and copied to `lib/projects.ts` when the project data is created: summary, description, "What I built", tech list and alt texts.
- The rules for each text are at the top of that file. The main rule is that each project shows a different skill.
- The texts start from the current site, the CV and each project's README. "What I built" bullets come from the CV for projects 1, 3, 4 and 6.

### About

- The page title (`h1`) is "About". The sections "My path", "Skills" and "Education" have `h2` headings.
- From 1024 px a section has its heading in a left column and its content in a right column that is at most 672 px wide. Below 1024 px the heading is above the content. The intro is beside the page title in the same way.

From top to bottom:

**1. Intro**
- The profile text from the CV. On the site it follows the wording rule of the project texts: no comma before "and" in a list.

**2. My path**
- A timeline in chronological order, oldest first, with a short story for each period.
- Each entry has the years, a title and a story of two to four sentences.
- Layout: one column, a vertical line on the left with a pink dot at each entry.
- In an entry the years are `text-sm text-muted-foreground`, the title is an `h3` in the sub heading style and the story is in the long text style.
- The texts are written in `docs/bio/bio-text.md` and are used on the site as written. Nothing is added to them.

| Years | Period | Facts from the CV |
| --- | --- | --- |
| 2010–2016 | Business studies and Kela | Bachelor of Business Administration, SAMK, 2010–2015. Trainee at Kela, 2012 (not in the CV). Benefit Processor at Kela, 2013–2016. |
| 2016–2021 | Music | Freelance musician and music technologist, 2016–2020. Palmgren Conservatory, 2017–2021. |
| 2020 | A change of plans | From `docs/bio/bio-text.md`. |
| 2021–2022 | Sales at Gigantti | Salesperson, 06/2021–12/2022. |
| 2023–2026 | Software development | Business Information Technology, Haaga-Helia, 01/2023–05/2026. Thesis on the BFF pattern. Scrum Master in team projects. |

**3. Skills**
- The groups from the CV, each as a label with its skills below it: Backend, Frontend & Mobile, Application Security, Testing, Data, Cloud & DevOps, Ways of Working, AI Tools.
- One more group: Languages, with "Finnish (native)" and "English (fluent)".
- The skills of a group are one line of plain text, separated by commas. Badges are not used here: with 34 skills they made a ragged block, and elsewhere on the site a badge means "tech used in this project".
- The label is `text-sm text-muted-foreground`, like the years in "My path". The skills are in the long text style.
- A skill name is never split over two lines: a line breaks only between two skills, so "TanStack Query" stays together.
- From 640 px the groups are in two columns. Below that they are in one column.

**4. Education**
- The three entries from the CV, newest first: Haaga-Helia, Palmgren Conservatory, SAMK.
- An entry is plain text with no card and no timeline line, so the page has no boxes and Education does not look like a second timeline.
- From top to bottom an entry has the period, the degree, then the school and the specialization on one line.
- The period is `text-sm text-muted-foreground`, the degree is an `h3` in the sub heading style, and the line with the school is in the long text style.
- The entries are 48 px apart.
- The Haaga-Helia entry has two more parts below the school: a short text and a row of links.
- The short text is "Thesis on the Backend for Frontend pattern with OAuth 2.0 and OpenID Connect. Scrum Master in team projects."
- The short text is secondary text: `text-sm md:text-base text-muted-foreground` (14 / 16 px), one size smaller than the line with the school. It stays in the background, so the degrees are easy to tell apart.
- The text is written for the site and is shorter than the CV. It tells the topic of the thesis and not its title, because the thesis has only a Finnish title. The labels "Thesis" and "Team projects" of the CV are not used: as labelled notes the details took six lines and hid where the next entry starts.
- The text has no link and no pink. The thesis is reached from the row of links below it.
- The row of links has "Thesis (in Finnish)": https://urn.fi/URN:NBN:fi:amk-2026051211455 and "Official study record with grades": https://opintopolku.fi/koski/opinnot/22696f4880d545bb846a79008840a785. Both open in a new tab. They are pink and underlined like the links of a project page, but in the size of the short text above them: `text-sm md:text-base` (14 / 16 px). Each link is still at least 44 px tall. The row is pulled 12 px up, so the link text sits close under the short text and not a whole empty line below it.

### Implementation

- **Routes:** `app/page.tsx`, `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `app/about/page.tsx`, `app/not-found.tsx`.
- **Project pages are static.** `generateStaticParams` returns every slug from `lib/projects.ts`, so all project pages are built ahead of time. This also means the header's `usePathname` needs no `Suspense` boundary.
- **Shared components:** `components/project-grid.tsx` is the grid of cards on Home and on the Projects page, and it uses `components/project-card.tsx`. `components/tech-badge.tsx` is used on Home, cards and project pages.
- **Page spacing:** every page uses the utility class `page-padding` from `app/globals.css`: 40 px above and 80 px below the content on mobile, 64 px and 112 px from 768 px.
- **Buttons:** `components/ui/button.tsx` has the size `xl`, 44 px tall with `text-base`. It is the size of the buttons on pages. A button that is a link is an `<a>` or `<Link>` with the classes from `buttonVariants`. The shadcn docs say not to render a link through `Button`, because Base UI would give the link the role "button".
- **shadcn components:** a shadcn component is used wherever one fits: `Button`, `Badge`, `Card`, `Drawer` and `Separator` so far. A component is changed in its own file under `components/ui/`, not by overriding its colors or text styles where it is used.
- **Images:** files are in `assets/projects/<slug>/` and are imported in `lib/projects.ts`. An imported image gives `next/image` its width, height and blur placeholder automatically.
- **Image loading:** the cover on a project page and the first row of cards load eagerly (`loading="eager"`). Everything else is lazy. `priority` is deprecated in this Next.js version and is not used.
- **Page metadata:** `lib/metadata.ts` has the function `pageMetadata`. A page gives it a title, a description and its path, and gets the title, the description, the canonical address and the link preview fields. Home, Projects, About and the project page use it.
- **Page titles:** the root layout sets the title template `%s | pinkkila`, which the not-found page uses. `pageMetadata` writes the full title itself, and Home passes its own full title.
- **Page descriptions:** each page sets `description` in its metadata. A project page takes it from the summary of the project in `generateMetadata`. `app/not-found.tsx` sets only its title.
- **About content:** the intro, timeline, skills and education are typed data in `lib/about.ts`, copied from `docs/bio/bio-text.md` and `docs/cv/cv-text.md`. Education periods are kept as in the CV, with months. The short text of the Haaga-Helia entry is written for the site, see "About".
- **Copying the texts:** `lib/projects.ts` and `lib/about.ts` were made from the text files with a one-off script, so the texts match the files exactly. The script also checked that every summary is at most 120 characters and that every image file has an alt text. The script is not kept.

## Cache and loading

### Decisions

- **The site is hosted on Vercel.**
- **Every page is static.** All pages, including the ten project pages, are built ahead of time. No page reads anything when a visitor requests it.
- **Links are prefetched when they become visible on screen.** Hover-only prefetching is not used. Links to project pages prefetch the whole page, see "Prefetching".
- **There are no page skeletons.** Loading is shown in two places only: images, and navigation on a slow connection.
- **There are no third-party scripts:** no analytics, trackers or embeds.

### Why there are no page skeletons

A skeleton covers the time a page waits for data. This site has no such time:

- Every page is a ready-made file, so the server does no work per visit.
- The page behind a link is already downloaded before the visitor clicks it.

A page skeleton would almost never be shown, so it is left out.

### Hosting

- The GitHub repository is connected to Vercel. Every push to `main` deploys the site, and every other branch gets a preview address.
- Until launch the new site is only on its Vercel address. At launch `www.pinkkila.com` is moved from CloudFront to Vercel.
- The live demos `dev.pinkkila.com` and `shift-cover.pinkkila.com` stay on AWS and are not affected.

### Static pages

- Cache Components is turned on. With it, a page that reads request-time data outside a `Suspense` boundary fails the build, so a page cannot become dynamic by accident.
- These are not used anywhere: `cookies()`, `headers()`, `connection()`, `searchParams`, uncached `fetch`, route handlers and server actions.
- Project pages are listed by `generateStaticParams`, so each one is built ahead of time.
- Reading the current time counts as request-time data. The only place that needs it is the footer year, see below.

### Prefetching

| When | What happens |
| --- | --- |
| A link becomes visible on screen | Its page is prefetched in the background. |
| A link is hovered or touched | Its prefetch moves to the front of the queue. |
| A link is clicked | The page is shown from the prefetched copy, without a request and without a full page load. |

- All internal links are `next/link`.
- **Links to Home, Projects and About** leave the `prefetch` prop at its default. These pages do not depend on the address, so the default prefetch is the whole page.
- **Links to a project page** have `prefetch={true}`: the project cards and the previous and next links. With Partial Prefetching the default prefetch is only the part of a route that all its addresses share. A project page has no such part, because everything on it depends on the slug. `prefetch={true}` downloads the whole page of that one project ahead of the click. The pages are static, so this costs no server work.
- **The project page is allowed to block:** `app/projects/[slug]/page.tsx` has `export const instant = false`. It tells Next.js that this page has no shared part to show first, and it removes the development warning "Next.js encountered URL data during prerendering or a navigation". The other fix for that warning, a `<Suspense>` boundary with a placeholder, is not used: it puts the placeholder into the HTML of every project page, also on a direct visit, and this site has no page skeletons.
- Measured with 0.8 s of added network delay: without `prefetch={true}` the project page appeared 0.86 s after the click, with it after 0.04 s and without any request.
- External links (GitHub, LinkedIn, live demos) are plain `<a>` elements and are not prefetched.
- Prefetching works only in a production build. It is tested with `pnpm build` and `pnpm start`, or on a Vercel preview, not with `pnpm dev`.
- A prefetched page is reused for 5 minutes, which is the default. The experimental `staleTimes` setting is not used.

### Loading states

**Images:**
- Every project image shows a blurred preview of itself until it has loaded (`placeholder="blur"`). Imported images get the preview automatically.
- Every image has a fixed ratio box, so the page does not jump when the image arrives.

**Navigation on a slow connection:**
- If a page has not appeared about 150 ms after a click, the clicked link or card starts a subtle pulse. It stops when the page is shown.
- On a normal connection the pulse is never seen, because of the delay.
- It is built with `useLinkStatus` from `next/link`, in a small client component placed inside the link. The delay is a CSS `animation-delay`.
- With `prefers-reduced-motion` the pulse is replaced by a lower opacity.

**Not used:** `loading.tsx` files, page skeletons and spinners.

### Images

- Images are served through `next/image`, which Vercel resizes and converts on demand.
- Formats: AVIF first, WebP as fallback (`images.formats`).
- Every image has a `sizes` value that matches how wide it is shown, so a phone does not download the 2560 px file.

| Image | `sizes` |
| --- | --- |
| Project card cover | `(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw` |
| Cover on a project page | `(min-width: 1152px) 1152px, 100vw` |
| More screenshots on a project page | `(min-width: 1152px) 1152px, 100vw` |

- The cover on a project page and the first row of cards load eagerly. All other images load lazily.
- A video has `preload="none"` and the cover image as its poster, so nothing of it is downloaded before play.

### Browser and CDN caching

Vercel sets these without configuration. They are checked once after the first deploy.

| What | Cached for | Why it is safe |
| --- | --- | --- |
| Scripts, styles and fonts under `/_next/static/` | One year, `immutable` | The file name contains a hash of the content, so a changed file has a new name. |
| Imported images | One year, `immutable` | Same: hashed file names. |
| Optimized image sizes | At least the default 4 hours, longer for imported images | Follows the cache lifetime of the source image. |
| HTML pages | Kept on the CDN, revalidated by the browser on every visit | A new deploy is visible immediately. |

- `images.minimumCacheTTL` is left at its default.
- No custom `Cache-Control` headers are added.

### Footer year

- The year in the copyright line is produced by a small cached function on the server (`"use cache"`), so it is written when the site is built.
- The cached function uses the cache lifetime `max`. Because of it the build output shows "Revalidate 30d" and "Expire 1y" for every page. The pages are still static: Vercel rebuilds a page in the background at most once in 30 days, which also updates the year.
- A small client component corrects it in the browser after load, if the year has changed since the page was built.

### Performance target

- Lighthouse on mobile: 95 or higher in Performance, Accessibility, Best Practices and SEO, on every page type (Home, Projects, a project page, About).
- It is measured on a Vercel preview, not on the development server.

### Implementation

`next.config.ts`:

```ts
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
}

export default nextConfig
```

- `cacheComponents` and `partialPrefetching` are the recommended defaults for new Next.js apps and are set together. With partial prefetching a link prefetches the part of its page that does not depend on the address. For Home, Projects and About that is the whole page. For a project page it is nothing, which is why those links have `prefetch={true}`.
- **Pending pulse:** `components/link-pending.tsx`, used inside the navigation links, the project card, the "All projects" link and the previous and next links. It only sets `data-link-pending` while the navigation is pending. The pulse itself is a rule in `app/globals.css`. A project card pulses as a whole.
- **Build output of the project pages:** all ten are listed as static. The extra line `/projects/[slug]` with the mark "Partial Prerender" is the route for addresses that are not a project, which answer with the not-found page.
- **Footer year:** the cached function is in `components/site-footer.tsx`, the client component is `components/footer-year.tsx`.

**Check after the first deploy:**
1. The build output lists every route as static.
2. In the browser's network panel, clicking a link makes no new page request. This is checked for a navigation link and for a project card.
3. Files under `/_next/static/` have `cache-control: public, max-age=31536000, immutable`.
4. Project images are delivered as AVIF or WebP and at a size close to their shown size.
5. Lighthouse on mobile meets the target.

## Logo

### Decided

- The logo is the word "pinkkila".
- It links to Home and has the accessible name "pinkkila, home".
- It has no hover effect.
- It is used in the header, the mobile header and the footer.

### Look

| Property | Value |
| --- | --- |
| Typeface | Oxanium |
| Weight | Semibold (600) |
| Letter spacing | 0.06em, slightly open |
| Case | Lowercase |
| Color | Brand pink `#fc0fc0` (`text-brand`) |
| Size in the header, mobile header and footer | As Oxanium set at 27 px: 106.57 × 25.38 px |

- The logo is flat. It has no glow, no frame and no decoration.
- The rest of the site keeps the flat brand pink from the Colors section.
- Oxanium is used only for the logo and the favicon. All other text is Lato.

### Implementation

- The logo is an inline SVG in `components/logo.tsx`. The eight letters are paths, made once from Oxanium Semibold with the letter spacing above.
- Because the letters are shapes, no Oxanium font file is loaded, and the logo cannot flash in a fallback font.
- The paths use `fill="currentColor"`. The component sets `text-brand` itself, so every use is pink without an extra class.
- The SVG box fits the letters exactly, with no empty space around them. Its default width and height are the size above.
- The paths were made from the Oxanium variable font in the Google Fonts repository (weight 600, SIL Open Font License), with a one-off script that is not kept.
- The SVG has `role="img"`, `aria-label="pinkkila"` and no visible text. The label is needed because an image without a name fails accessibility checks. The link around it carries the accessible name "pinkkila, home".
- The same component is used in the header, the mobile header and the footer. The link preview image uses the same letter shapes.

### Favicon

- The favicon is a pink rounded square (`#fc0fc0`) with a dark "p" (zinc-950, the page background color).
- The "p" is Oxanium Bold.
- The corner radius is 22% of the square.
- The "p" is drawn as a shape (an SVG path), not as text, so it does not depend on a font being loaded.
- The "p" is 67% of the height of the square and is centered in it.
- The Apple icon is a full pink square without rounded corners and without transparency. iOS rounds the corners itself and shows transparent areas as black.

| File | Size | Used by |
| --- | --- | --- |
| `app/icon.svg` | Any | Browser tabs |
| `app/apple-icon.png` | 180 × 180 px | Apple devices, when the site is added to the home screen |

- The default `app/favicon.ico` is deleted.

### Link preview image

- When the site is shared on LinkedIn or in a chat, the preview shows one image: the logo, "Petteri Pinkkilä" and "Full-stack Web Developer" on the site's background color.
- The image is 1200 × 630 px PNG.
- The same image is used for every page.

- The logo is in the top left corner. The name is in Lato Black in the foreground color, and the role is in Lato Bold in the brand pink. All text is drawn as shapes.
- The image was made with a one-off script that is not kept.

| What | Where |
| --- | --- |
| The image | `public/opengraph-image.png` |
| Its alt text, "pinkkila. Petteri Pinkkilä, Full-stack Web Developer." | `lib/metadata.ts` |

- The image is not in `app/` as `opengraph-image.png`. Next.js adds an image from that place only to the pages of the same folder level, and a page that sets its own link preview texts loses it. The alt text file next to it was also not picked up. So the image is a normal public file, and `lib/metadata.ts` names it for every page.

- The root layout sets `metadataBase` to `https://www.pinkkila.com`, so the image address in the page is a full URL.

