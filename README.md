# Science Through IDEAs! — V11 Syllabus-aligned VEA audit (folder-free)

## Deploy to your existing GitHub Pages portal
1. Extract the ZIP on your computer. Do not upload the ZIP itself.
2. Open https://github.com/weiwen23-debug/science-ideas.
3. Add file → Upload files: select all individual extracted files together, replacing same names. Hidden .nojekyll is optional; leave Pages settings unchanged.
4. Commit changes, wait for the latest green Pages deployment under Actions.
5. Open https://weiwen23-debug.github.io/science-ideas/?v=11. The footer should say V11. If necessary, use an incognito window.

## P3 curriculum alignment (V11)
The eight named Values, Ethics and Attitudes in the MOE 2023 Primary Science Teaching & Learning Syllabus (printed p. 20, PDF p. 21) are Curiosity, Creativity, Integrity, Objectivity, Open-mindedness, Resilience, Responsibility and Healthy Scepticism.
Source: https://www.moe.gov.sg/-/media/files/primary/syllabus/2023-primary-science.pdf#page=21

| P3 topic | VEA journal | Primary VEA | Revision |
|---|---|---|---|
| Living and Non-Living Things | A Dog in Danger! | Responsibility | Retained; explicit success criteria for safe care |
| Diversity of Animals | Not All Heroes Are Cute! | Open-mindedness | Retained; explicit evidence and reconsideration criteria |
| Diversity of Plants | Every Plant Matters | Responsibility | Reframed care and concern as responsibility; equip, quiz, purpose, mode-specific creation, reflection |
| Bacteria | Are All Bacteria Bad? | Healthy Scepticism | Reframes claim checking, asking for evidence, newsletter fact-check and new transfer |
| Fungi | Miracle Mushrooms? | Integrity | Retained; explicit accurate communication criteria |
| Diversity of Materials | Waste or Wonder? | Creativity | Retains safe sorting practice; upcycling inventor challenge, material-property design application |
| Life Cycles of Plants | Food for the Future | Curiosity | Reframes food journal as an inquiry into harvest stages, question and safe investigation |
| Life Cycles of Animals | Mission Mozzie Wipeout | Responsibility | Retained; explicit water-stage and safe action criteria |
| Magnets | Never Give Up! | Resilience | Replaces old integrity/mythbuster journal with failed-trial magnetic game design, iterative simulator and transfer |

Seven distinct named VEAs have meaningful P3 connections. Objectivity is intended for a later P4 focus; no forced assignment. Gratitude and care/concern can still be appreciated as character dispositions but are not separately named as the primary Science VEA labels.

V11 includes all 18 P3 journals and the 10 upcoming P4 journals. All nine extension content modules and extension activity configurations remain unchanged. Five VEA content modules changed. All nine have explicit task-specific success criteria; the five revised journals have six mode-specific creation prompts and tailored guidance. The home catalogue shows the primary VEA and the Teacher demo has a syllabus-alignment overview, source link and updated fictional consolidation examples.

## New Magnets VEA
Never Give Up! — a magnetic game design challenge with a failed first trial. Choose steel or aluminium token, thick or thin board. One change per comparison is encouraged; the test button is unavailable when both factors change, and a repeat test can check the outcome. The simulated observations show that the steel token moves when the same magnet is close enough in the thin-board case. The aluminium token is not noticeably attracted in the example. The scene is illustrative and does not simulate a real maze's geometry or quantitative magnetic force. Students review the practice trial table and plan a before/after creative representation. A different magnetic fishing game provides a common final transfer scenario on Resilience. No physical magnet handling required.

## 3Es and Empower
- Equip: mission, science and explicit named VEA, poll and feedback.
- Experience: teacher-approved click-to-load multimedia, local summary and story cards/transcript, interactive questions, immediate feedback, topic-specific models where included.
- Empower: six representation options (drawing, three-panel comic, infographic, original song/rap lyrics, writing, oral-presentation cue cards), three support levels, topic-specific mission and checklist, common new-situation reflection. The portal only checks that a creation and reflection exist, not that an open response is correct.
- Local PNG exports for drawings, comics, infographics; text file for lyrics, writing, speaking cues. No recordings.

## Testing
Run node engine-test.cjs. It exercises the actual application templates and click handlers in a DOM harness: all 18 journal flows, official label membership, seven distinct focuses, dashboard alignment, catalogue, quiz feedback, media click-to-load, models, support and modes, input escaping, finishing and state clearing, and absence of persistence/network APIs. 
Run node studio-export-test.cjs if @napi-rs/canvas is installed: 54 actual PNG renderings and 54 text exports across 18 journals. The site requires no package install. 
The ZIP is verified for integrity. Live browser layout, touch input, and playback of third-party videos still require verification on an actual browser (Chromium executable is unavailable in the local test workspace).

## Privacy
Demonstration only, subject to school approval. Do not enter real student names, class or identifying details. All student work, model state and progress are temporary in memory; finishing or leaving a journal clears that session's drafts. No submission, persistence, network API, microphone, or personal data collection. Download is optional and creates local files, not an upload. Teacher dashboard contains hard-coded fictional examples, not real responses.
YouTube privacy-enhanced embeds load only after an explicit click; ordinary connection information may be processed by third-party providers. Local summaries and checkpoints allow learning without third-party media. Teacher preview and school approval are necessary for external resource links.
 
## Files
index.html, style.css, app.js: shared interface and activity engine.
topics.js: catalogue.
dog.js, insects.js, animal-vea.js, animal-extension.js, plant-vea.js, plant-extension.js, bacteria-vea.js, bacteria-extension.js, fungi-vea.js, fungi-extension.js, materials-vea.js, materials-extension.js, plant-cycles-vea.js, plant-cycles-extension.js, animal-cycles-vea.js, animal-cycles-extension.js, magnets-vea.js, magnets-extension.js: journal modules.
materials-labs.js, plant-cycle-labs.js, animal-cycle-labs.js, magnet-labs.js: local models.
consolidation.js: common transfer questions, scaffolds and fictional developed/developing answers.
studio.js: mission, representation tools and export logic.
hero.png: existing local banner.
engine-test.cjs, studio-export-test.cjs: optional tests.
.nojekyll: GitHub Pages marker.

All multimedia source links are retained in each journal. Main revised-resource publishers include NParks Singapore, AMNH OLogy, NEA Singapore, Singapore Food Agency, SciShow Kids and Science Buddies.
