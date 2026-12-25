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
- `app.css`: layout and the door post
- `tokens.css`, `system.css`: David Szilvasi design system, Szilva edition 1.1
- `fonts/`: Cormorant Garamond and DM Sans, both under the SIL Open Font License

The pencil marks on the door post are typical lengths: the average of the WHO 50th percentiles for boys and girls.

Not medical advice. Sources: CDC, AAP, WHO, Netzwerk Gesund ins Leben, STIKO and G-BA.
