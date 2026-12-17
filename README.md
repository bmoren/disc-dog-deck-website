# discdogdeck.com

Static website for the Disc Dog Deck user guides. Task-first layout, styled after the printed instruction card.
No build step: plain HTML, one CSS file, one small script.

| File | What |
|---|---|
| `index.html` | V05 user guide (current, main page) |
| `v03.html` | V03 user guide (2025–2026, frozen at the 8 Mar 2026 Google Doc revision) |
| `guide.css` | Styles, based on the printed instruction card; always light, mobile, print |
| `guide.js` | Contents highlighting and copy buttons |
| `fonts/` | Rubik (SIL Open Font License, see `OFL.txt`), standing in for the card's AWT Page Gothic |
| `downloads/` | `disc-dog-deck-V03-instruction-card.pdf`, the printable V03 card (4 per sheet) |
| `images/` | Photos (resized, metadata stripped). All except `prototypes-v01-v02.jpg` show V03 Decks |
| `firmware/` | Firmware downloads. `disc-dog-deck-V03-v1.0.uf2` is the V03 (DFPlayer) v1.0 release |

## Editing

- The current guide is `index.html`. `v03.html` is frozen; only fix mistakes there.
- Keep section `id`s stable (other pages and the contents list link to them). If you add a section, add it to the "On this page" list.
- Add a line to "Guide updates" at the bottom of the page when you change it.

Preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## Open items in the V05 manual

Search `index.html` for `class="soon"`: enclosure size, power draw and battery
life, the V05 firmware download, and the steps to reach BOOTSEL. There is no V05
"Opening the Deck" section yet.

## Sources

- V03: ported from the Google Doc manual (revision of 8 Mar 2026).
- V05: written from the DiscDogDeckBrainV5 firmware, its SDCARD-LAYOUT.md, and the DDDv5 schematic/PCB.

## Cache busting

The pages load `guide.css?v=…` and `guide.js?v=…`. After changing either file, update the tag so phones fetch the new copy:

```sh
v=$(cat guide.css guide.js | shasum | cut -c1-8)
sed -i '' -E "s#guide\.(css|js)\?v=[0-9a-f]+#guide.\1?v=$v#g" index.html v03.html
```
