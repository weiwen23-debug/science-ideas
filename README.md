# Science Through IDEAs! — V6 Fungi + stronger consolidation (folder-free)

## Update the existing GitHub Pages website
1. Extract this ZIP on your computer. Do not upload the ZIP itself.
2. Visit https://github.com/weiwen23-debug/science-ideas.
3. Choose Add file → Upload files. Select all extracted individual files (no subfolders). Overwrite same-name files; leave existing Pages settings unchanged. Hidden .nojekyll is optional.
4. Commit changes. Wait for the latest green Pages deployment under Actions.
5. Open https://weiwen23-debug.github.io/science-ideas/?v=6 and check the footer says V6. If necessary, use a Chrome incognito window. The stylesheet and all script URLs include ?v=6 to help avoid stale assets.
6. Test the Fungi journals and the revised final reflection in a previous journal. Direct links: #journal/fungi-vea and #journal/fungi-extension.

If upgrading from V5, the only new or changed website files needed are index.html, topics.js, app.js, style.css, studio.js, consolidation.js, fungi-vea.js and fungi-extension.js. The archive is cumulative and includes unchanged earlier journal files.

## What's new in V6
Ten ready journals, 18 upcoming; all 14 P3/P4 topics remain available in the catalogue.

### Stronger consolidation across all ten ready journals
Each journal ends with a DIFFERENT scenario or science challenge that transfers the learning to a new situation. The common question is the same whichever representation mode pupils choose. VEA questions require a thoughtful decision, relevant scientific evidence or understanding and an explicit explanation of the value in action. Extension questions require evidence-based reasoning, application and/or a relevant next investigation or design test.
- More guidance: three journal-specific sentence stems.
- Some guidance: a short reasoning reminder.
- My own way: a blank response.
- Optional reasoning self-check gives topic-specific success criteria without supplying the answer.
- Fictional creation examples fill only the creation, never the final reflection. Teacher demo displays illustrative developed and developing answers to the new questions. Open text is not auto-graded: the app only checks that a response was entered.
- All consolidation content is in consolidation.js for easy future editing.

### Fungi
- **Miracle Mushrooms?** — Integrity, sharing scientifically accurate information rather than exaggerating. A SciShow Kids fungi video, NParks Logs Trail resource, scenario questions, and a poster-claim correction transfer task.
- **Can Mushrooms Replace Plastic?** — mycelium packaging, a manufacturer demonstration and resource (not independent evidence), interactive drop and water tests using clearly fictional example data, and a choice/justify/further-test consolidation task. The virtual example is not evidence about all materials in real life. No growing or handling unfamiliar fungi.
- The teacher demo is updated to reflect ten journals with fictional examples.

### Empower Studio (all 10 ready journals)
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
- The teacher demo remains fictional only, now showing examples for all ten journals. It does not receive pupil creations or responses.
- Prior eight content modules and their Equip/Experience content are unchanged. Empower retains the six modes, with stronger consolidation.

## Test notes
- Node syntax checks for all JavaScript; engine-test.cjs passes with 14 topics and ten complete journal flows, all six mode choices across each journal, support selection, validation, reflection escaping, draft clearing, media click-to-load simulation, existing camouflage/trap models, fermentation and packaging models, teacher demo filtering and source-level privacy checks.
- studio-export-test.cjs passes with @napi-rs/canvas: 30 actual PNG renderings (drawing, comic and infographic across ten journals) and 30 text download payloads (song, write, speak), including strokes and stickers.
- The browser executable was not installed in the execution workspace. On-device responsive layout, mouse/touch input and the browser download trigger remain to be verified on the live site. Video playback/embedding has not been independently checked. The source pages and publisher search metadata were verified. The archive is checked for integrity.
- Run node engine-test.cjs locally, and (optional, with @napi-rs/canvas installed) node studio-export-test.cjs. The website itself requires no dependencies.

## Privacy and teacher approval
This is a demonstration, subject to school approval. Do not enter student names, classes or other personal details. No app network requests, persistent browser storage, database, recording or response transmission. A local user-initiated download is not uploaded, but can remain in the device's Downloads folder; use fictional work in the prototype, especially on shared devices. The demo dashboard is hard-coded fictional data and does not show real submissions. GitHub Pages is public and is not an approved store for student data.

No video player, thumbnail, script or tracking resource loads automatically. Teacher-approved video buttons open an optional YouTube privacy-enhanced player, with autoplay disabled. YouTube may receive ordinary connection information and process viewing activity; external resources use their own privacy terms. No journal response is included. Use local plain-language summaries, prompts and checkpoints without accessing third-party media if not approved. School should preview the videos, linked websites and potential ads, approve the external resources, and complete YouTube's child-directed self-designation if applicable: https://support.google.com/youtube/answer/171780.

## Resource references
All journal source links are included in the final sections of individual journals.
- SciShow Kids — Fungi: Why Mushrooms Are Awesome: https://www.youtube.com/watch?v=2fooP2ienR0
- NParks — Logs Trail: https://juronglakegardens.nparks.gov.sg/discover/lakeside-garden/logs-trail/
- Ecovative Design — Mushroom® Packaging: https://www.youtube.com/watch?v=zw2O1PhrzA0
- Ecovative — Earlier Work: https://ecovative.com/prior-work.html
- AMNH — Microbes of New York: https://www.youtube.com/watch?v=mTdeZU_8cLI
- AMNH OLogy — Bacteria in the Cafeteria: https://www.amnh.org/explore/ology/microbiology/bacteria-in-the-cafeteria-game
- Children's Museum & Theatre of Maine — How to Make Yogurt with Kids: https://www.youtube.com/watch?v=G-CNhymP_Z8
- AMNH — How Microbes Make Fermented Food: https://www.amnh.org/explore/news-blogs/microbes-fermented-food

## Modular files
index.html, style.css, app.js: shared interface and activity engine.
topics.js: 14 topics and their ready/upcoming state.
dog.js, insects.js, animal-vea.js, animal-extension.js, plant-vea.js, plant-extension.js, bacteria-vea.js, bacteria-extension.js, fungi-vea.js, fungi-extension.js: journal contents.
studio.js: topic-specific mission configuration and shared Empower Studio editor, rendering and export.
consolidation.js: scenario-specific consolidation prompts, scaffolds, self-checks and fictional teacher examples.
hero.png: existing local banner.
engine-test.cjs, studio-export-test.cjs, README.md: optional tests/documentation.
.nojekyll: GitHub Pages marker.
