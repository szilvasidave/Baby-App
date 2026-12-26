# Baby by age

A short, curated phone guide for parents, from birth to 3 years. Enter the birth date and it opens on the right age, with:

- Every day: a daily checklist (tummy time, massage, vitamin D and more) that resets each morning
- Avoid: what not to give or do, with a one-line reason
- What baby can do: CDC milestones, including speech
- Food and drink
- Vaccines in Germany (STIKO 2026)
- Keep an eye on: body checks such as head shape, hips and jaundice
- Safety, For you (parents and German paperwork) and Think ahead

It is a static page served with GitHub Pages, with no build step. The birth date and ticks are stored only in the browser (localStorage).

- `content.js`: everything the guide says, by age stage. Edit text here.
- `app.js`: age, checklist, search, theme and coming back to the same place
- `app.css`: layout, the shelf scene and the measuring board
- `tokens.css`, `system.css`: David Szilvasi design system, Szilva edition 1.1
- `img/`: 3D renders made for this guide: a toy on the shelf for each age by day and by night, objects for the colored chapters, and the measuring board
- `apple-touch-icon.png`, `icons/`, `site.webmanifest`: the icon and name for the iPhone and Android home screens and the browser tab. The iPhone icon is also written into `index.html` as a data URI, because iOS 27 can show a plain letter instead of fetching the file
- `fonts/`: Cormorant Garamond and DM Sans, both under the SIL Open Font License

The marks on the measuring board are typical lengths: the average of the WHO 50th percentiles for boys and girls.

Not medical advice. Sources: CDC, AAP, WHO, Netzwerk Gesund ins Leben, STIKO and G-BA.
