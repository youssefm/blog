# Cover images

Every post cover is a 16:9 AI-generated illustration in one fixed cut-paper style: near-black paper, amber light, one visual metaphor. Before making a new one, look at the existing covers in `src/assets/covers/`. The new cover should look like part of that set.

## 1. Pick the subject

Read the whole post, then choose one concrete visual metaphor for its main idea.

- Use one large focal subject with a clear silhouette. It has to read at 224px wide, and small dark details disappear at that size.
- Check what the image implies against what the post says. The scale on the package upgrade cover is level because the post argues that the answer depends.
- Avoid text, code, logos, and screenshots.
- Keep important details away from the top and bottom edges, which social platforms and the newest post on the home page crop slightly.
- If a figure represents the author, he is a man with short, slightly tousled dark hair.

If the metaphor isn't obvious, offer Youssef two or three options before generating.

## 2. Write the prompt

The prompt is one or two sentences describing the subject, followed by this style block, copied word for word:

> Handmade layered cut-paper art photographed from straight above: every element is a flat sheet of matte textured paper with crisp cut edges, including the main subject. Strict two-color palette: near-black charcoal paper (#171717) and amber (#d97706), no cream, no white, no other colors. One large focal subject with a clear silhouette, warm amber light glowing from behind its cutouts, shallow stacked layers with soft shadows, simple dark background, uncluttered, lots of empty space, subject centered. No solid 3D objects. No text, no letters, no logos.

Don't name pale materials in the subject. "Parchment" produced a cream scroll that was too bright for the set, while "dark charcoal paper scroll" worked.

Subjects used so far:

| Post | Subject |
| --- | --- |
| `scroll-progress-bar` | A large dark charcoal paper scroll unrolling from left to right, with one bold glowing amber progress band across it, filled two thirds of the way. |
| `software-development-with-ai-in-2026` | A lone person sitting high in the crown of a great branching tree, holding a small amber lantern and looking out, while a few small simple robots tend the lower branches. (Made with an earlier version of the style block, then edited to make the person a man with short dark hair.) |
| `solving-django-race-conditions` | Two dark charcoal paper hands edged in amber, one reaching in from the left and one from the right, each with exactly four fingers and one thumb, straining toward one small solid amber key in the wide gap between them, neither hand touching it yet. The key is much smaller than either hand, with a crisp clear silhouette against plain dark paper and only a soft glow, no starburst, no rays. |
| `sparkid` | A large faceted flint stone made of flat paper shapes, throwing off sparks that settle into one ascending, evenly spaced row of identical paper diamonds. |
| `stream-event-source` | A wide stream winding down from distant hills, carrying a line of evenly spaced folded paper boats, with one hand lifting the nearest glowing amber boat. (Then edited to remove cutouts that looked like eyes.) |
| `transferring-cookies` | One large round amber chocolate chip cookie leaping in an arc from an open dark charcoal paper cookie jar on the left into a second, differently shaped open cookie jar on the right. |
| `upgrading-packages` | A large balance scale weighing one glowing amber package on the left pan against a stack of dark stone weights on the right pan. (Then edited to level the scale, and again to shrink it to about two thirds of its size.) |
| `writing-python-in-vscode` | A large friendly python snake curving around a dark jigsaw puzzle and carrying one glowing amber puzzle piece to the single empty gap. |

## 3. Generate it

The existing covers were made in Canvas on [MAI Labs](https://playground.microsoft.ai/?model=canvas), using the browser. It needs Youssef to be signed in, so ask him if it shows a sign-in prompt.

1. Set the aspect ratio to **Wide 16:9**. It defaults to square.
2. Enter the prompt and generate. This usually takes under 30 seconds.
3. Save the image from the **Download** link. Don't screenshot the canvas, which draws labels and outlines over the image.
4. To fix a detail, describe the change in the edit box and end with "Keep everything else in the image exactly the same." To edit an older cover, load it with **Start from a photo**.

## 4. Check it

Open the image at full size, then at 240px wide next to the existing covers. Look for:

- colors other than charcoal and amber
- unintended faces, especially cutouts that look like eyes
- malformed hands or stray text
- subjects that look like 3D renders instead of flat paper
- a main idea that isn't clear when small

Show Youssef the image and get his approval before adding it to a post.

## 5. Add it to the post

From the repo root, convert the downloaded PNG, using the post's slug as the file name:

```bash
node -e 'require("sharp")(process.argv[1]).webp({ quality: 95 }).toFile(process.argv[2])' \
  /path/to/download.png src/assets/covers/<slug>.webp
```

Then add both fields to the post's frontmatter:

```yaml
cover: "../../assets/covers/<slug>.webp"
coverAlt: "Cut-paper illustration of ..."
```

The post page, listing card, previous and next links, and social preview all use `cover`, and the build creates the smaller sizes. Run `npm run build`, then check the home page and the post at phone (390px) and desktop widths.

Finally, add the new subject to the table above.
