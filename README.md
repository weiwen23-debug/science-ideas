# Science Through IDEAs! — GitHub Pages prototype — folder-free edition

Primary 3 and Primary 4 Science e-journals · Equip → Experience → Empower

## Updating the existing repository

This edition contains only individual files, no subfolders. Extract the ZIP, then use Add file → Upload files in your existing science-ideas repository. Upload the extracted files together, replacing the old index.html and style.css. Commit and wait for Pages to redeploy. No Pages setting changes are required.

## Try it on your computer

Extract the entire ZIP into a folder. Keep the file and folder structure intact. Open index.html in a modern browser. If your browser restricts local files, use a local static server instead. From the extracted folder, run `python -m http.server 8080` (if Python is installed), then open http://localhost:8080.

No installation, build step, account, API key or database is required. The two prototype journals and their illustrations work without external video or external content. The read-aloud button uses an available **on-device English voice only**; the complete text and transcript are always available. External teacher reading links are optional.

## Publish on GitHub Pages

1. Create a new repository, e.g. `science-ideas`, or choose a suitable existing repository. Confirm with your school that public publication, the school name and any future content are approved.
2. Extract the ZIP. In the GitHub repository, choose **Add file → Upload files**. Upload **all extracted files and folders**, not the ZIP itself. Ensure `index.html` is at the repository root, beside `style.css`, `app.js`, `topics.js`, `dog.js`, `insects.js` and `hero.png`. Include `.nojekyll` if your upload method shows hidden files (the site does not rely on Jekyll).
3. Commit the files to the main branch. Go to **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/(root)`, then Save. (Use the branch you actually uploaded to if different.)
5. Wait for GitHub's deployment to finish. Open the URL shown in Pages settings. For a typical repository it resembles `https://YOUR-USERNAME.github.io/science-ideas/`.
6. Check both ready journals and Teacher demo. You can assign a link to a specific journal in SLS: append `#journal/dog` or `#journal/insects` to the published URL.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## What's included

- 9 P3 topics + 5 P4 topics, two journal titles per topic.
- 2 ready-to-use P3 journals: **A Dog in Danger!** (Responsibility) and **Could Insects Be Our Future Food?** (Extension).
- 26 upcoming journals, clearly labelled; not clickable until content is ready.
- Each available journal has Equip, Experience and Empower; story/explorer cards, optional on-device read-aloud, full transcript, independent practice, immediate feedback, two final reflections and a transfer challenge.
- Sample response button for testing; temporary practice completion indicator; fictional dashboard with class and journal filters.
- Desktop/mobile CSS, keyboard focus styles, semantic headings/labels, no third-party scripts or automatic external media.
- Local generated banner illustration. No music.

## Privacy and submission

This is a **demonstration only**, not a live school submission system. No student identifiers are requested. Do not enter personal information. The two reflection fields accept practice text in memory. Finishing a practice journal clears the reflections and practice answers. Leaving the journal discards the current session. Completion indicators last only while the browser page remains open. No cookies, local/session storage, database, analytics, embedded third-party players or HTTP submission endpoints are used by this app. A restrictive Content Security Policy blocks app connections and form submissions. The teacher demo uses fixed fictional examples, not student answers. It is not authenticated and must never host real student data.

The website host may still log ordinary page visits; optional external reading links take visitors to other providers. Do not add trackers or live forms without approval. A live hybrid workflow would require a school-approved backend, teacher authentication and access controls, data retention rules, and policy review. GitHub Pages itself is not an appropriate store for identifiable student submissions.

## How to expand to the remaining journals

- `topics.js`: catalogue, level, topic titles, upcoming journal titles and active journal IDs.
- `dog.js` and `insects.js`: two separate journal definitions. Copy one into a new file and use a new unique ID. Keep the fields for equip, experience and empower. Each quiz has zero-based correct answer indices; add `multi:true` for multi-select.
- Add the new script in index.html before app.js, and set the topic's veaId or extensionId to the new journal ID so its catalogue link becomes active.
- `app.js`: shared journal engine and dashboard fixtures. No edits required for basic content addition.
- `style.css`: shared responsive styling.
- `hero.png`: local illustrations. Use descriptive alternative text for informative images added later and transcripts for audio/video.
- `engine-test.cjs`: dependency-free automated engine/source test. Run `node engine-test.cjs`.

The source facts for the existing journals are linked inside their Empower sections. The dog story is fictional; the insect activity does not ask students to catch, handle, prepare or taste insects. Teacher review of content and official syllabus alignment is recommended before rollout.

## Test notes

Automated syntax checks and the dependency-free engine test passed. The test covers topic counts, catalogue filtering, both journal routes and stages, correct/incorrect feedback, story navigation, transcript, read-aloud unavailable state, empty reflection validation, sample responses, HTML escaping, demonstration completion and clearing, fictional dashboard filtering and source-level privacy checks. ZIP integrity and the presence of referenced local assets were checked.

A full real-browser visual and accessibility test could not be run because the environment's browser executable was missing and the remote browser could not reach the local server. Responsive CSS is implemented but not visually verified in that browser. Before publishing, follow the quick browser checklist below.

### Quick browser checklist
- At desktop and phone widths, check that cards, navigation, story and reflection fields fit without sideways scrolling.
- Switch Primary 3/4 and Ready to explore; 2 journals are active and 26 upcoming.
- Test each journal: choose a wrong response, check feedback, correct it, visit all four story cards, open transcript, try read-aloud (if supported), proceed to Empower.
- Finish without responses: warning appears. Use fictional samples, finish, confirm the page says nothing was sent and fields were cleared.
- Open Teacher demo; test both filters. Only fictional learner rows should appear.
- Refresh or close/reopen the page; session-only practice state is reset. The dashboard data remains fictional.
- Optional: browser developer tools Network and Storage panels should show only static site assets during normal learning, no POST requests, and no app-created browser storage.
