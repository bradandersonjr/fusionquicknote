# Fusion Notion Notes palette UI

React + shadcn/ui, on the same foundation as BradsUtilityToolbox and
ParametricGuitarFretboardMaker. Vite builds `src/` into `../ui_dist/`, which
is what Fusion loads.

```bash
npm install
npm run dev      # browser, with a mock config -- no Fusion needed
npm run build    # emits ../ui_dist/  <- commit this
npm run lint
```

**`ui_dist/` is committed.** The add-in has to load from a fresh clone without
anyone running npm, so the build output is checked in. Rebuild and commit it
in the same change as any edit under `src/`, or Fusion keeps showing the old
page.

There is no test suite and no CI here, and none is implied by the presence of
a build. Verification is still a manual load in Fusion.

## Talking to Python

`src/lib/fusion-bridge.ts` is the only file that touches Fusion. Its action
names are the contract with `PaletteCommandHandler.notify()` in
`../Fusion Notion Notes.py`; anything not handled there is silently ignored.
Adding a message means editing both sides.

The bridge probes the bare `adsk` identifier via `typeof`, **not**
`window.adsk`. Fusion injects `adsk` into script scope and it is not reliably
a property of `window`; testing `window.adsk` gives a palette that renders
perfectly and can never call Python.

Outside Fusion the bridge synthesises a mock configuration, so the layout and
both settings cards can be worked on in an ordinary browser.

## Colours

`src/index.css` carries the three Fusion themes as token blocks, selected by
a `data-theme` attribute Python would set via `PUSH_THEME` -- Fusion Notion
Notes does not currently push a theme, so the palette always renders the
bare `:root` block (Dark Blue). The tokens are still shared with the rest of
the author's add-in family, so a docked palette that *does* get theme support
later needs no colour changes here.

The brand amber `#FCBF47` is a **fill, never a text colour**: it is 1.44:1 on
Fusion's light surface. Anything drawn on it uses `--primary-foreground`
(`#1A1A1A`, 10.51:1). Do not set that back to white.

No web fonts and no CDNs: Fusion runs offline routinely, so the type stack is
bundled from `@fontsource` rather than fetched, and there is no Tailwind or
Lucide `<script src="https://...">` anywhere -- the old `Palette.html` had
both.
