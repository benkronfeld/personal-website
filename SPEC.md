# benkronfeld.com — Project Spec

## 0. Instructions for the AI building this
- Read this whole file, then build. Don't ask about anything already decided here.
- Order of authority: this spec, then the original brain dump.
- `Personal Website Design Prototype.html` was the starting point and is now outdated: the design has moved well away from it. **Do not copy its code or restore its sizes.**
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
├─ public/              resume.pdf, favicon.ico, favicon.svg, apple-touch-icon.png, og.png, robots.txt
├─ src/
│  ├─ assets/           images, renamed as in section 7
│  │  └─ icons/         header and footer link icons
│  ├─ data/
│  │  ├─ links.ts       social, resume and email links, with their icons
│  │  ├─ timeline.ts    experience entries
│  │  └─ media.ts       current book and video
│  ├─ components/       Header, IconLinks, Intro, Timeline, Media, Footer
│  ├─ layouts/Base.astro head, meta, font, global styles
│  ├─ pages/            index.astro, sitemap.xml.ts
│  └─ styles/global.css
├─ astro.config.mjs     site URL and font
└─ SPEC.md
```
- Updating the timeline or media should mean editing one data file and adding an image.
- The intro copy is written directly in `Intro.astro`.
- Writing (**not in this version**): later add a Markdown content collection in `src/content/writing/` and pages at `/writing`. Don't add an empty page or nav link now.

## 4. Page content (use verbatim)

### Header
**Ben Kronfeld** (links to `/`) · Instagram · LinkedIn · GitHub · Resume (the four links are icons, labelled with these names)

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
> In the fall, I realized I wanted to work in a startup environment. Now, I’m documenting my journey on [Instagram].
>
> Aside from content creation, I enjoy building software. I’m currently working to open-source my networking platform, Levyr, because I believe great networking applications shouldn’t cost an arm and a leg.
>
> Feel free to reach out at [ben.e.kronfeld@gmail.com]. I’m a quick replier.

Link "Levyr" to https://www.levyr.network/.

### Experience (oldest first)
| # | Date | Title | Description | Image |
|---|---|---|---|---|
| 1 | Sep 2021 | Enroll at Northern Valley Demarest | Played baseball, made some friends, and studied from time to time. | `nvd.png` |
| 2 | Sep 2021 | BKron Eats | Started a food review Instagram page. My main identity throughout high school. | `IMG_6679.png` |
| 3 | Oct 2023 | Lumegrip | Built an e-commerce store selling grip-strength products. $2k in revenue over 7 months. | `LumegripIcon.png` |
| 4 | Jun 2025 | Growth at Radiance | Joined my step-aunt’s company, Radiance, as a growth intern, making social media campaigns. | `www.withradiance.com-256x256.png` |
| 5 | Aug 2025 | Enroll at Lehigh | Enrolled as a business analytics and marketing major. Made friends, joined a frat, and got involved. | `LehighLogo.jpg` |
| 6 | Aug 2026 | AI Club | Alumni relations chair and Swiss Army knife for Lehigh’s biggest student organization. | `Aiclub.jpg` |
| 7 | Dec 2026 | Content creation | Started posting content chasing my dream of building or joining a startup full-time. | `blue_marble.jpg` |
| 8 | Jan 2027 | Levyr | Building Levyr, an open-source networking platform to replace expensive outreach tools. | `Levyr_Icon_Black.png` |

### Media
Section heading "Media", then "What I’m reading:" and "What I’m watching:". The titles and author below are used in alt text only; they are not shown.
- **What I’m reading:** *Burn Rate: Launching a Startup and Losing My Mind* by Andy Dunn. Cover: `burnrate.jpg`. Cover links to https://www.barnesandnoble.com/w/burn-rate-andy-dunn/1139996505
  > Recounts how Andy Dunn built Bonobos while living with bipolar disorder, and what that showed him about startup pressure and mental health.
- **What I’m watching:** *The Social Network*. Image: `maxresdefault.jpg`, with a near-square crop below 900px (top stretched so the whole title fits). The image links to https://www.imdb.com/title/tt1285016/
  > Follows Mark Zuckerberg’s creation of Facebook and the two lawsuits that fractured his friendships.

### Footer
© Ben Kronfeld 2026 · the same four icon links as the header
(Generate the year at build time.)

## 5. UI/UX

### Color and type
```css
--bg: #FFFFFF;
--text: #000000;
--accent: #0F52BA;      /* sapphire */
--instagram: linear-gradient(to right, #833ab4, #fd1d1d, #fcb045);
--iridescent: linear-gradient(135deg, #ff8575 0%, #ff866f 1.4%, #ff866a 2.8%, #ff8764 4.3%, #ff875d 5.7%, #ff8856 7.1%, #ff894e 8.5%, #ff8946 9.9%, #fe8a3d 11.3%, #fd8c34 12.8%, #fc8d29 14.2%, #fb8e1b 15.6%, #f99000 17%, #f49300 18.3%, #f09700 19.7%, #ec9a00 21%, #e79c00 22.3%, #e39f00 23.7%, #dfa100 25%, #dba400 26.3%, #d7a600 27.7%, #d3a800 29%, #ceab00 30.3%, #caad00 31.7%, #c5af00 33%, #bfb200 34.4%, #b9b400 35.8%, #b3b700 37.3%, #abb900 38.7%, #a3bc00 40.1%, #9abf00 41.5%, #8fc200 42.9%, #82c500 44.3%, #71c900 45.8%, #5dcc18 47.2%, #42cf2b 48.6%, #00d23a 50%, #00d06b 51.4%, #00ce85 52.8%, #00cc98 54.3%, #00cba6 55.7%, #00cab2 57.1%, #00c8bd 58.5%, #00c7c7 59.9%, #00c5d0 61.3%, #00c4da 62.8%, #00c2e3 64.2%, #00c0ee 65.6%, #00befa 67%, #29bcfd 68.3%, #3ebaff 69.7%, #51b7ff 71%, #5eb5ff 72.3%, #6ab3ff 73.7%, #73b1ff 75%, #7cafff 76.3%, #83adff 77.7%, #8aabff 79%, #91a8ff 80.3%, #98a6ff 81.7%, #9ea4ff 83%, #a3a2ff 84.4%, #a8a0ff 85.8%, #ad9eff 87.3%, #b29bff 88.7%, #b899ff 90.1%, #bd96ff 91.5%, #c393ff 92.9%, #c98fff 94.3%, #d08bff 95.8%, #d787ff 97.2%, #df81ff 98.6%, #e77aff 100%);
--placeholder: #F0F0F0;
--rule: #808080;        /* section lines */
font-family: 'Akt', sans-serif;
```
- At rest the only colour in the text is on the three bio links: Instagram has the Instagram gradient, Levyr the iridescent gradient, the email address sapphire. Otherwise sapphire appears only on hover or keyboard focus: the name, icons and focus outlines.
- The favicon and touch icon are a plain square, no initials or other mark, filled with the `--iridescent` gradient.
- Name: 40px / 400 / line-height 1.2
- Section headings (Experience, Media): 20px / 400 / 1.3
- Body, timeline titles, media headings, footer: 16px / 300 / 1.5 (media headings 1.3)
- Header and footer links: icons in a 30px box, 40px apart, black at rest, sapphire on hover
- Bio links are not underlined at rest. On hover or keyboard focus a 1.5px underline in the link's own colour wipes in from left to right (0.3s; instant with reduced motion). In forced-colors mode they are plain underlined links.
- Every link opens in a new tab (`target="_blank" rel="noopener"`).

### Section spacing
- Section padding is 57px (44px below 900px), top and bottom, on the intro and footer.
- The header has that padding on top and half of it at the bottom, so its rule sits closer to the name.
- Experience and Media: the heading sits 16px under the rule above, inside the top padding, with 32px between heading and content. The content has equal space above and below (74px).
- On desktop the timeline has one line (24px) less bottom padding, so the two-line entries shown first look centred.

### Desktop layout (900px and up)
- Content max-width 825px, centered, 60px side padding (945px overall). Page height follows content.
- Header: name left, icons right, 1.5px gray rule below.
- Intro: grid `1fr 240px`, 60px column gap, paragraph gap 24px. The photo is 240px wide and as tall as the bio (cropped to fill, positioned 55% from the left). 0.5px gray rule below.
- Experience: horizontal, side-scrolling timeline. Each item is half the content width, centered text, in order: date, 54×54 image box (no border, 10% radius; the artwork is scaled to 75% inside it, on a fill matching the image’s own background; the Levyr artwork is 25% larger than the rest, at 93.75%), title, description (372px wide, at least 40px between neighbours). A 1px black line runs through the image centers, stopping 16px short of each box. Hidden scrollbar, `cursor: grab`, click-and-drag scrolls. 0.5px gray rule below.
- Media: book and video side by side, each image with only its description beside it. Cover (2:3) and thumbnail (16:9) are both 144px tall. The book description is 192px wide and the film description 156px, so each is 6 lines, as tall as its image. 16px gap between image and text, at least 56px between the two columns.
- Footer: 0.5px gray rule above, copyright left, icons right.

### Phone and smaller screens (below 900px)
- One column, at most 480px wide and centered. Side padding 24px; type sizes are the same as desktop.
- Header: name, then icons, centered.
- Intro: photo below the text, centered, full width up to 384px, 16:15.
- Timeline: **vertical**, image boxes and line down the left, date/title/description to the right, with the top of the date level with the top of the box. No sideways scrolling.
- Media: book, then video, 48px apart. Each description sits to the right of its image and is as tall as it: the cover is 96×144 and the film image 156×144, each with 6 lines of text (sizes at a 375px screen). Image, gap and description text scale together with the screen width, up to a 360px row, so the lines wrap the same way everywhere. Recheck the heights if a description changes.
- Footer: copyright above icons, centered.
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

## 7. Assets
Originals are kept out of Git. Processed copies, with metadata stripped, are what the site uses.

| Original | Used as | Use / handling |
|---|---|---|
| `Images/IMG_1954.jpeg` | `ben.jpg` | Intro photo. Cropped to 16:15, head to thighs, face in frame |
| `Images/nvd.png` | `northern-valley.png` | Timeline, `contain` |
| `Images/IMG_6679.png` | `bkron-eats.png` | Timeline, `contain`. Empty margin cropped so the logo is readable |
| `Images/LumegripIcon.png` | `lumegrip.png` | Timeline, `cover` |
| `Images/www.withradiance.com-256x256.png` | `radiance.png` | Timeline, `cover` |
| `Images/LehighLogo.jpg` | `lehigh.jpg` | Timeline, `contain` on a matching brown background (#542104) |
| `Images/Aiclub.jpg` | `ai-club.jpg` | Timeline, `cover`. Only 150px, so may look soft on high-density screens |
| `Images/blue_marble.jpg` | `content-creation.jpg` | Timeline, `cover`. Ben's Instagram profile photo |
| `Images/Levyr_Icon_Black.png` | `levyr.png` | Timeline, `cover` |
| `Images/burnrate.jpg` | `burn-rate.jpg` | Book cover |
| `Images/minothumbnail.jpg` | `watching.jpg` | Video thumbnail |
| `square-instagram-brands-solid.png` (root) | `icons/instagram-square.png` | Link icon |
| `linkedin-brands-solid.png` (root) | `icons/linkedin.png` | Link icon |
| `github-brands-solid.png` (root) | `icons/github.png` | Link icon |
| `file-lines-solid.png` (root) | `icons/resume.png` | Link icon |
| `Ben Kronfeld Resume Final.pdf` (root) | `public/resume.pdf` | See the privacy note below |

Files in `Used as` are in `src/assets/` unless a folder says otherwise.

**Privacy:** the resume PDF shows a phone number, town and ZIP, and school email. Publish a web copy without the phone number and ZIP unless Ben says otherwise. Strip location metadata from the photo, and keep the original resume and photo out of the Git repo.

## 8. Deployment
1. Import https://github.com/benkronfeld/personal-website as a new Vercel project (Astro preset).
2. Check the Vercel preview URL on a phone and a desktop. Get Ben's approval.
3. In the new project's domain settings, add `benkronfeld.com` and `www.benkronfeld.com`. Vercel should offer to move them from the old project. Accept, and set `www` to redirect to the apex.
4. Verify HTTPS and every link on the live domain. Keep the old project until this passes.

## 9. Done when
- [ ] All copy matches section 4 and every link opens the right place
- [ ] Looks right at 375px, 768px, 900px and 1440px
- [ ] Horizontal timeline on desktop, vertical below 900px
- [ ] Blue appears only on hover and focus
- [ ] Resume opens; no placeholder text is visible
- [ ] Lighthouse 95+ on performance, accessibility and SEO (mobile)