# Portfolio project framework

Phase 7.6 | Reference for future Paint mockups

## Architecture

- `src/components/project-template/`: ten reusable React components.
- `src/components/projects/`: individual project compositions. `CapstoneProject.jsx` is the legacy reference implementation.
- `src/styles/projectTemplate.css`: shared page, header, section, layout, media, contribution and resource rules.
- `src/styles/capstone.css`: legacy capstone-specific rules. Other project-specific styles may be added only when required, using unique/scoped selectors.
- `src/index.css`: global site and navigation styling.
- `src/data/projects.js` and `src/data/clubs.js`: listing/placeholder metadata.
- `src/components/RightPanel.jsx`: selects the completed project component or the existing generic placeholder. Currently only `capstoneDesign` is explicitly routed to a custom component.

## Component reference

| Component | Inputs | Purpose |
| --- | --- | --- |
| `ProjectPageTemplate` | `title`, `category`, `status`, `year`, `tileImage`, `children` | Outer page and shared fixed header. |
| `ProjectHeader` | `title`, `category`, `status`, `year`, `tileImage` | Header rendered by the template; do not add it again. |
| `ProjectSection` | `title`, `children` | Section heading and consistent spacing. |
| `TextMediaSplit` | `children`, `media` (JSX) | Existing overview layout: text on left, media on right. No ratio prop currently. |
| `MediaFrame` | `src`, `alt`, `type` (default `image`), `fit`, `aspectRatio`, `height`, `controls` (default true), `className`, additional native props | Image, GIF or explicitly selected video. Defaults to `project-media-frame`. |
| `MediaGrid` | `children`, `columns` (number or CSS grid track string), `gap`, `className` | Media rows with adjustable widths; generic layout defaults to one column. |
| `FeatureLayout` | `left`, `right` (JSX), `columns` (CSS grid track string), `gap`, `className`, `leftClassName`, `rightClassName` | Independent columns, each containing text and/or media. Default generic layout is 3:2. |
| `ProjectHero` | `children`, `columns` (default 1), `gap` | Media grid with spacing below fixed header. |
| `ContributionGrid` | `contributions` (array of unique strings, default empty) | Optional contribution cards. |
| `ResourceGrid` | `resources` (array of `{ title, href, preview, alt? }`, default empty) | Linked preview cards that open in a new tab. Use unique href values. |

## Common layouts

```jsx
<ProjectHero columns={2}>
  <MediaFrame src={media("hero-1.png")} alt="CAD view 1" />
  <MediaFrame src={media("hero-2.png")} alt="CAD view 2" />
</ProjectHero>

<MediaGrid columns="2fr 1fr" gap="0.75rem">
  <MediaFrame src={media("assembly.png")} alt="Assembly" />
  <MediaFrame src={media("detail.png")} alt="Assembly detail" />
</MediaGrid>

<MediaGrid columns={3}>
  <MediaFrame src={media("prototype-1.png")} alt="Prototype 1" />
  <MediaFrame src={media("prototype-2.png")} alt="Prototype 2" />
  <MediaFrame src={media("prototype-3.png")} alt="Prototype 3" />
</MediaGrid>

<MediaFrame type="video" src={media("demo.mp4")} alt="Demonstration" controls />
<MediaFrame src={media("animation.gif")} alt="Motion study" />
<MediaFrame src={media("diagram.png")} alt="Technical diagram" aspectRatio="4 / 3" fit="contain" />
```

Use `columns={1}` for vertically stacked media, `columns={2}` for equal halves, `columns={3}` for equal thirds. Use strings such as `"5.5fr 1fr"` for asymmetric media. By default, the new generic grids and feature layouts stack below 900px viewport width; legacy capstone class overrides intentionally retain the original behavior. MediaFrame does not automatically infer video type; set `type="video"` for MP4. GIFs use the default image type. Use `fit="contain"` when technical details must not be cropped. For equal-height media, set matching aspect ratios/heights if required; a grid alone does not force the same image aspect ratio. A custom `className` replaces the default rather than appending to it: include the default class explicitly if needed (e.g. `className="project-media-frame robot-wrist-detail"`). The capstone intentionally uses its original classes.

## Media conventions

Existing paths are `/portfolio/media/...` and Vite is configured with `base: '/portfolio/'`. Do not migrate existing capstone URLs in Phase 7.6. For new pages, use a local helper that follows Vite's configured base:

```jsx
const media = (filename) => `${import.meta.env.BASE_URL}media/project-folder/${filename}`;
```

Physical file `public/media/project-folder/cad-1.png` becomes URL `/portfolio/media/project-folder/cad-1.png`. Do not include `public` in the URL. Use actual case-sensitive filenames and extensions, especially on GitHub Pages. Keep the existing assets and file names; new names may use lowercase kebab-case. Do not rename an existing asset just for consistency. Prefer meaningful alt text for diagrams, photos and GIFs. Resource `href` and `preview` are different: the destination may be PDF/MP4/website while the preview should be an image or GIF.

## Adding a project

1. Make a Paint mockup showing intended layout, including the filenames of each image/GIF/video. Existing text may be temporary layout copy; do not treat it as factual project content.
2. Copy `templates/StarterProject.jsx` to `src/components/projects/<Name>Project.jsx`. Rename the function/export, change metadata and media folder, replace sample files with actual files, and remove unused sections. The starter is not auto-routed and must not be deployed with sample filenames.
3. Add or update the entry in `src/data/projects.js` (or `clubs.js`); keep the tile and page metadata consistent. Use `ProjectPageTemplate` with explicit metadata props, or spread just the five required fields from the entry once verified. Do not overwrite unrelated data.
4. Import the new component in `RightPanel.jsx` and add a custom branch for its existing project ID, retaining the generic placeholder for unfinished entries. For the wrist project the existing ID is `robotWrist`.
5. Implement each section in mockup order, testing locally and tuning with screenshots. Reuse shared components first; add scoped project-specific styling only when necessary.
6. Run `npm run dev`, check visual layout and interaction, then `npm run build`. After review, commit/push and deploy via `npm run deploy` (GitHub Pages uses `gh-pages`).

## Scope and known limitations

Phase 7.6 supplies documentation and a starter, not replacements for live source files. The original capstone listing metadata still reads `Capstone Design Project` / `In Progress` whereas the completed page reads `Accessible Cabinet System` / `Complete`. This is a known discrepancy; title may be an intentional archive label, so confirm before changing it. The wrist metadata remains `In Progress` until confirmed. Navigation is state-based, not a new route system. Existing fixed header/mobile behavior remains unchanged by the refactor. Browser verification used static JSX-derived HTML, substitute images and matching computed styles; full React/Vite execution and actual media still require local testing.
