# iTunes Album Search

A single-page Angular 21 app that searches the iTunes Store for a musical
artist and shows their albums (cover art + title) using the official iTunes
Search API.

## Tech stack

- **Angular 21** (standalone components, signals, zoneless change detection)
- **TypeScript**
- **SCSS** for styling — no UI frameworks (no Bootstrap / Tailwind), as required

## Running locally

```bash
npm install
npm start          # ng serve
```

Then open http://localhost:4200. Type an artist name in the search box and
press **Enter**.

Other useful scripts:

```bash
npm run build      # production build
npm test           # unit tests (Vitest)
```

## How to use

1. Type an artist's name in the pill-shaped search box in the teal header.
2. Press **Enter** — the search runs only on Enter, never on keystrokes.
3. The heading updates to `<count> results for '<artist>'` and the matching
   albums appear in a responsive grid below the divider.

## Project structure

```
src/app/
├── app.ts / app.html / app.scss     Root component: header + main area,
│                                     owns the search state and heading
├── app.config.ts                    App providers (registers HttpClient)
├── models/
│   └── album.ts                     Album interface used across the app
├── services/
│   └── itunes.service.ts            Calls the iTunes API, maps the response
│                                    to Album[]
└── components/
    ├── search-bar/                  Input + icon; emits the term on Enter
    └── album-list/                  Responsive grid of album cards
```

## Notes & design decisions

- **Search on Enter only.** The search input uses Angular's `(keyup.enter)`
  binding, so a request is sent only when Enter is pressed — never on every
  keystroke (a hard requirement in the brief).
- **State with signals.** The root component keeps `albums`, `loading`,
  `error`, and the searched term in signals, and derives the heading with a
  `computed`. Angular 21 is zoneless by default, so signals drive the UI.
- **Thin service layer.** `ItunesService` owns the API URL and maps the raw
  iTunes response into a small `Album` model, so components only deal with the
  fields they need.
- **Sharper artwork.** iTunes returns a 100×100 thumbnail (`artworkUrl100`);
  the service swaps the size in the URL to fetch a crisper 200×200 image.
- **Alignment-safe grid.** Album titles are clamped to two lines with an
  ellipsis so long names can't break the grid alignment; covers use
  `aspect-ratio: 1/1` to stay square.
- **Basic UX states.** Loading, empty ("no albums found"), and error messages
  are handled in the template with the new `@if / @else if` control flow.

## API

```
https://itunes.apple.com/search?media=music&entity=album&attribute=artistTerm&limit=50&term=${ARTIST}
```

Docs: https://performance-partners.apple.com/search-api
