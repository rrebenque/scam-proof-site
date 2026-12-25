# 3D scene pictures for the site

Every guide has a picture: `public/img/guides/<guide id>.webp` (1200x675) and `public/img/guides/thumb/<guide id>.webp` (480x270).
Types of scam: `public/img/topics/<topic slug>.webp` (640x360). Homepage and About: `public/img/scenes/`. Cut-out poses: `public/img/cast/`.
A guide without its own picture shows its topic's picture (`src/lib/scenes.ts`), so a new guide never breaks the build.

## Add a picture for a new guide
1. Unzip `scam-proof-studio.zip` (Skills\Toon Story Studio on Randy's laptop) and run `npm i`.
2. Copy `Scene.tsx`, `Cut.tsx`, `index.tsx`, `specs.mjs`, `screens.json` to `src/web/`, and `webstills.mjs` to `tools/`.
3. Add the episode's phone screen to `screens.json` as `"<episode slug>": {"0": ["<screen kind>", {params}]}`, copied from that episode's `src/videos/<slug>/shots/shots.tsx`.
   (`Rec.tsx` + `webrec.mjs` make a contact sheet of every episode's screens; they need small record hooks in Stage, fx and Phone3D.)
4. Add the guide to `guides` in `specs.mjs`: `L(...)` = June's living room, `D(...)` = Slick's lair, `peek()` = Slick behind the phone.
   Add it at the END of the list: every other entry is mirrored, so inserting one flips the rest.
5. `node tools/webstills.mjs /tmp/out 2 <guide id>` renders at double size. Shrink to 1200x675 and 480x270 and save as WebP (quality about 78).

Rules: made-up names only, and every fake screen keeps the "SCAM EXAMPLE" tag.
