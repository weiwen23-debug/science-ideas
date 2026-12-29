# Science Through IDEAs! — V2 Multimedia experience (folder-free)

## Update your existing GitHub Pages repository

1. Extract the ZIP.
2. Open your existing science-ideas repository at https://github.com/weiwen23-debug/science-ideas.
3. Choose Add file → Upload files. Select all the individual extracted files and upload them together, overwriting existing filenames. There are no subfolders. Keep the existing Pages settings.
4. Commit changes. Wait for GitHub Pages deployment, then visit https://weiwen23-debug.github.io/science-ideas/ and perform a hard refresh (Ctrl+F5).
5. Check both ready journals in Experience. Direct links: #journal/dog and #journal/insects.

## New in V2
- Each ready journal now starts Experience with a watch-and-notice video card, guided viewing prompt, link to the original video, and local plain-language key ideas.
- A separate trusted website card includes a student-friendly summary and link.
- A quick evidence checkpoint with immediate feedback follows the media. Existing fictional story/explorer, practice and final reflections are retained.
- Dog: RSPCA NSW, Short Tails – Dogs Die In Hot Cars (https://www.youtube.com/watch?v=lKl3Im5tV24). The publisher states that animals were not harmed or endangered. Teacher preview is important because the animal-welfare topic may be upsetting for younger students. The video is Australian; the lesson uses safe Singapore-appropriate child guidance. Local guidance: SPCA Singapore (https://spca.org.sg/what-we-advocate/).
- Insects: CNA, Exploring an insect farm in Singapore (https://www.youtube.com/watch?v=CzARP8sIx94); suggested section 0:45–3:00. The featured farm raises insects for animal feed; do not confuse this with insects raised for human consumption. SFA (https://www.sfa.gov.sg/food-safety-tips/food-risk-concerns/risk-at-a-glance/insects).
- The video key ideas are independent, source-informed summaries, not verbatim transcripts. Students can use them without going to third-party services.

## Teacher approval and privacy

This is still a demonstration only. No student identity is requested; no journal responses are sent, stored persistently, or used by the fictional dashboard. The site's network policy continues to block app fetch and form requests. No external player, thumbnail, script or tracking resource loads automatically: the teacher-approved video button creates a YouTube privacy-enhanced player (youtube-nocookie.com), with autoplay disabled. Closing the player or navigating to another stage/card removes it. The player needs an origin referrer to operate, and YouTube may receive ordinary connection information and process viewing activity; external links also use their providers' own privacy terms. No response data is passed to those URLs. Privacy-enhanced is not a guarantee of zero third-party data collection.

Before use with pupils, the school should confirm approval for YouTube and linked web resources, preview the actual videos in full for suitable content and ads, and complete YouTube's child-directed website self-designation if applicable, as required by YouTube's embedding guidance. See https://support.google.com/youtube/answer/171780. Use the locally included key ideas and guided questions instead if the school has not approved external media. The embedded player is optional, not required to complete the journal. GitHub Pages is public and is not suitable for storing identifiable student responses.

## Test notes
All JavaScript syntax checks and the dependency-free engine harness pass, including video URLs, click-to-load/unload flow, iframe creation/referrer policy, exercise answers, two journal routes, catalog filters, escaping, demonstration completion/clearing, sample dashboard and source-level privacy checks. Archive integrity checked. The publisher's resource pages/search metadata were checked, but actual video playback/embedding and on-device browser layout were not independently verified in this run. Test the live published site on the school network before classroom use. The existing text/story and key ideas remain usable if any external content is unavailable.

Run the engine test locally with Node.js: node engine-test.cjs.

## Files
- index.html, app.js, style.css: shared website and media engine.
- topics.js: all 14 topics, 2 active journals and 26 upcoming journals.
- dog.js, insects.js: ready journal content and media definitions.
- hero.png: local banner art.
- README.md and engine-test.cjs: documentation and tests.
- .nojekyll: GitHub Pages static site marker (optional if hidden).
