# gianlucacaico.com: project manual

Personal website of Gianluca Caico, a design and CX leader (not a developer) who mostly works from a phone.
Explain anything technical in one plain sentence. Never ask him to run code locally.
This file is not published (see `_config.yml`). Keep it current whenever the structure changes.

## Working agreement (the human gate)

- **Nothing goes live without explicit approval.** Before any publish, show the exact current and proposed wording side by side, plus mobile and desktop previews. Approval for one change does not carry over to the next.
- **One change per commit**, with a plain-English commit message. If asked how to roll back, explain it (see "Rolling back").
- **After every publish, verify the change on the live site**, not just in the repo (`bash tools/health.sh` plus a live preview of the changed view).
- **Never delete or edit `CNAME`.** Never remove the link preview tags (meta description, Open Graph, Twitter). Do not touch anything related to DNS or email (Squarespace DNS, Google Workspace, SPF, the GitHub Pages verification TXT record). None of it lives in this repo, and it should never need changing.
- **Never add a `.nojekyll` file.** It switches off the `_config.yml` exclusions and would publish CLAUDE.md and tools/.
- **If unsure about a fact, client detail or design decision, ask.** Do not guess.
- **Every change goes through a pull request.** Merging the pull request is what puts it live, and only happens after explicit approval (via `/publish`, or Gianluca tapping Merge himself). Never push directly to `main`.
- **Agents run only when Gianluca says so.** Never start an agent (the navigation agent or any other), a scheduled task or a background run on your own initiative, from a schedule or a hook, or because another agent suggested it. Suggesting one in a line is fine; running it is his call. The navigation agent also asks for his approval at every launch (`.claude/settings.json`).

## Content rules

- **Australian English** (organisation, centred, programme where already used, colour, prioritise).
- **Never use em dashes** anywhere: copy, metadata, commit messages, code comments. Use a colon, comma, full stop or "to" instead.
- **Ranges use "to"**, dates included: "2024 to 2026", "Oct 2022 to present", "~20 to 30%" (Gianluca's rule, December 2026). No en dashes in copy either.
- **Voice** for posts and new copy: bold, strategic, evidence-led, outcome-first, short paragraphs, plain language. The `gianluca-thought-leadership-voice` skill, if available, captures this voice.
- **Plain words over jargon** (December 2026, for a design leader or talent partner skimming on a phone): "A person decides" and "Agents prepare", not "human gate" and "agentic lane"; "ongoing partnership", not "trusted partner"; "finding" with "its source", not "atomic claim" or "lineage". Keep "evidence ledger" and "dynamic blueprinting", but explain each once per page. Lead with agentic AI only where it is central to the story (Generation Life, Omnia agentic design); elsewhere lead with the service design, CX or operating model work, and give AI one mention where it helped. Card and timeline headings say what kind of work it was.
- **Accuracy over flattery.** The experience design approach builds on the industry-standard double diamond and human-centred design. Gianluca helped Bound's team sharpen the agentic roles within it; he did not create the model. Never overclaim authorship, results or roles.
- **Messaging in metadata and evergreen copy must age well**: no "14 years" or other dated figures there. The homepage hero is the exception; Gianluca reviews it himself.
- **Bylines and bios by date:** posts dated 2025 onwards use the byline "Gianluca Caico, Omnia Enterprise", and their author bio describes Bound as "part of Omnia Enterprise within The Omnia Collective". Posts before 2025 keep the plain "Gianluca Caico" byline and their existing bio.
- **Client confidentiality:** before adding any newly named client with figures or outcomes, flag it and ask him to confirm it is cleared to share. Clients already on the site: NAB, Westpac, Bupa, Generation Life, Protecht, AGL, AFL.

## How changes flow (branches and pull requests)

One conversation, one change, one branch, one pull request.

1. **Branch.** Start from the latest `main`: `git fetch origin main && git checkout -b claude/<short-description> origin/main` (unless the session has already set up a branch for you).
2. **Draft and preview** with `/edit` or `/new-post`: wording table plus mobile and desktop screenshots in the conversation.
3. **Open the review page.** Commit with a plain-English message, push the branch, write the body to a file in the scratchpad, then `gh api repos/gianlucacaico/gianlucacaico.github.io/pulls -f title="<plain-English title>" -f head=<branch> -f base=main -F body=@<body file>`. The `gh pr ...` commands are blocked in these sessions (GitHub GraphQL is not available), so always use `gh api` (GitHub's REST API) for pull requests. The body says, in plain English: what changes, the Current / Proposed wording table, which pages to look at, and "Nothing is live until this is merged." Screenshots stay in the conversation, because GitHub's API cannot attach images. Revisions are pushed to the same branch.
4. **Approve and merge.** After Gianluca approves, `/publish` squash-merges the pull request (one commit per change on `main`), waits for the deploy and verifies the live site. If he taps Merge himself in the GitHub app, still verify live (`/health` plus a live preview).
5. **One change at a time is safest.** Posts are separate files, so a new post and an unrelated edit rarely clash, but two pull requests editing the same page or template can. If another pull request is open on the same file, finish it first or rebase onto `main` after it merges, then re-preview.

## Hosting and deploy facts

- Repo: `gianlucacaico/gianlucacaico.github.io` (personal account, not Bound). Default branch `main`.
- Live at https://gianlucacaico.com, HTTPS enforced. `www` redirects to the main domain.
- GitHub Pages deploys automatically from `main` via the default "pages build and deployment" workflow (Jekyll on). A push is live in about a minute. Check progress with `gh run list -R gianlucacaico/gianlucacaico.github.io -L 3`.
- Pages serves with `cache-control: max-age=600`, so add a query string such as `?v=<timestamp>` when checking a fresh deploy.
- The site is built by Jekyll (GitHub Pages' standard plugins, production mode). Every page uses `_layouts/default.html`, which pulls in `_includes/head.html`, `nav.html` and `footer.html`; posts use `_layouts/post.html` on top. Never write `{{` or `{%` in copy, because Jekyll treats them as template code. Folders starting with `_` (`_layouts`, `_includes`, `_posts`) are never published as-is.
- Addresses: `/` home, `/work`, `/work/<slug>` for each case study, `/blog/` (note the closing slash: `blog/` is also the folder holding the posts), `/blog/<slug>` for each post, `/sitemap.xml`, `/robots.txt` (both made by the jekyll-sitemap plugin) and `404.html` for missing pages. Old `#/...` addresses are redirected by a one-line script at the top of `_includes/head.html`.
- `/work` stays without a closing slash although `work/` is also the folder holding the case studies: GitHub Pages serves `work.html` before looking in a folder of the same name, and the tools' local servers copy that rule.
- A post dated in the future is not published until the site is next built after that date (a build happens on every merge to `main`).
- GitHub Pages also publishes `assets/css/style.css` from its default theme. Nothing uses it; leave it.
- Jekyll turns loose `.md` files into public pages, so every new non-site file must be added to `exclude:` in `_config.yml` (dot-folders such as `.claude/` are already excluded).
- `gianlucacaico.com/design-system/` is a separate site: the `gianlucacaico/design-system` repo (the GC kit, a design system reverse engineered from this site, with its docs and playground). GitHub Pages serves it under this domain because this repo owns the domain, so it needs no DNS change. The footer's bottom line links to it, and its header and footer link back (decided November 2026). `tools/check-views.js` confirms that link answers but does not crawl it, because the design system has its own checks. Never add a page or folder called `design-system` here, or the two could clash.
- **This site and the design system check each other.** `node tools/drift.js` here compares this site's tokens (and its artwork template) with the design system's published `tokens.json`, and runs in `tools/health.sh` after every publish. The design system's own drift check compares its tokens with this site's live stylesheet. If a change here alters a colour, card art or layout token, or a colour in the artwork, run `node tools/drift.js` before opening the review page. Any DRIFT means one side needs to follow: ask Gianluca which is right, and if it is this site, the design system needs its own follow-up change in its repo.
- Domain registered at Squarespace, which hosts DNS. Email on Google Workspace. Hands off.
- Cloud sessions should use the **gianlucacaico.github.io** environment, which allows `gianlucacaico.com` and `www.gianlucacaico.com`. The Default environment blocks them, so live checks would fail there.

### Files

| Path | What it is | Published? |
|---|---|---|
| `index.html` | Home page: all the homepage sections; "Latest thinking" fills itself from `_posts` | Yes, at `/` |
| `work.html` | Work page | Yes, at `/work` |
| `blog.html` | Blog page: featured post, recent posts and archive, all filled in from `_posts` | Yes, at `/blog/` |
| `_posts/YYYY-MM-DD-<slug>.md` | One file per blog post: details at the top, the text below | Yes, at `/blog/<slug>` |
| `404.html` | "Page not found" page | Shown for missing addresses |
| `_layouts/default.html` | Page shell: head, nav, page content, footer, script | Used in build |
| `_layouts/post.html` | Post page: header, byline, body, author bio, next-post card | Used in build |
| `_case_studies/<slug>.md` | One file per case study: details at the top, the story below | Yes, at `/work/<slug>` |
| `_layouts/case-study.html` | Case study page: breadcrumb, outcome hero, details, Problem / Strategy / Action / Result cards, body, request button, next case study | Used in build |
| `_includes/head.html` | Title, meta description, canonical, Open Graph and Twitter link preview tags (filled per page), old-address redirect, fonts, stylesheet | Used in build |
| `_includes/nav.html` | Desktop floating nav and mobile tab bar; highlights the current section from the page's `nav:` setting | Used in build |
| `_includes/footer.html` | Footer shared by every page: contact details, a site map (main pages, homepage sections, the two newest posts) and, in its bottom line, the link to the design system | Used in build |
| `_includes/post-row.html` | One row in a post list (homepage and blog page) | Used in build |
| `assets/css/site.css` | All styles and design tokens | Yes |
| `assets/js/site.js` | All interactions (filters, model, tabs, orbit, glass lens, nav) | Yes |
| `assets/img/` | Site photos as webp: `avatar`, `portrait`, `facilitating`, `personal` | Yes |
| `assets/img/blog/` | Each post's artwork, made by `tools/art.js`: `<slug>.webp` (banner), `<slug>-sm.webp` (list thumbnail), `<slug>.jpg` (link preview) | Yes |
| `assets/img/work/` | Each Work page project's pictogram (`<client>.svg`, 240x156), drawn to be cropped by its card | Yes |
| `assets/img/share/` | Link preview images for the Work and Blog pages (`work.jpg`, `blog.jpg`) and each case study (`case-<slug>.jpg`), made by `tools/art.js` | Yes |
| `assets/img/case-studies/<slug>/` | Screenshots and photos used inside a case study, as webp | Yes |
| `assets/embeds/` | Live artefacts shown inside a case study (one self-contained HTML file each, such as `generation-life-blueprint.html`), kept out of search results and the sitemap | Yes, but only reached through a case study |
| `assets/og-image.jpg` | 1200x630 link preview image (portrait card) for the homepage, and for any page without its own | Yes |
| `CNAME` | `gianlucacaico.com`. Never touch | Used by Pages |
| `_config.yml` | Site settings: address, timezone, default link preview description, post addresses, sitemap, quote handling, files not to publish | No |
| `CLAUDE.md` | This manual | No (excluded) |
| `tools/` | Build, preview, comparison, artwork and health-check scripts | No (excluded) |
| `tools/art/` | Source of the post and page artwork: one HTML file per image, plus shared `art.css`; case study previews are `case-<slug>.html`, sharing `case-study.css` and `case-study.js` | No (excluded) |
| `.claude/skills/` | Project slash commands: `/edit`, `/new-post`, `/preview`, `/health`, `/publish`, `/navigate`, `/navigator` | No (dot-folder) |
| `.claude/agents/navigator.md` | The navigation agent: runs the `/navigate` sweep end to end and reports back. Starts only when Gianluca says so (`/navigator`) | No (dot-folder) |
| `.claude/settings.json` | Claude Code project settings: asks Gianluca to approve every launch of the navigation agent | No (dot-folder) |

## Tools

Run from the repo root. The tools build the site with GitHub Pages' own Jekyll first (`bash tools/build.sh`, output in `tools/_site/`), so previews show exactly what GitHub will publish. In a fresh session the first build installs the builder and a local copy of the Inter font (a minute or two) unless the environment's setup script already has.

- `node tools/preview.js [view...] [--section ID] [--full] [--only mobile|desktop] [--live]`
  Screenshots at 390px (mobile) and 1280px (desktop), saved to `tools/previews/` (git-ignored). Views: `home`, `work`, `work/<slug>`, `blog`, `blog/<slug>`, or `all` (found automatically from `_posts` and `_case_studies`). Lazy images are loaded before the shot, so full-page screenshots are complete. `--section` takes a section id (`writing`, `record`, `timeline`...) or any CSS selector. `--live` shoots the live site. Inter is served from a local copy so the font always renders; the tool warns if it does not, or if the expected view is not showing. Motion is reduced so screenshots are stable.
  The mobile tab bar is fixed to the bottom of the screen, so it appears over section screenshots, as it would on a phone.
- `bash tools/health.sh`: checks the live site (domain, www, http to https, link preview tags and image, project files not public, every published file matches `main` as built by Jekyll, CNAME intact, no em dashes, sitemap, still in step with the design system, then the full page check below).
- `node tools/check-views.js [url | local]`: follows every internal link from the homepage (except the design system, which it only confirms answers) and checks each page (right view, images, no script errors, no em dashes, link preview tags pointing at the page's own address, link preview image loads), every in-page link target, every old `#/` redirect and the 404 page. `local` builds and checks the working copy.
- `bash tools/build.sh [source] [destination]`: build the site exactly as GitHub Pages does (Jekyll 3.10 via the `github-pages` gem in `tools/Gemfile`, installed to `tools/vendor/`, run from `tools/` so GitHub's standard plugins load, in production mode). Its output matches the live site byte for byte.
- `node tools/compare.js [--base <git ref>] [--after <folder>] [views...]`: before-and-after proof. Screenshots every view of `main` and of the working copy (or a built folder such as `_site`) at both sizes, full page, and reports any pixel that differs, saving red difference images to `tools/previews/compare/`. Run it for every change meant to leave the look unchanged, and quote its result in the pull request.
- `node tools/art.js [name...]`: turns the artwork in `tools/art/` into images. A post's file (`tools/art/<slug>.html`, `data-kind="post"`) becomes `assets/img/blog/<slug>.webp`, `-sm.webp` and `.jpg`; a page's file (`data-kind="share"`) becomes `assets/img/share/<name>.jpg`. Re-run it after editing any artwork, and re-run `blog` or `work` after adding a post or project if that page's link preview should show it.
- `node tools/drift.js [--live] [--tokens <file or URL>]`: compares this site's `:root` tokens and `tools/art/art.css` with the design system's tokens at gianlucacaico.com/design-system/tokens.json. Prints DRIFT for any token that differs or exists on one side only (exit code 1), and INFO for colours in the stylesheet or pictograms that are not tokens yet. `--live` checks the live stylesheet; `--tokens` compares with another tokens file, such as a design system branch's.
- `node tools/nav-map.js [--ds <folder>] [--live] [--shots]`: the navigation map. Crawls this site and the design system as one space (the design system under `/design-system/`, live by default or a local checkout with `--ds ../design-system`), from both front doors and the sitemap, at 390px and 1280px. Checks every page against the "Navigation standard" below and prints PASS / WARN / FAIL / INFO; FAIL (exit code 1) means a broken link, an in-page link with no target, or a page with no way home. Under "Page length and growth" it measures each page in phone screens and sections, counts menu links that jump within it, reads its history in git (the design system's too, with `--ds`) and projects its next 10 changes; WARN marks a long reference page to split into sub-pages. Saves the full map to `tools/previews/nav/map.json` and, with `--shots`, the top and end of every page to `tools/previews/nav/shots/`. The first step of `/navigate`.
- `tools/lib.js`: shared helpers (local server, local Inter, view list) used by the tools above.

To show previews to Gianluca, send the PNGs with the SendUserFile tool (mobile first).

## Architecture of the site

Phase 2 (approved: option A, Jekyll, no CMS) restructured the site in pull requests, each proven pixel-identical with `tools/compare.js`: photos moved to `assets/img/`, shared layout and assets split out, then real pages with clean addresses and one file per post.

Every page is `<!DOCTYPE html>` from `_layouts/default.html`: head (`_includes/head.html`), `<header class="topbar">` desktop nav and `<nav class="tabbar">` mobile tab bar (`_includes/nav.html`, shown under 760px), the page's single `<main data-view>`, the footer `<footer class="site" id="contact">` (`_includes/footer.html`), then `assets/js/site.js`. Find things by searching for the ids or classes below, not by line number.

**Home** (`index.html`, `<main id="view-home">`), sections in order:
- `.hero`: eyebrow, h1 with `.grad-word`, `.lede`, CTA row, portrait (`.hero-photo`, glass `.name-tag`), `.brands` "Partnered with" list. The hero h1 ("Over 14 years...") is the one place a dated figure is allowed.
- `.pov` (dark): facilitating photo plus approach statement.
- `#record`: "Outcomes I've driven", seven outcomes in Gianluca's own words as a list (`.record.record-list dl > dt/dd`: an arrow, the result in bold, how in grey). Keep his wording exactly.
- `#practice`: "What I help with", labelled "Service design and CX leadership". Three `.practice-points` (problems he solves, each with an example from a case study), then the EXD model as how he delivers it: an interactive model (`.m-node` pills and diamonds) controlling `.m-panel`s with Outcome / A person decides / Agents prepare `.m-lane`s.
- `#spotlight`: Dynamic blueprinting four-step tabs (`.fw-step` / `.fw-panel`), `.ev-outcomes`, `.ev-quote`.
- `#stack`: Tech ecosystem orbit (`.orbit-node` buttons with `data-name/phase/step/role`).
- `#timeline`: Career timeline (`.tl-row`), Bound engagements in `.bracket` with filter `.seg` and `<details class="eng" data-tags="ai growth platform">` cards, earlier roles in `.tl-more`, `.parallel` freelance row.
- `#credentials`: two `.cred-group`s plus `.personal` (photo and outside-work line).
- `#writing`: "Latest thinking", the two newest non-archive posts, generated from `_posts`.

The footer's site map links to `#record`, `#practice`, `#timeline` and `#credentials` by their headings: if a section's id or heading changes, update `_includes/footer.html` too (the page check fails on a link with no target).

**Work** (`work.html`, `<main id="view-work">`): `.page-head` (heading, lede and a capability line) with the animated `#ix` "From one insight to production" panel, then a filter `.seg.work-filter` (counts in `<small>`) and two `.work-group`s, each a `.section-head` h2 and its own `.work-grid`: "Full case studies" (the published case studies, in `order`) and "Work I talk through in conversation" (Westpac, Bupa, AGL, AFL, with a `.section-intro`). The filter works across both groups and hides a group it leaves empty. Each grid holds `.work-card`s (`data-industry="fs|health|energy|sport|saas"`; in `.work-art`: the `--art` industry colour, the project's pictogram `img.work-pic` filling the right side, the client name as text in `.big` top left, and the industry and year as plain text in `p.work-meta` bottom left; then a "Read the case study" orange button (`a.work-cta.work-cta-read`) to `/work/<slug>` where a case study exists, otherwise a conversation offer as a violet text mailto link (`a.work-cta`, subject "Conversation: <client>"): "Happy to talk it through", or for work under NDA "Delivered under NDA. Happy to talk through the approach and outcomes in conversation" (Westpac)). The two Omnia cards share the `--art-sport` colour and a "Professional services" filter (`data-industry="services"`).

**Case studies** (`_case_studies/*.md` with `_layouts/case-study.html`, `<main id="case-<slug>">`, `nav: work` automatically): `header.cs-head` (breadcrumb trail Home / Work / `short_title`, also given to search engines), `.cs-hero#outcomes`, the outcomes opener (the card's `--art` colour and pictogram, eyebrow "client · work_type", h1 title, `summary` as the governing sentence, then `dl.cs-outcomes`: at most three `outcomes`, each with its status label `.cs-o-k`), `dl.cs-meta` (client, industry, year, and a full-width `.cs-role` with `role` and the `role_detail` line), `ol.cs-glance` (five cards from `glance`: an unnumbered Outcomes card linking to `#outcomes`, then Problem, Strategy, Action and Result numbered 01 to 04), the `.prose.cs-prose` body, `.cs-ask` (a conversation offer: "Want to go deeper?" and a "Start a conversation" mailto), `.next-post` (next case study by `order`, wrapping round) and `.article-foot`. Link preview: `client: title` as og:title, `short_title` in the browser tab, `summary` as description, `share_image` and `share_alt` as the image.

**Blog** (`blog.html`, `<main id="view-blog">`): `.page-head`, then generated from `_posts`: the newest non-archive post as `.post-feature` (its artwork fills `.post-art`), the other non-archive posts in `.writing.post-list`, and posts with `archive: true` under "From the archive".

**Posts** (`_posts/*.md` with `_layouts/post.html`, `<main id="post-<slug>">`): `header.article-head` (breadcrumb trail `nav.crumbs`: Home / Blog / the post's `short_title`, also given to search engines as breadcrumb data; h1, byline, date, read time, topics, then the post's artwork as a `figure.article-hero` banner), `.prose` body, `.author` bio, `.next-post` card, `.article-foot` buttons.

**Link previews**: `_includes/head.html` fills the title, description, canonical address, Open Graph and Twitter tags for each page. Home uses the site description in `_config.yml`; Work and Blog set `description` in their front matter; posts use their `title` (as og:title), `short_title` (browser tab) and `summary` (description), with `og:type` article; case studies do the same, with og:title `client: title`. Preview images: each post uses its own artwork (`assets/img/blog/<image>.jpg`, from the post's `image` and `image_alt`); Work, Blog and each case study use `share_image` and `share_alt` from their front matter (`assets/img/share/`); the homepage, 404 and anything else use the portrait card `assets/og-image.jpg`.

**Navigation**: real links (`/`, `/work`, `/blog/`, `#contact`). Each page sets `nav: home|work|blog` in its front matter so the nav highlights the right tab (posts get `nav: blog` automatically). Links to homepage sections from other pages use `/#timeline`, `/#practice`.

### Navigation standard

What every page on both sites should do. `node tools/nav-map.js` checks it and `/navigate` (the navigation orchestrator) reviews it: map, heuristic review, clean-up, then drafted proposals such as breadcrumbs and footer site maps, each shown for approval and made as its own change. The navigation agent (`.claude/agents/navigator.md`) runs that whole sweep on its own and reports back, but only when Gianluca starts it with `/navigator`, and Claude Code asks him to approve each launch. Sessions may suggest a run, never start one.
- **Where am I?** The menu marks the current page (`aria-current="page"`) at both sizes. Every page has its own title, and its canonical address is the address links use.
- **Where can I go?** Every page offers a next step beyond the menu (no dead ends), contact is one tap away on this site, and each site's main pages are within two taps.
- **How do I get back?** Every page links home, and pages two levels down (posts, the design system's inner pages) link to their parent.
- **Across the two sites:** each site's footer links to the other (decision, November 2026), and the design system's header also links here. A link between them anywhere else is Gianluca's call.
- **Labels and tap targets:** link text says where it goes, the same place keeps the same name, and tap targets on a phone are at least 24px each way (links inside a sentence excepted).
- **Size and structure:** a page people look things up in stays within about 12 phone screens. Once it passes that and its menu mostly jumps within it, or its growth will take it there, it becomes sub-pages with a menu always one tap away. A long page read top to bottom (the homepage, a post) can stay whole.

### Adding a blog post (one file)

Create `_posts/YYYY-MM-DD-<slug>.md`. The blog page, homepage "Latest thinking", next-post links, sitemap and link preview all update themselves.

```markdown
---
title: "Full post title"
short_title: "Short title for the browser tab and the breadcrumb trail"
date: 2026-11-20
summary: "One or two sentences for cards and link previews."
topics: [Topic one, Topic two, Topic three]
read_time: 4
image: <slug>                    # artwork in assets/img/blog (see "Post artwork" below)
image_alt: "What the artwork shows, in one sentence"
# optional:
# archive: true                 (lists it under "From the archive" with a "From the archive" note)
# author_bio: "Custom bio text" (otherwise the standard bio for the post's date is used)
# extra_link:                   (second button at the foot of the post)
#   label: "See the EXD model"
#   url: /#practice
---
Opening paragraph, styled as the lead.
{: .lead}

## A section heading

Normal paragraphs, **bold**, *italic*, [links](/work), lists with "- " or "1. ".

A pull quote paragraph.
{: .pull}
```

- `{: .lead}`, `{: .pull}` or `{: .source}` on the line after a paragraph gives it that style.
- Rich components (`.stat-strip`, `.callout`, `.flow`, `.roles`, `.defs`, `.pairs`, `.t-fig`) are written as HTML blocks inside the Markdown, copied from an existing post, with a blank line before and after.
- The byline and bio follow the date automatically: 2025 onwards show "Gianluca Caico, Omnia Enterprise" and the Omnia Enterprise bio; earlier posts show the plain byline and older bio.
- Apostrophes and quotes stay exactly as typed (no automatic curly quotes), and `--`/`---` never become dashes. Still never type an em dash.
- Checks: `node tools/preview.js blog/<slug> --full`, `node tools/preview.js blog`, `node tools/preview.js home --section writing`, then `node tools/check-views.js local`.

### Adding a case study (one file)

Create `_case_studies/<slug>.md` and turn its Work card's link into the orange button: `<a class="work-cta work-cta-read" href="/work/<slug>" aria-label="Read the <client> case study">Read the case study &rarr;</a>`. The sitemap, next-case-study links and link preview update themselves.

```markdown
---
title: "The outcome, as a headline"  # about 60 characters at most, so it fits in three lines on a phone
short_title: "Short title for the browser tab and the breadcrumb trail"
client: "Client name, as on the Work card"
work_type: "The kind of work, such as Service design discovery"  # shown in the eyebrow
industry: "Industry, as on the Work card"
year: 2026
last_modified_at: 2026-12-20         # the day it goes live; update it when the case study changes (dates its sitemap entry, which would otherwise change on every build)
role: "What Gianluca did, without overclaiming"
role_detail: "Team of ... Worked with ... Decisions I owned: ..."  # the grey line under My role
summary: "The governing sentence: what changed for the client and why it mattered. Under about 160 characters (it is also the link preview text)."
order: 6                          # position in the next-case-study chain
art: fs                           # the card's colour: fs, health, energy, sport or saas
pic: <client>                     # the card's pictogram in assets/img/work
outcomes:                         # at most three, strongest first, shown in the hero
  - status: "Delivered"           # Delivered, Decided, Sized or Target: forward-looking figures are never Delivered
    value: "400+"
    label: "what the figure means"
glance:                           # one line each, shown as the five cards
  outcomes: "..."
  problem: "..."
  strategy: "..."
  action: "..."
  result: "..."
share_image: /assets/img/share/case-<slug>.jpg
share_alt: "Client case study: the title"
# optional:
# extra_link:                     (second button at the foot)
#   label: "Read: dynamic blueprinting"
#   url: /blog/dynamic-blueprinting
---
Problem
{: .cs-step #problem}

## A short headline

Text, then diagrams. Repeat for Strategy (#strategy), Action (#action) and Result (#result).

**Status: live, in delivery, handed over or designed only.**

The Result's evidence, then **What happened next:** at the end.
```

How they are written (Gianluca's brief): outcome first, then problem, strategy, action and result (the Minto pyramid). Inside every section too: the heading states the point and the first sentence gives the answer. The Result never repeats the opener word for word: it carries the evidence, the status and what happened next. Anything proposed but not built is labelled so ("Proposed next step, not yet built"). Clear, simple language, short paragraphs, no filler. Every section shows the idea as a diagram or a screenshot so it can be understood without reading. The story must match his career as told on the homepage and Work page, use only figures from the source material, and never overclaim authorship (the EXD model rule above applies).

- Diagrams are HTML blocks inside the Markdown, built from the case study components (below), copied from an existing case study, with a blank line before and after.
- Screenshots go in `assets/img/case-studies/<slug>/` as webp, in `<figure class="cs-fig cs-wide"><img class="cs-shot" ... loading="lazy">` with a `figcaption`. The repo is public, so a screenshot is public as soon as the branch is pushed: never use a document marked confidential, people's names or photos, client logos (paint them out) or unreleased product names, and flag every screenshot for Gianluca's approval.
- Leave out figures that make a client look bad (low scores, drop-off rates) unless Gianluca confirms they are cleared.
- Prefer real screenshots of the work to recreated diagrams wherever they exist and are safe to publish (Gianluca's brief, December 2026). Crop off deck titles, logos, footers and project code names.
- A live artefact (an interactive blueprint, say) goes in `assets/embeds/<name>.html` with front matter `sitemap: false` and a `noindex` robots tag, and appears in the case study as a `.cs-embed` figure (below). Everything inside the file is published, including views that only open on click or by address, so read all of it first: no em dashes, no `{{` or `{%`, no client-negative figures, no download buttons. Keep the untouched original out of the repo.
- Link preview: copy `tools/art/case-nab.html` to `tools/art/case-<slug>.html`, change its details, run `node tools/art.js case-<slug>`.
- Checks: `node tools/preview.js work/<slug> --full`, `node tools/preview.js work`, then `node tools/check-views.js local`.

### Post artwork (banner, thumbnail and link preview)

Every post has one piece of artwork, used three ways: the banner under the post's title, the thumbnail in post lists (and the featured card on the blog page), and the image shown when the post is shared on LinkedIn, iMessage or Slack. They are illustrations drawn in the site's design system (ink background, violet, coral, amber and cyan colour fields, glass panels, Inter), each showing the post's actual idea, never stock photos.

1. Copy the closest existing file in `tools/art/` to `tools/art/<slug>.html` and redraw it for the new post's idea. Use only words, figures and labels that appear in the post. Australian English, no em dashes.
2. Keep the important parts in the middle 80% of the width (the blog page's featured card trims the sides) and keep the bottom-left corner free of text (the "Featured" label sits there).
3. Run `node tools/art.js <slug>`, look at `assets/img/blog/<slug>.jpg`, and adjust until it reads well both full size and as a small thumbnail.
4. Add `image: <slug>` and `image_alt: "..."` to the post's front matter. Show the artwork to Gianluca with the post previews: it is a new image, so it needs his approval like any copy.

A post without `image` still works: it shows no banner or thumbnail, the featured card falls back to the plain gradient, and its link preview uses the portrait card.

**Project pictograms** (Work page cards): each project's key artefact as a pictogram, `assets/img/work/<client>.svg`, drawn directly as SVG on a 240x156 canvas: the right 240px of the card at its full 156px height. It sits in the card as `<img class="work-pic" src="/assets/img/work/<client>.svg" width="240" height="156" alt="">` and the card's edges crop it. Labels under it are plain text (`<p class="work-meta"><span>Industry</span><span>Year</span></p>`), not pills. The rules behind it (chosen by testing several compositions with Gianluca):
- Reading order: client name top left, pictogram's focal point, then the labels. No frame or tile around the pictogram.
- Draw it for the crop: big, with context running off the right, top or bottom edge, and lines fading in from the left. Keep the focal point and anything that carries meaning fully inside the canvas (a half-cut icon reads as a mistake).
- Keep clear: top left of the canvas (x under 60, y under 48) for the client name, and bottom left (x under 110, y over 112) for the labels. The longest name, "Generation Life", is 129px wide at the card's 18px and reaches canvas x 52 on a 335px phone card; check any longer name at phone width.
- One idea per pictogram. White for the main shapes, white at about 20 to 45% for secondary ones, and exactly one accent for the insight (on-dark tints: cyan #3FD3E3, coral #FF8AA0, amber #FFB070), chosen to contrast with the card's colour.
- No words or figures, and only what the card itself says: no client logos, brand colours or numbers that are not already on the card. Any new client still needs Gianluca's confirmation that it is cleared to share.
- Light motion (Gianluca's request, December 2026), on the Work cards and the case study openers alike: the pictogram drifts slowly (`picDrift` in `site.css`, anchored to the right edge), and its accent gives a soft pulse, a wave of the accent colour spreading from the focal point. The wave is a hidden circle behind the focal point (`<circle class="ping" ... opacity="0">`), animated by a `<style>` block inside the SVG only when the image's address ends in `#play`. `site.js` adds `#play` unless the visitor has reduced motion on, so the still drawing never changes and screenshots stay stable. A new pictogram copies the style block and the ping circle from an existing one, with its own focal point, size and timing.

**Client names** (Work page cards) are text, not logos: `<span class="big">Client</span>`, 18px bold white, top left. Logos were tried and removed because there is no formal permission from the clients. Use a client's logo only with formal permission.

Images: photos live in `assets/img/` and are linked with absolute paths (`/assets/img/avatar.webp`). New images go in `assets/img/` as webp; discuss any new image with Gianluca first. Post artwork lives in `assets/img/blog/` and is made with `tools/art.js` (above). Case study screenshots live in `assets/img/case-studies/<slug>/`.

### Reusable components (use these, do not invent new ones)

- Buttons: `.btn-pill` (violet primary), `.btn-ghost` (glass secondary).
- Case study links (Gianluca's rule, December 2026): "Read the case study", for a case study that is published, is always the orange button (`.work-cta-read`: `--amber` with ink text, `--amber-deep` on hover; never orange text on white, which is too faint to read). Work without a published case study offers a conversation as the violet text link (`.work-cta`): "Happy to talk it through", or "Delivered under NDA. Happy to talk through the approach and outcomes in conversation" for work under NDA (December 2026: never "Request the case study", which implied sharing client material). When a card's case study is published, switch its link to the orange button and move the card to "Full case studies".
- Glass material: `.glass` (and `.on-dark`), with `.lens` for the sliding highlight in `.seg` and nav.
- Section scaffold: `section.bordered > .wrap > .section-head (h2 + .count) + .section-intro`.
- Segmented filter: `.seg.glass` with buttons `aria-pressed`, plus a `.filter-status` line. It scrolls sideways on phones, so it draws its glass on itself rather than with the `.glass` layers, which would scroll away and leave a hard edge.
- No accent lines: cards, panels and callouts never carry a coloured top or left edge (Gianluca's decision, December 2026: "they reek of slop"). Tell them apart by tint, weight or a label instead. The left rule on a `.pull` quote is the only coloured edge left.
- Cards: `.work-card`, `.eng` (details), `.post-feature` (with `.post-art.has-img` when the post has artwork), `.writing article` (`.has-thumb` plus `.row-thumb` when the post has artwork), `.next-post`, `.cred-group`.
- Outcome list: `.record.record-list` (homepage "Outcomes I've driven"), the outcomes panel as rows of words rather than big-number tiles. The plain `.record` tiles still exist and the design system copies them; it does not have `.record-list` yet (follow-up change in the design system repo).
- Work groups: `.work-group` (a `.section-head` h2, an optional `.section-intro`, then a `.work-grid`).
- Plain cards: `.ev-outcomes` (the Spotlight's three outcomes, `h3` plus `p`) and `.roles` in posts. Both are the engagement card's look (white, hairline border, 12px corners) without the plus. `.ev-outcomes.practice-points` is the same grid as plain text columns, with no card.
- Bracket: `.bracket` (the "Engagements led at Bound" panel) groups the engagements under the Bound role above it. It has no coloured edge (see "No accent lines").
- Post banner: `figure.article-hero` (in `_layouts/post.html`).
- Case study (in `_layouts/case-study.html` and the case study files): `.cs-hero` with `.cs-pic` and `dl.cs-outcomes` (status label `.cs-o-k`), `dl.cs-meta` (with `.cs-role`), `ol.cs-glance`, `.cs-step` section labels (numbered automatically), `.cs-ask`. Diagrams: `.cs-fig` (add `.cs-wide` to break out of the text column), `.cs-shot` screenshot, `.cs-key` legend (`.pain`, `.move`, `.agent`, `.human`), `.cs-stages` (numbered journey stages, `--n` columns, with `.q`, `.pain`, `.move`, `.who`), `.cs-bars` (`--v` percentage), `.cs-compare` (before and after figures), `.cs-split` with `.cs-panel` (`.dark`), `.cs-ledger` (claims table, `tr.flag`, `tr.note`), `.cs-modes` (four ways of working), `.cs-board` (a panel with `.cs-board-head`; with `data-anim` and a `.cs-replay` button its `--i` children reveal in order when it scrolls into view), `.cs-model` (the EXD model grid), `.cs-flowboard` (inputs to ledger to views), `.cs-blueprint` (a service blueprint table: jobs as columns, layers as rows `tr.bp-user`, `bp-ev`, `bp-front`, `bp-back`, `bp-impact`, `bp-fix`, with `tr.bp-line` for the lines of interaction and visibility; it scrolls sideways on phones with the layer names pinned) and `.cs-embed` (a live page from `assets/embeds/` in a frame, with an "Open full screen" button; on phones a cover opens it full screen so the frame never traps scrolling). Reduced motion shows every board complete.
- Breadcrumb trail: `nav.crumbs.back.glass` with an `ol` of links ending in the current page (`aria-current="page"`), shortened with an ellipsis if it does not fit. On posts (Home / Blog / short title) and case studies (Home / Work / short title); the design system's kit has the same component.
- Work card art: `img.work-pic` (cropped pictogram, right side) and `p.work-meta` (industry and year as text, separated by a dot) inside `.work-art`.
- Tags and chips: `.post-tags` (violet wash), `.tags` (grey), `.chip`, `.chip-g` (glass on art), `.soon`, `.spot-tag`.
- Post body (`.prose`): `p.lead`, `h2`, `h3`, lists, `.pull` quote, `.stat-strip` (dark dl), `.callout` (dark stat card), `.flow` (step chips with arrows), `.roles` (three plain cards), `.defs` (definition pairs), `.pairs` (two-column list), `.t-fig`, `.source`, `.archive-note`, `hr`.
- Footer site map: `nav.foot-map` (three columns of links under small grey labels, two columns on phones), in `_includes/footer.html`.
- Photos: `.ph` containers with `--pos` focal point; avatars `.av` with sizes `av-xs`, `av-sm`, `av-md`, `av-lg`.
- Dark sections set `data-tone="dark"` so the floating nav switches to light text over them.

### Design tokens (CSS variables in `:root` of `assets/css/site.css`)

| Token | Value | Use |
|---|---|---|
| `--ink` / `--text` | #0A2540 | Headings, body text, dark sections |
| `--paper` | #FFFFFF | Page background |
| `--panel` | #F6F9FC | Soft panels |
| `--muted` | #425466 | Secondary text |
| `--faint` | #8792A2 | Meta text |
| `--muted-on-ink` | #A6B4CC | Secondary text on dark |
| `--violet` | #635BFF | Primary accent, buttons |
| `--violet-deep` | #4B44D6 | Hover, links, eyebrows |
| `--violet-wash` | rgba(99,91,255,0.08) | Tag backgrounds |
| `--coral` | #EB5D76 | Gradient partner, flags |
| `--amber` | #FFA659 | Agentic lane accent |
| `--amber-deep` | #D9822B | Orbit "Artefact" phase |
| `--cyan` | #0E97AA | Orbit "Delivery" phase |
| `--border` | #E3E8EF | Lines and card borders |
| `--border-on-ink` | #233A5C | Borders on dark |
| `--max` | 700px | Max text measure |
| `--art-fs/health/energy/sport/saas` | gradients | Work card art by industry |

Type: Inter 400 to 800, headings 700 with -0.025em tracking. Radius: 999px pills, 12 to 20px cards, 28px hero portrait. Breakpoints: 1000, 900, 760 (mobile nav swap), 640, 520px.

## Rolling back

Every published change is one merged pull request and one commit on `main`. To undo one:
- **From the phone:** open the merged pull request on GitHub and tap **Revert**. That creates a new pull request that undoes the change; merging it puts the previous version back live in about a minute.
- **Or ask Claude:** "roll back <change>". Claude makes a branch with `git revert <commit>`, opens a pull request, and merges it after approval, then verifies live.

Merged pull requests: https://github.com/gianlucacaico/gianlucacaico.github.io/pulls?q=is%3Amerged. Full history: https://github.com/gianlucacaico/gianlucacaico.github.io/commits/main. Never force-push or rewrite history on `main`.

## Known content notes (flagged, not changed)

- The Work and Blog page link preview descriptions were new copy in the clean-addresses pull request; Gianluca approved them there.
- Client logos were tried on the Work page cards and replaced with client names as text: there is no formal permission from the clients to show their logos.

- Case studies pull request (December 2026), pending Gianluca's confirmation: Omnia as a newly named client on the Work page; new figures (Generation Life 22% vs 90% straight-through, NAB $12–25m sized opportunity (since removed everywhere at Gianluca's request, December 2026: never put it back), 100%, 0 days and 8+, Follow the Cash 19 → 5 jobs and 6 manual steps); the screenshots (Generation Life blueprint, the public Bound engagement board, the NAB wall photo, the Protecht wireframes with logos, a customer name and an assistant's name painted out); and the mention of a restructure on the NAB page. Client-negative figures from the source decks were left out on purpose.

- Case studies revision (December 2026), pending Gianluca's confirmation: the new screenshots (Generation Life storyboard with the "laggard to innovator" pill cropped off and a slide glitch painted over; NAB journey slide with the challenges, risks and two internal programme labels left out; NAB workshop matrix photo with a volume figure blurred; Protecht principles matrix; the public evidence ledger board); the Generation Life live blueprint, where three figures in its hidden summary view (about 90% of queries, about half printed and signed, 51% needing a manual check) and the detail of how signatures are stored today were softened, and the Download JSON button removed; the Protecht blueprint, where the operational impact figures and a 3 to 5 minute login time were left out, "The 'Rebuild' Fix" became "The fix" (the strategy was renovate), and "by 30%" was dropped from the reporting volume fix. Screenshots of real slides no longer show em dashes (Gianluca, December 2026: "remove all em dashes"): the lines that had them in the Generation Life storyboard and blueprint and the NAB journey slide were retyped in the same font with a colon, comma or full stop. Check any new screenshot for em dashes before adding it. Still flagged: the Generation Life engagement board shows date ranges written with en dashes (such as 28 Jul to 1 Aug); short spaced hyphens in the Protecht screens and handwriting in the NAB photos are not em dashes.

- Service design and CX repositioning (December 2026), pending Gianluca's approval: case study titles, governing sentences, three labelled outcomes each, My role lines and the Result status lines; the Work page heading, lede and capability line; the two groups; homepage "What I help with" and timeline copy. Left unchanged on purpose and flagged for his call: the dollar figures on the Westpac, Bupa and Protecht cards and timeline entries, and Westpac's programme name and figures (work card, timeline, agentic design case study). "1 week to 1 day" applies to both blueprint delivery and interview synthesis, once the reusable set-up (skills, checks, workflows and templates) is in place (Gianluca, December 2026); the agentic design Result says so. Placeholders: Gianluca asked for each to be decided on the evidence, or removed (December 2026). So team sizes, "Decisions I owned", "What happened next" and the AGL and AFL years were removed; statuses are Generation Life handed over, NAB handed over (Gianluca, December 2026), Protecht handed over, Follow the Cash agreed (one stack next, agents proposed, not built) and agentic design in use. Generation Life is told from the four-minute brief to a resequenced application and operational uplift that de-risks it (his words); its outcomes are marked Delivered as what the discovery delivered, not as built. Positioning: "CX & Experience Design Leader" stays as it is (Gianluca, December 2026), including on the Work preview image. Bound is part of Omnia Enterprise (confirmed).

- NAB revision (December 2026), pending Gianluca's confirmation. Status is handed over (his word), so the Work card and timeline detail are now in the past tense; the timeline reads "Apr to Jun 2026" (his words: April to June, so the three-month engagement stands). Gianluca asked for the figures left out earlier to come back at a high level, and said anything from his photos can be used once anything sensitive is dealt with. Figures, rounded from the slides: 4 in 5 visits never started an application, the best entry pages converted about 4x the weakest, the website converted at a third of the app's rate despite the most traffic, nearly half of new accounts were unfunded a week later, fewer than 1 in 1,000 customers followed the intended path. Five new screenshots, straightened and cleaned from photos of his screen: the epic cards (Figma; "data bite" figure, persona photo, file tabs and project code left out); the operating model wheel (slide header and "Now / Tomorrow" text left out; its deck's label is not visible in the photo); the savings current-state journey (from the 16 June 2026 workshop deck, whose file carries a "Confidential" sensitivity label: title bar and deck header cut, "~19%" retyped as "a fifth", "1.08M customers lost" retyped as "Most customers lost", logos in the screen mock-ups blurred); one stakeholder lightning talk board (Figma; the meeting label with names and a code covered, the presenters' names and every sticky's author tag blurred, two em dashes retyped as a colon and a comma). Second round (Gianluca: do not miss the summary journeys, the root cause themes with proof points and how they informed the opportunities, the operating model, the alignment funnel and the page purpose framework; and say the stakeholder interviews exposed shared patterns teams had no visibility of): three more screenshots, the transaction accounts summary journey (same deck; deck header cut, "~34%" retyped as "a third", "1.3M customers lost" retyped as "Most customers lost", "(~65%)" removed, a spellcheck underline and the mock-up logos removed), the root cause slide and the alignment funnel (NAB logo painted out of both, the funnel's deck header cut). The root cause to proof point to move table is drawn as HTML: each root cause is matched to the strategic move for the same journey stage, which Gianluca should confirm. The operating model's Now and Tomorrow lists are drawn as HTML from the wheel slide; the "What we are doing now" slide was left out as critical of NAB's own teams. The savings and transaction journeys and the canvases show AI-generated persona photos, not real people. Director of digital sales is approved wording; "root cause is good" (Gianluca). Third round (Gianluca: the cross-team canvases were sequenced by the summary journeys, which informed the workshop direction; nothing sensitive on the public branch): his four photos of the printed canvases from the 16 June 2026 workshop (discover, explore, select, the whole journey), the final-week session (confirmed by Gianluca), straightened onto one frame and laid out as one labelled figure in the Result. Every handwritten note is blurred except the "Start here" notes and the alignment notes on the whole-journey canvas (one accountability note there is blurred too); the workshop header line with its date covered; team members' names in the in-flight panels blurred; the "1.3M drop before start" example covered; an em dash in the select canvas retyped as a colon; bank logos and product names in the persona images' mock-ups blurred. The Figma cross-team canvas was removed as a duplicate, and the explore canvas close-up (the opportunity matrix) moved to the Result.

- Generation Life workshop photos (December 2026), pending Gianluca's confirmation: two photos from the workshop wall added to the Action section (`workshop-pre-application.webp`, `workshop-whiteboard.webp`), cropped, the whiteboard straightened and both evened out for glare and shadow. Drafted as the current-state workshop (to confirm). The "apply for code, register, 2 to 3 days" note on the pre-application wall is blurred as a client-negative figure until he clears it. The two post-application notes ("Manual data entry" and "Chasing down incorrect or missing info") were left out: too small in the photo to read.

- NAB final map photo (December 2026), pending Gianluca's confirmation: `blueprint-wall.webp` (the map printed and stuck up on a window) straightened to a flat view (its proportions set so the round dots on the map come out round) and its lighting evened out. A narrow margin of the window and curtain is kept round the sheet so it still reads as a printed map up in the room (Gianluca: "I still want to convey that it was printed up on the wall"); the glass reflections in that margin were filled with the curtain, and the tape on the right edge stays. The bullet text in its "Journeys to target" panel is blurred, because it showed exact figures (visit shares and completion rates) and an em dash; the panel's headings stay. The caption and alt text say "printed and put up on the wall".

- Pictogram motion (December 2026): the design system's Imagery page and its kit do not describe the drift and accent pulse yet (follow-up change in the design system repo).

Add anything spotted but not yet confirmed with Gianluca here.
