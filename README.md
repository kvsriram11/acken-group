# Group Website: Design Notes

A proposed website for the **Information Security & Digital IC Testing Research Group** (Dr. John M. Acken, ECE, Portland State University).

Prepared by Venkata Sriram Kamarajugadda as a starting point to combine with any existing work on a group site. Everything here can change.

---

## 1. How to view it

- **Easiest:** open `index.html` in any browser by double-clicking it.
- **Like a real website:** in this folder, run `python -m http.server 8765` and go to http://localhost:8765.

The site needs no build step, framework or database. It is plain HTML, CSS and a little JavaScript, so it runs on any free static host: GitHub Pages, Netlify, or PSU's web space at `web.cecs.pdx.edu/~username`.

---

## 2. Pages

Each page is its own file. The site does not use one long scrolling page.

| Page | File | What it shows |
| --- | --- | --- |
| Home | `index.html` | Welcome text, an "At a Glance" box, current research tracks, recent publications, books |
| Research | `research.html` | Six current research tracks, each with a guiding question, keywords, collaborators and recent papers. A closing section says Dr. Acken welcomes new projects. |
| People | `people.html` | Dr. Acken's profile and career, then PhD students, graduate students (thesis and non-thesis tracks), undergraduates and collaborators. Clicking a tile opens a full profile. |
| Publications | `publications.html` | 69 papers from 1978 to 2026, grouped by year, with search and topic filters |
| Books | `books.html` | Four co-authored textbooks with a description, chapter list and publisher link |
| Research Night | `research-night.html` | The weekly Wednesday meeting: the next date (calculated automatically), what members present, upcoming sessions and how to sign up |
| Join the Group | `join.html` | Options by degree level, recommended courses, and how to get started |

---

## 3. Design choices

The aim is a site that looks like a serious university research group: calm, readable, and in PSU's identity. It should not look like a startup landing page.

**Colors.** These are taken from the PSU logo and used as solid colors, with no gradients.
- PSU green `#5F810E`: top bar, buttons, rules and highlights
- Darker green `#4E6B0B`: link text (6.1:1 contrast on white)
- Near-black `#1A1A1A`: text. Charcoal `#262626`: footer
- White and light gray `#F7F7F5`: backgrounds

**Typefaces.**
- Headings: *Source Serif 4*, a traditional academic serif.
- Body: *Source Sans 3*, a clean and readable sans-serif.
- Both load free from Google Fonts. Without internet the site falls back to Georgia and Segoe UI.

**Layout.**
- A green university bar at the top, the full group name, then a plain menu. The current page is underlined.
- Light theme only. Square corners, thin dividing lines, generous spacing.
- Body text is 18px for comfortable reading.
- Works on phones: the menu collapses into a "Menu" button.

**Accessibility.** These follow Apple's Human Interface Guidelines as general principles:
- Text contrast meets WCAG AA.
- Every button and link is at least 44px tall.
- A visible focus outline shows for keyboard users.
- The profile animation turns off for visitors who choose reduced motion.

**One interactive detail.** On the People page, clicking a tile makes it grow out of the grid into a large profile card with bio, contact, profile links and that person's papers. Escape, the × button or a click outside shrinks it back.

---

## 4. Files and how to edit them

```
index.html, research.html, people.html, publications.html,
books.html, research-night.html, join.html     the pages
assets/styles.css    all styling: colors, typefaces, layout
assets/site.js       shared header, menu and footer, research-track names, book list
assets/people.js     the group roster (edit this to add or update members)
assets/pubs.js       publication list (generated from OpenAlex)
```

**Add or update a member.** Edit `assets/people.js`. Each person is one line, for example:

```js
{ name: 'Jane Doe', group: 'phd', topic: 'PUF reliability',
  bio: 'Two or three sentences.', email: 'jdoe@pdx.edu',
  links: { linkedin: 'https://...', scholar: 'https://...' } },
```

- `group` is one of `phd`, `ms-thesis`, `ms-nonthesis`, `ug` or `collab`.
- Only `name` and `group` are required.
- Add emails only with the person's permission.

**Change the header, footer or menu.** Edit `assets/site.js`. It writes the header and footer into every page, so one change updates all of them.

**Add a book.** Add an entry to `BOOKS` in `assets/site.js`.

**Publications.** `assets/pubs.js` was generated from Dr. Acken's [OpenAlex record](https://openalex.org/A5060918291) and tagged by topic. Papers can also be added by hand in the same format.

---

## 5. Still to do

- [ ] Research topic, short bio and (with permission) email and links for each student
- [ ] Status of Kristi Rahman, Midrar Adham, Rasika Joshi, Sean Stalley, Cody Tews and Hareesh Reddy Emani
- [ ] A photo of Dr. Acken, and of members who want one
- [ ] Research Night time and room, and an archive of past talks and slides
- [ ] Dr. Acken to confirm his biography, career timeline and the research tracks
- [ ] Choose hosting (PSU web space or GitHub Pages) and who maintains the site

---

## 6. Working together

Suggested approach:
1. Compare this design with the existing site and keep the best of each: content, structure and look.
2. Agree on one design and one shared GitHub repository so both of us can edit.
3. Split the work by page or section, and show Dr. Acken one combined version.
