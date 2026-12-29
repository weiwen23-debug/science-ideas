# Science Through IDEAs! — V5 Empower Studio + Bacteria (folder-free)

## Update the existing GitHub Pages website
1. Extract this ZIP on your computer. Do not upload the ZIP itself.
2. Visit https://github.com/weiwen23-debug/science-ideas.
3. Choose Add file → Upload files. Select all extracted individual files (no subfolders). Overwrite same-name files; leave existing Pages settings unchanged. Hidden .nojekyll is optional.
4. Commit changes. Wait for the latest green Pages deployment under Actions.
5. Open https://weiwen23-debug.github.io/science-ideas/?v=5 and check the footer says V5. If necessary, use a Chrome incognito window. The stylesheet and all script URLs include ?v=5 to help avoid stale assets.
6. Test the Bacteria journals and the new Empower Studio in a previous journal. Direct links: #journal/bacteria-vea and #journal/bacteria-extension.

If upgrading from V4, the only new or changed website files needed are index.html, topics.js, app.js, style.css, studio.js, bacteria-vea.js and bacteria-extension.js. The archive is cumulative and includes unchanged earlier journal files.

## What's new in V5
Eight ready journals, 20 upcoming; all 14 P3/P4 topics remain available in the catalogue.

### Empower Studio (all 8 ready journals)
A common journal-specific mission and success criteria, with six selectable modes:
- Draw it: mouse/touch drawing canvas, six colours, brush size, topic-themed stickers, undo, and an accessible written description alternative.
- Tell a story: three editable illustrated comic panels with speech/text bubbles and topic-themed picture choices.
- Design it: a live infographic preview with headline, scientific fact, message and topic-themed picture.
- Sing it: write original lyrics, rap or rhyme. No audio generation, music playback, microphone or recording.
- Write it: free-form written representation.
- Say it: opening, evidence and closing cue cards for an offline oral presentation (no recording).

Each journal has its own mission, picture choices, knowledge prompts, fictional sample, and one common consolidation question. The three support options change the amount of scaffolding: More guidance (suggested ideas and starter phrases), Some guidance (key ideas only), My own way (open-ended prompts). Each mode retains its own temporary draft when switching within the current journal. Success checklist is for self-assessment; finishing requires an actual creation (or drawing description) and a short consolidation response.

The Download my creation button creates a local PNG for drawings, comics and infographics, or a plain-text file for lyrics, writing and speaking cue cards. Export is optional, does not include the final reflection, requests no identity and is not an online submission. Screen readers can use the drawing description or another mode. Download before finishing: finishing clears all drafts, checklist and reflection. Leaving the journal or refreshing also clears temporary work. Practised status is temporary for the current page session. No recordings are made.

### Bacteria
- Are All Bacteria Bad? — Open-mindedness (considering evidence before judgements), with AMNH video, OLogy game link and local fallback, scenario questions, and consolidation about open-mindedness and sensible hygiene.
- Meet Your Invisible Helpers — selected bacteria and fermentation, with Children's Museum & Theatre of Maine video, AMNH article, local virtual milk-to-yoghurt model and safe evidence-based questions. It is not a live experiment or a food preparation activity. Teacher preview: video shows an actual yoghurt-making demonstration; students should observe only and not replicate the preparation.
- The teacher demo remains fictional only, now showing examples for all eight journals. It does not receive pupil creations or responses.
- Prior six content modules and their Equip/Experience content are unchanged. New Empower uses studio missions instead of the earlier two required typed answers.

## Test notes
- Node syntax checks for all JavaScript; engine-test.cjs passes with 14 topics and eight complete journal flows, all six mode choices across each journal, support selection, validation, reflection escaping, draft clearing, media click-to-load simulation, existing camouflage/trap models, new fermentation model, teacher demo filtering and source-level privacy checks.
- studio-export-test.cjs passes with @napi-rs/canvas: 24 actual PNG renderings (drawing, comic and infographic across eight journals) and 24 text download payloads (song, write, speak), including strokes and stickers.
- The browser executable was not installed in the execution workspace. On-device responsive layout, mouse/touch input and the browser download trigger remain to be verified on the live site. Video playback/embedding has not been independently checked. The source pages and publisher search metadata were verified. The archive is checked for integrity.
- Run node engine-test.cjs locally, and (optional, with @napi-rs/canvas installed) node studio-export-test.cjs. The website itself requires no dependencies.

## Privacy and teacher approval
This is a demonstration, subject to school approval. Do not enter student names, classes or other personal details. No app network requests, persistent browser storage, database, recording or response transmission. A local user-initiated download is not uploaded, but can remain in the device's Downloads folder; use fictional work in the prototype, especially on shared devices. The demo dashboard is hard-coded fictional data and does not show real submissions. GitHub Pages is public and is not an approved store for student data.

No video player, thumbnail, script or tracking resource loads automatically. Teacher-approved video buttons open an optional YouTube privacy-enhanced player, with autoplay disabled. YouTube may receive ordinary connection information and process viewing activity; external resources use their own privacy terms. No journal response is included. Use local plain-language summaries, prompts and checkpoints without accessing third-party media if not approved. School should preview the videos, linked websites and potential ads, approve the external resources, and complete YouTube's child-directed self-designation if applicable: https://support.google.com/youtube/answer/171780.

## Resource references
All journal source links are included in the final sections of individual journals.
- AMNH — Microbes of New York: https://www.youtube.com/watch?v=mTdeZU_8cLI
- AMNH OLogy — Bacteria in the Cafeteria: https://www.amnh.org/explore/ology/microbiology/bacteria-in-the-cafeteria-game
- Children's Museum & Theatre of Maine — How to Make Yogurt with Kids: https://www.youtube.com/watch?v=G-CNhymP_Z8
- AMNH — How Microbes Make Fermented Food: https://www.amnh.org/explore/news-blogs/microbes-fermented-food

## Modular files
index.html, style.css, app.js: shared interface and activity engine.
topics.js: 14 topics and their ready/upcoming state.
dog.js, insects.js, animal-vea.js, animal-extension.js, plant-vea.js, plant-extension.js, bacteria-vea.js, bacteria-extension.js: journal contents.
studio.js: topic-specific mission configuration and shared Empower Studio editor, rendering and export.
hero.png: existing local banner.
engine-test.cjs, studio-export-test.cjs, README.md: optional tests/documentation.
.nojekyll: GitHub Pages marker.
