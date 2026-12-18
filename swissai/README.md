# Swiss AI Initiative — Hugo website

A static relaunch prototype for [swiss-ai.org](https://www.swiss-ai.org/), built with **Hugo v0.172.3** and the design system in this repository. No JavaScript framework, theme installer, package installation or asset compilation is needed.

## Preview locally

From this folder:

```sh
hugo server
```

The development server is available at the address printed by Hugo (normally `http://localhost:1313`). It rebuilds pages when content, layouts or CSS change. Use `hugo` for a static production build:

```sh
hugo --minify --destination public
hugo --renderToMemory --logLevel debug --printPathWarnings
```

Deploy the generated `public/` directory to any static host. For deployment under a subpath, change `baseURL` in `hugo.toml`; relative references to local CSS, JavaScript and page links respect the configured `baseURL`.

## Directory map

```text
swissai/
├── hugo.toml                  # Hugo configuration and official external links
├── archetypes/default.md     # New-page front matter
├── content/
│   ├── _index.md              # Homepage metadata; layout lives in layouts/_default/index.html
│   ├── about.md               # Provenance, editorial policy and contacts
│   ├── industry.md            # Industry partnerships landing page
│   ├── people/
│   ├── projects/              # One page per highlighted project
│   ├── collaboration/
│   ├── impact/
│   ├── events/
│   └── publications/
├── data/
│   ├── members.yml            # Official grant-recipient member roster and institutions
│   ├── projects.yml           # Problem, output, evidence, stage and investigators
│   ├── institutions.yml       # Geographic index and explicit relationship types
│   ├── impact.yml             # Public-research and industry impact stories
│   ├── events.yml             # Calls and public community events
│   └── publications.yml       # Curated research publications, direct arXiv links
├── layouts/
│   ├── _default/              # Base, home, section, single and dedicated layouts
│   └── partials/              # Header, footer, page intros and reusable cards
└── static/
    ├── css/                   # Design-system sheets + pages.css and editorial.css
    ├── icons/                 # Design-system line-art SVGs
    ├── images/                # Supplied Alpine masthead artwork
    │   └── logos/             # Add approved official logos here
    └── js/main.js             # Nav disclosure and optional directory filters
```

## Editorial principles

### People and expertise

Member names and affiliations are transcribed from the official roster. It describes **Small and Large Grant recipients**, not general institute staff. Project leadership is taken from the official Large Projects page. Do not offer individual lab biography URLs unless verified and supplied by an institution. Public-facing technical, community and programme support is routed to relevant institutional channels rather than inventing contacts or responsibilities.

### Projects and outputs

Project pages are driven by `data/projects.yml`. The `slug` field must equal the corresponding content filename, for example `slug: apertus` ↔ `content/projects/apertus.md`.

Each record includes:

- `problem`: why the research is being done;
- `output`: what the work contributes;
- `evidence`: named supporting research and its publication information;
- `stage`: a carefully worded research/output status;
- `leaders`: the investigators credited on the official project summary;
- `resources`: project-owned publications, demos, model releases or documentation.

Only add production models, code repositories, demos and clinical claims after verification with the responsible team. Where project resources were not confirmed in the source pages, the interface says so rather than creating a broken or invented link.

### Collaboration

The geographic view groups affiliations and project institutions by country. `relation: members` means a listed grant recipient works there, `projects` means that institution is credited in a highlighted project, and `leadership` identifies institutional initiative leadership. This directory **does not claim** that every affiliation is a formal legal partnership. The official Project Map remains the canonical interactive research-network view.

### Impact and events

Impact narrative is separated from evidence. Explicitly marked framing, such as Meditron/MeditronFO or Swiss AI Industry Connect, needs owner review before publication. No event dates or venues have been invented. Add confirmed programme detail to `data/events.yml`, replacing `Programme to be announced` only when the organizers supply it.

### Publications

The library is a curated cross-section of the official, long publications list and is labelled accordingly. Link to the official publications page for the complete current record. Preserve authors and article titles exactly when adding entries.

## Design system

`static/css/` contains the repository’s core tokens, reset, base, typography, layout, component and utility sheets. `pages.css` holds site-specific layouts; `editorial.css` loads last and defines the minimal, high-contrast editorial presentation. Its dark teal surfaces are explicitly derived colors; the Apertus brand tokens, red interactive controls, and focus states remain unchanged. The homepage uses the supplied `static/images/swiss-alpine-wireframe.jpeg` as header artwork. The `logo` selectors override missing Apertus image references with readable Swiss AI text wordmarks.

Supply official approved brand SVGs for the wordmark, institutional logos and partner logos in `static/images/logos/`. Current Swisscom and institutional branding are text treatments, not substitute or recreated official logos. CSS should use design tokens and preserve the measured accessible color pairings from the system.

## Accessibility and standards

- One `h1` per page; semantic header, navigation, main content, articles, asides and footer.
- Skip link first in DOM order, `:focus-visible` rings and adequate touch targets.
- Mobile navigation uses a labelled `button`, `aria-expanded`, Escape handling and a no-JavaScript fallback that exposes links.
- Directory search uses real `input` labels and an `aria-live` result counter. Without JavaScript, the complete directory remains displayed.
- Decorative SVGs have empty alternative text. Motion is optional and disabled for reduced-motion preferences.
- CSS, icons and the application script are served locally. Google Fonts are used by name externally. No tracking or analytics.

Validate resulting HTML and links in CI/deployment. For local preview tests use `hugo server`, then check `/`, `/people/`, `/projects/apertus/`, `/collaboration/`, `/impact/`, `/events/`, `/industry/`, `/publications/` and `/about/`. Design-system development scripts at the repository root remain unchanged.
