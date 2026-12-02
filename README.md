# abwabstudio.com

The public website for AlSaahib (الصَّاحِب), an iPhone app for memorizing the Quran, made by Abwab Studio.
Plain HTML, one stylesheet and one small script, served by GitHub Pages at https://abwabstudio.com.
Every page exists in English (at the root) and in Arabic (in `ar/`).

AlSaahib is in a small private test on Apple's TestFlight, by invitation only. It is not on the App Store. The
site says so on every page (the badge at the top), and asks search engines not to list it during the test.

**Everything in this repository is public.** Do not add source code, keys, internal plans, test data or personal
details. Contact on the site is email only: support@abwabstudio.com.

No analytics, no cookies, no tracking and no requests to any other site: the fonts, icons and screenshots are
all served from this repository. The only script is our own small `site.js` for the light/dark button (see below).
The only links to other sites are ordinary links (licenses, sources, other companies' privacy policies) and
`mailto:` links.

## What is here

| File | Served at | What it is |
|---|---|---|
| `index.html` | `/` | The landing page: what the app is, that it is a small invited TestFlight test, what to do if you were invited, teacher calls, your information |
| `privacy.html` | `/privacy` | Privacy policy for the free TestFlight test |
| `terms.html` | `/terms` | Terms for the free test |
| `support.html` | `/support` | How to get help, deleting an account, common questions |
| `credits.html` | `/credits` | Sources and licenses: Quran text, recitation, translations, fonts, software, map data |
| `ar/` | `/ar/` | The same five pages in Arabic (`lang="ar" dir="rtl"`) |
| `404.html` | any missing page | "Page not found", with an Arabic line (uses root-relative links so it works at any path) |
| `style.css` | | The one stylesheet: light and dark, left-to-right and right-to-left, phone to desktop, print |
| `site.js` | | The light/dark button |
| `assets/screens/` | | Five app screenshots, 780 px wide JPEG |
| `assets/fonts/` | | Inter, Space Grotesk and Amiri, cut down to the letters the site uses (WOFF2), with their licenses |
| `assets/icons/`, `favicon.ico` | | App icon at 48, 180 (Apple touch icon) and 192 px |
| `assets/og-image.jpg` | | 1200 × 630 preview image for links shared in messages and social apps |
| `robots.txt` | | Allows crawling, so search engines can see each page's `noindex` tag |
| `sitemap.xml` | not served during the test | Both languages of the five pages, for public launch |
| `CNAME` | | The custom domain, read by GitHub Pages |
| `.github/workflows/pages.yml` | | Publishes the site on every push to `main` |
| `tools/` | not served | Scripts to refresh the screenshots and rebuild the fonts |
| `README.md` | not served | This file |

## Preview on your computer

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 and http://localhost:8000/ar/. Check each page at phone width (the browser's
responsive mode, 375 px), in light and dark (use the button at the top), and in both languages.

## Publish

Pushing to `main` runs `.github/workflows/pages.yml`. Its `build` job uploads only the served files (the pages,
`ar/`, `style.css`, `site.js`, `assets/`, `CNAME`, `favicon.ico` and `robots.txt`) and its `deploy` job publishes
them to GitHub Pages. It can also be run by hand from the Actions tab. If you add a new top-level file that should
be served, add it to the `cp` line.

## Light and dark

- Colors are CSS variables on `:root` in `style.css`. The dark values are written twice: under
  `@media (prefers-color-scheme: dark)` for `:root:not([data-theme="light"])`, and under `:root[data-theme="dark"]`.
  Change both when you change a dark color.
- Each page's `<head>` has a one-line script that reads the saved choice and sets `data-theme` on `<html>` before
  the page is drawn, so there is no flash. Keep it identical on every page: its hash is in each page's
  Content-Security-Policy meta tag, and a changed script will not run until that hash is updated.
- `site.js` (loaded with `defer`) runs the button in the top bar. It saves one value on the visitor's device,
  `localStorage` key `theme` = `light` or `dark`, and forgets it when the visitor switches back to what the device
  shows. It also updates the `theme-color` meta tags. Nothing is sent anywhere.
- Without JavaScript the button stays hidden (`hidden` attribute) and the site follows the device setting.

## Two languages

- English pages are at the root, Arabic pages in `ar/` with the same file names. Each page has a language link in
  its top bar that goes to the same page in the other language, and `<link rel="alternate" hreflang="...">` tags
  for both.
- The stylesheet uses logical sides (`margin-inline-start`, `padding-inline`, `inset-inline-start`,
  `text-align: start`), so the same CSS works right-to-left. Do not add `left`/`right` rules; use the logical ones.
- Arabic text: Modern Standard Arabic, Western digits (1, 2, 3), the Arabic comma and question mark, and « » around
  button names. The app's screens are in English for now, so give the English button name as the app shows it,
  for example «<bdi>Delete account</bdi>» (حذف الحساب).
- Wrap Latin words inside Arabic text (TestFlight, iPhone, iOS, App Store, button names) in `<bdi>`, and email
  addresses and web addresses in `dir="ltr"`, so punctuation stays on the right side.
- The Arabic privacy and terms pages start with a line saying the English text applies if the two differ. Keep the
  "last updated" date the same in both languages, and change both pages together.
- Licence notices on `ar/credits.html` stay in English, verbatim, marked `lang="en" dir="ltr"`.
- Fonts: the Amiri copy here covers only the letters of the app's name, so Arabic body text uses the visitor's
  system Arabic font (SF Arabic or Geeza Pro on Apple devices). If you want Amiri or another Arabic text face for
  body text, rebuild it with `tools/build-fonts.sh` and a wider range (U+0600-06FF, U+FB50-FDFF, U+FE70-FEFF).

### Adding a page

1. Copy an existing text page (for example `support.html`) to the new name, and `ar/support.html` to `ar/` with
   the same new name.
2. In both, change the `<title>`, description, canonical, `og:` tags, both `hreflang` links, and the language link
   in the top bar. Keep the head script, the Content-Security-Policy and the `noindex` tag as they are.
3. Link it from the footer of every page in both languages, and add both addresses to `sitemap.xml`.
4. Preview both languages, light and dark, at phone and desktop width.

## During the test, and at public launch

During the small invited test:

- Every page has `<meta name="robots" content="noindex, nofollow">`, and `sitemap.xml` is not served. The pages stay
  reachable for testers and for Apple's reviewers.
- Do not put a public TestFlight link on the site. Invitations are sent privately (by TestFlight email, or a link
  shared with one person at a time). People who are not invited are told they may write to ask, with no promise.

At public launch: remove the `noindex` tag from every page, add `sitemap.xml` back to the `cp` line in
`pages.yml` and a `Sitemap:` line to `robots.txt`, and update the badge, the landing page's "If you were invited"
section and the support answer "How do I join the test?" in both languages.

## Refresh the screenshots

```sh
tools/refresh-screens.sh /path/to/the/app/screenshot/gallery
```

It needs ImageMagick. It copies `home`, `reader-memorize`, `reader-hidden`, `notes-page` and `call-teacher`,
resizes them to 780 px wide, trims the bottom of four of them (see the script) and saves them as JPEG. If a screen
changes, update its `alt` text and its `width`/`height` attributes in `index.html` and `ar/index.html`.

## Fonts

The site uses subsets of the fonts (WOFF2). Rebuild them with `tools/build-fonts.sh` (needs
`pip install fonttools brotli`).

## Rules for this folder

- No analytics, tracking pixels, third-party scripts, or files from other sites. The one first-party script,
  `site.js`, only switches light/dark and remembers that choice on the visitor's device.
- No images of living beings.
- Plain language and American spelling in English. Arabic text is marked `lang="ar" dir="rtl"`.
- Keep the pages true, in both languages: when the app changes what it collects, change `privacy.html` and
  `ar/privacy.html` and their date before the build reaches testers.
- Nothing confidential: anyone can read this repository and view the source of every page.
