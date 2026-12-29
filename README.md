# EduEdge Headless Learning Hub

Sitecore JSS + Next.js capstone, built on the JSS Next.js starter kit (Pages Router, TypeScript) with
Tailwind CSS and Storybook. It runs in disconnected mode, so no Sitecore instance is needed.

## Quick start

```bash
npm install
npm start            # site: http://localhost:3000 (English) and /es (Spanish)
npm run storybook    # Storybook: http://localhost:6006
```

| Command | Purpose |
|---|---|
| `npm start` | Development server with the mock Sitecore services |
| `npm run start:disconnected-production` | Production build, served with the mock Sitecore services |
| `npm run start:connected` | Development against a real Sitecore instance (set the values in `.env`) |
| `npm run storybook` / `build-storybook` | Component workshop / static export |
| `npm run typecheck` / `npm run lint` | Static checks |
| `npm run scaffold <Name>` | Create a new rendering and its Sitecore definition |

## Structure

```
data/routes/en.yml          Supplied component data, unchanged (es.yml is its translation)
data/dictionary/            UI labels that are not component content (Sign In, result count, ...)
assets/                     Media referenced by the YAML (uploaded to Sitecore on deploy)
public/                     Images owned by the app itself
sitecore/definitions/       Component and template definitions, plus the YAML converter
src/components/             Sitecore renderings only: everything here is auto-registered
src/ui/                     Reusable presentational components
src/hooks/                  Bookmarks and labels
src/lib/catalog.ts          Catalog categories, search and filter
src/stories/                Storybook stories, grouped into components/ and ui/
src/assets/app.css          Tailwind theme: the design tokens live here
```

## How the YAML reaches the components

```
data/routes/en.yml -> normalize-fields.ts -> manifest -> layout service -> Placeholder -> component
```

The YAML uses a compact style (`{ text, url }`, plain arrays). Sitecore only understands General Links,
Images and content lists, and its manifest tool silently drops anything else.
`sitecore/definitions/utils/normalize-fields.ts` does the conversion, so components always receive standard
Sitecore fields. Storybook reads the same YAML through the same converter.

## Adding a component

1. `npm run scaffold MyComponent`
2. List its fields in `sitecore/definitions/components/MyComponent.sitecore.ts`.
3. Build it in `src/components/`, using JSS field components and the pieces in `src/ui/`.
4. Add it to a placeholder in `data/routes/en.yml`.
5. Add `src/stories/components/MyComponent.stories.tsx`.

If it has a new list field, map that field to an item template in `normalize-fields.ts` and define the
template in `sitecore/definitions/templates/list-items.sitecore.ts`.

## Known gaps

- Only the home page has content. Links to other pages (`/courses`, `/sign-in`, ...) show the 404 page.
- The newsletter form validates the address and confirms, but does not send it anywhere yet.
- Social icons link to each network's home page, because the YAML has no URLs for them.
- Catalog categories are defined in `src/lib/catalog.ts`, because the YAML does not list them.
