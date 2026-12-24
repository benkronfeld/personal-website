# benkronfeld.com — Project Spec

## 0. Instructions for the AI building this
- Read this whole file, then build. Don't ask about anything already decided here.
- Order of authority: this spec, then `Personal Website Design Prototype.html`, then the original brain dump.
- The prototype is a visual reference only. It is a bundled design-tool export with a fixed 1440px width: **do not copy its code.** Open it in a browser to see the design.
- Keep it small. No CMS, database, analytics, contact form, dark mode or animation library.
- Don't invent copy, links or facts.
- Don't change the live domain or deploy to production without Ben's approval.

## 1. Goal
A simple one-page personal site that shows who Ben is, what he has done, what he's interested in, and how to reach him. Visitors are likely to arrive from Instagram, so phones matter as much as desktop. A writing section comes later.

## 2. Tech stack
| Need | Choice |
|---|---|
| Framework | Astro (latest stable, 7.x as of Dec 2026), static output, TypeScript |
| Runtime | Node 22 LTS, latest patch |
| Styling | Plain CSS with custom properties. No Tailwind, no UI kit |
| Font | Akt from Google Fonts, weights 300 and 400, `display=swap` |
| Images | `astro:assets` (`<Image />`) for resizing and compression |
| JavaScript | Only the timeline drag-to-scroll script |
| Hosting | Vercel |
| Domain | benkronfeld.com (Ben owns it) |

## 3. Architecture
```
/
├─ public/
│  ├─ resume.pdf
│  └─ favicon
├─ src/
│  ├─ assets/            images, renamed as in section 7
│  ├─ data/
│  │  ├─ links.ts        social, resume and email links
│  │  ├─ timeline.ts     experience entries
│  │  └─ media.ts        current book and video
│  ├─ components/        Header, Intro, Timeline, Media, Footer
│  ├─ layouts/Base.astro head, meta, font, global styles
│  ├─ pages/index.astro
│  └─ styles/global.css
└─ SPEC.md
```
- Updating the timeline or media should mean editing one data file and adding an image.
- Writing (**not in this version**): later add a Markdown content collection in `src/content/writing/` and pages at `/writing`. Don't add an empty page or nav link now.

## 4. Page content (use verbatim)

### Header
**Ben Kronfeld** (links to `/`) · Instagram · LinkedIn · GitHub · Resume

| Link | URL |
|---|---|
| Instagram | https://www.instagram.com/bkron.ai/ |
| LinkedIn | https://www.linkedin.com/in/benkronfeld/ |
| GitHub | https://github.com/benkronfeld |
| Resume | `/resume.pdf` |
| Levyr | https://www.levyr.network/ |
| Email | mailto:ben.e.kronfeld@gmail.com |

### Intro (photo to the right on desktop)
> I’m Ben Kronfeld, a 19-year-old content creator and aspiring founder from New Jersey, USA.
>
> In the fall, I realized I was destined to work in a startup environment. Now, I’m documenting my journey on [Instagram].
>
> Aside from content creation, I enjoy building software. I’m currently working to open-source my networking platform, Levyr, because I believe great networking applications shouldn’t cost an arm and a leg.
>
> Feel free to reach out at [ben.e.kronfeld@gmail.com]. I’m a quick replier.

Link "Levyr" (underlined) to https://www.levyr.network/.

### Experience (oldest first)
| # | Date | Title | Description | Image |
|---|---|---|---|---|
| 1 | Sep 2021 | Enroll at Northern Valley Demarest | Played baseball, made some friends, and studied occasionally. | `nvd.png` |
| 2 | Sep 2021 | BKron Eats | Started a food review Instagram page. My main identity throughout high school. | `IMG_6679.png` |
| 3 | Oct 2023 | Lumegrip | Built an e-commerce store with my friend selling grip-strength products. $2k in revenue over 7 months. | `LumegripIcon.png` |
| 4 | Jun 2025 | Growth at Radiance | Joined my step-aunt’s company, Radiance, as a growth intern, making social media campaigns and doing business dev tasks. | `www.withradiance.com-256x256.png` |
| 5 | Aug 2025 | Enroll at Lehigh | Enrolled at Lehigh as a business analytics and marketing major. Made great friends, joined a fraternity (Delta Upsilon), and got decently involved. | `LehighLogo.jpg` |
| 6 | Aug 2026 | AI Club | Alumni relations chair and Swiss Army knife for Lehigh’s AI club. | `Aiclub.jpg` |
| 7 | Dec 2026 | Content creation | Started posting content chasing my dream of building or joining a startup full-time. | `blue_marble.jpg` |
| 8 | Jan 2027 | Levyr | Currently building Levyr, an open-source networking application to replace expensive outreach platforms. Releasing January 2027. | `Levyr_Icon_Black.png` |

### Media
- **What I’m reading:** *Burn Rate: Launching a Startup and Losing My Mind* by Andy Dunn. Cover: `burnrate.jpg`. Cover links to https://www.barnesandnoble.com/w/burn-rate-andy-dunn/1139996505
  > Recounts how Andy Dunn built Bonobos while living with bipolar disorder, and what that showed him about startup pressure and mental health.
- **What I’m watching:** *How to build a personal brand from zero*. Thumbnail: `minothumbnail.jpg`. Thumbnail links to https://www.youtube.com/watch?v=_Z2_xCCmmiE
  > Content expert Mino Lee shows how to build a personal brand in 2027.

### Footer
© Ben Kronfeld 2026 · Instagram · LinkedIn · GitHub · Resume
(Generate the year at build time.)

## 5. UI/UX

### Color and type
```css
--bg: #FFFFFF;
--text: #000000;
--accent: #0F52BA;      /* sapphire: hover/focus only */
--placeholder: #F0F0F0;
--rule: #808080;        /* section lines */
font-family: 'Akt', sans-serif;
```
- Sapphire appears **only** when hovering or keyboard-focusing the name or a linked text. Nothing is blue at rest.
- Name: 40px / 400 / line-height 1.2
- Section headings (Experience, Media): 20px / 400 / 1.3
- Header and footer links: icons (30px box), black at rest, sapphire on hover
- Body, timeline titles, media headings, footer: 16px / 300 / 1.5 (media headings 1.3)
- Every link opens in a new tab (`target="_blank" rel="noopener"`).
- Links in body text are underlined.

### Desktop layout (from the prototype)
- Content max-width 825px, centered, 60px side padding (945px overall).
- Header: name left, icon links right (16px apart), 1.5px gray (#808080) rule below.
- Intro: grid `1fr 240px`, 60px column gap, photo 240 wide and as tall as the bio, 0.5px gray rule below. Paragraph gap 24px.
- Experience: horizontal, side-scrolling timeline. Each item is half the content width, centered text, in order: date, 54×54 image box (no border, 10% radius), title, description (372px wide, at least 40px between neighbours). A 1px line runs through the image centers, stopping 16px short of each box. Hidden scrollbar, `cursor: grab`, click-and-drag scrolls. 0.5px gray rule below.
- Media: book and video side by side, each image with only its description beside it (no titles). Cover and thumbnail are the same height (144px). The book description fits that height; the video description is 182px wide and ends at the right edge. 16px gap between image and text, at least 56px between the two columns.
- Footer: 0.5px gray rule above, copyright left, links right.
- Every section, header and footer included, has equal top and bottom padding: 57px (44px below 900px). Exception: the header's bottom padding is half that, so its rule sits closer to the name. In Experience and Media the heading sits 16px under the rule above, inside the top padding, with 32px between the heading and the content. The content keeps equal space above and below (74px). On desktop the timeline has one line less bottom padding, so the two-line entries shown first look centred.
- Page height follows content.

### Phone and smaller screens
- **Below 900px:** everything in one column, at most 480px wide and centered. Header, footer and photo are centered.
  - Header: name, then links that wrap.
  - Intro: photo below the text, full width up to 384px.
  - Timeline: **vertical**, image boxes and line down the left, date/title/description to the right. No sideways scrolling.
  - Media: book, then video; thumbnail scales to full width at 16:9.
  - Footer: stacked.
- Suggested phone sizes: side padding 24px, name 40px, headings 20px, body 16px.
- **900px and up:** the desktop layout.
- No horizontal page scroll at any width from 320px up.

### Accessibility
- Semantic landmarks and one `h1` (the name). Timeline is an `ol`.
- Alt text on every meaningful image.
- Timeline scrolls by keyboard and trackpad, not only by dragging.
- Visible focus states. Tap targets at least 44px on phones.

## 6. SEO and sharing
- Title: `Ben Kronfeld`
- Description: `Content creator and aspiring founder from New Jersey.`
- Canonical URL `https://benkronfeld.com`, Open Graph and Twitter tags, a 1200×630 share image (name in Akt on white), favicon, `sitemap.xml`, `robots.txt`.

## 7. Assets (currently in the project folder root)
| File | Rename to | Use / handling |
|---|---|---|
| `IMG_1954.jpeg` | `ben.jpg` | Intro photo. 5 MB portrait: crop to about 16:15, head to mid-thigh, keep the face in frame |
| `nvd.png` | `northern-valley.png` | Timeline, `contain` |
| `IMG_6679.png` | `bkron-eats.png` | Timeline, `contain` |
| `LumegripIcon.png` | `lumegrip.png` | Timeline, `cover` |
| `www.withradiance.com-256x256.png` | `radiance.png` | Timeline, `cover` |
| `LehighLogo.jpg` | `lehigh.jpg` | Timeline, `contain` on a matching brown background |
| `Aiclub.jpg` | `ai-club.jpg` | Timeline, `cover`. Only 150px, so may look soft on high-density screens |
| `Levyr_Icon_Black.png` | `levyr.png` | Timeline, `cover` |
| `burnrate.jpg` | `burn-rate.jpg` | Book cover |
| `minothumbnail.jpg` | `watching.jpg` | Video thumbnail |
| `Ben Kronfeld Resume Final.pdf` | `public/resume.pdf` | See the privacy note below |
| `blue_marble.jpg` | `content-creation.jpg` | Timeline, `cover`. Ben's Instagram profile photo |

**Privacy:** the resume PDF shows a phone number, town and ZIP, and school email. Publish a web copy without the phone number and ZIP unless Ben says otherwise. Strip location metadata from the photo, and keep the original resume and photo out of the Git repo.

## 8. Deployment
1. `git init`, push to GitHub, import as a new Vercel project (Astro preset).
2. Check the Vercel preview URL on a phone and a desktop. Get Ben's approval.
3. In the new project's domain settings, add `benkronfeld.com` and `www.benkronfeld.com`. Vercel should offer to move them from the old project. Accept, and set `www` to redirect to the apex.
4. Verify HTTPS and every link on the live domain. Keep the old project until this passes.

## 9. Done when
- [ ] All copy matches section 4 and every link opens the right place
- [ ] Looks right at 375px, 768px, 1024px and 1440px
- [ ] Horizontal timeline on desktop, vertical below 900px
- [ ] Blue appears only on hover and focus
- [ ] Resume opens; no placeholder text is visible
- [ ] Lighthouse 95+ on performance, accessibility and SEO (mobile)