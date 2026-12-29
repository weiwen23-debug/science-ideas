# Science Through IDEAs! — V4 Diversity of Plants (folder-free)

## Update your existing GitHub Pages repository

1. Extract the ZIP.
2. Open your existing science-ideas repository at https://github.com/weiwen23-debug/science-ideas.
3. Choose Add file → Upload files. Select all the individual extracted files and upload them together, overwriting existing filenames. There are no subfolders. Keep the existing Pages settings.
4. Commit changes. Wait for GitHub Pages deployment, then visit https://weiwen23-debug.github.io/science-ideas/ and perform a hard refresh (Ctrl+F5).
5. Check all six ready journals in Experience. Direct links: #journal/dog, #journal/insects, #journal/animal-vea #journal/animal-extension, #journal/plant-vea and #journal/plant-extension.

## New in V4
- Both Diversity of Plants journals are active: six ready journals and 22 upcoming across 14 topics.
- **Every Plant Matters** — Care and Concern VEA. NParks Singapore Botanic Gardens virtual tour, native orchid conservation resource, flowering/non-flowering plant cards and scenario-based questions. Final reflections connect a thoughtful action to the VEA.
- **The Strange World of Carnivorous Plants** — Learn Bright educational video, Royal Botanic Gardens Kew reading, and an original local Trap Detective activity with three simplified CSS plant models. Match how Venus flytrap, pitcher plant and sundew traps work. Students distinguish extra nutrients from the plant's need for light. Do not touch traps or feed live specimens.
- Plant journal sample reflections are fictional; previous four journal content files remain unchanged.

## Previous update (V3)
- Both Diversity of Animals journals are now active. Four journals ready, 24 upcoming. All 14 topics remain visible.
- **Not All Heroes Are Cute!** — Open-mindedness VEA, supported by respect for living things. An ungraded first-impression poll, Bat Conservation International wildlife video, Singapore AVS bat resource, four animal discovery cards, situational decisions, and final reflection linking evidence to open-mindedness. First impression is recalled locally in Empower when answered.
- **Animals with Real-Life Superpowers** — National Geographic octopus camouflage footage, San Diego Zoo Wildlife Explorers gecko resource, animal feature cards, and a local interactive camouflage model. Learners compare rock/sand habitat and two skin patterns, receive feedback on the visual model, and propose a nature-inspired invention. The model illustrates contrast, not actual octopus behaviour or measured detection.
- The teacher demo now includes fictional sample responses for all four active journals; filters and assignment denominators reflect four journals. It remains demonstration-only.
- The Living and Non-Living Things journal files are unchanged from V2.

## Existing multimedia from V2
- Each ready journal starts Experience with a watch-and-notice video card, guided viewing prompt, link to the original video, and local plain-language key ideas.
- A separate trusted website card includes a student-friendly summary and link.
- A quick evidence checkpoint with immediate feedback follows the media. Existing fictional story/explorer, practice and final reflections are retained.
- Dog: RSPCA NSW, Short Tails – Dogs Die In Hot Cars (https://www.youtube.com/watch?v=lKl3Im5tV24). The publisher states that animals were not harmed or endangered. Teacher preview is important because the animal-welfare topic may be upsetting for younger students. The video is Australian; the lesson uses safe Singapore-appropriate child guidance. Local guidance: SPCA Singapore (https://spca.org.sg/what-we-advocate/).
- Insects: CNA, Exploring an insect farm in Singapore (https://www.youtube.com/watch?v=CzARP8sIx94); suggested section 0:45–3:00. The featured farm raises insects for animal feed; do not confuse this with insects raised for human consumption. SFA (https://www.sfa.gov.sg/food-safety-tips/food-risk-concerns/risk-at-a-glance/insects).
- The video key ideas are independent, source-informed summaries, not verbatim transcripts. Students can use them without going to third-party services.

## Teacher approval and privacy

This is still a demonstration only. No student identity is requested; no journal responses are sent, stored persistently, or used by the fictional dashboard. The site's network policy continues to block app fetch and form requests. No external player, thumbnail, script or tracking resource loads automatically: the teacher-approved video button creates a YouTube privacy-enhanced player (youtube-nocookie.com), with autoplay disabled. Closing the player or navigating to another stage/card removes it. The player needs an origin referrer to operate, and YouTube may receive ordinary connection information and process viewing activity; external links also use their providers' own privacy terms. No response data is passed to those URLs. Privacy-enhanced is not a guarantee of zero third-party data collection.

Before use with pupils, the school should confirm approval for YouTube and linked web resources, preview the actual videos in full for suitable content and ads, and complete YouTube's child-directed website self-designation if applicable, as required by YouTube's embedding guidance. See https://support.google.com/youtube/answer/171780. Use the locally included key ideas and guided questions instead if the school has not approved external media. The embedded player is optional, not required to complete the journal. GitHub Pages is public and is not suitable for storing identifiable student responses.

## Test notes
All JavaScript syntax checks and the dependency-free engine harness pass, including video URLs, click-to-load/unload flow, iframe creation/referrer policy, exercise answers, six journal routes, catalog filters, escaping, demonstration completion/clearing, sample dashboard and source-level privacy checks. Camouflage and trap matching model states, first-impression recall, source references and all six journal completion flows checked. Archive integrity checked. The publisher's resource pages/search metadata were checked, but actual video playback/embedding and on-device browser layout were not independently verified in this run. Test the live published site on the school network before classroom use. The existing text/story and key ideas remain usable if any external content is unavailable.

Run the engine test locally with Node.js: node engine-test.cjs.

## Files
- index.html, app.js, style.css: shared website and media engine.
- topics.js: all 14 topics, 6 active journals and 22 upcoming journals.
- dog.js, insects.js, animal-vea.js, animal-extension.js, plant-vea.js, plant-extension.js: ready journal content and media definitions.
- hero.png: local banner art.
- README.md and engine-test.cjs: documentation and tests.
- .nojekyll: GitHub Pages static site marker (optional if hidden).

## V4 resource references
- NParksSG, Tropical Montane Orchidetum virtual tour: https://www.youtube.com/watch?v=-rH7noEt0n0
- Singapore Botanic Gardens, Native Orchid Conservation: https://sbg.nparks.gov.sg/science/plant-conservation/keyproject-native-orchid-conservation/
- Learn Bright, Carnivorous Plants for Kids: https://www.youtube.com/watch?v=5MnZWamBUCE
- Royal Botanic Gardens, Kew, Carnivorous plants explained: https://www.kew.org/read-and-watch/carnivorous-plants
- NParks, Nepenthes gracilis: https://www.nparks.gov.sg/florafaunaweb/flora/1/4/1458

## V3 resource references
- Bat Conservation International, Why Bats Matter: https://www.youtube.com/watch?v=NYN4VcUr6Fs
- NParks AVS, Bats in Singapore: https://avs.nparks.gov.sg/wildlife/encountering-wildlife/bats/
- National Geographic, Amazing Octopus Color Transformation: https://www.youtube.com/watch?v=yE0QqxwyL_8
- San Diego Zoo Wildlife Explorers, Gecko: https://sdzwildlifeexplorers.org/animals/gecko
- Additional sources appear inside the final journal sections.
