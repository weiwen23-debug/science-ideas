/* Empower Studio: all creation state is temporary and local to the open journal. */
const studioMissions={
 dog:{mission:"Show a safe, responsible way to help a living thing in need.",key:"Notice its needs; get help safely; explain why your action helps.",icons:["🐶","💧","🌳","👋","🏠","❤️"],question:"How does your creation demonstrate Responsibility?",sample:"I show responsibility by noticing the animal needs help and asking a trusted adult to help safely."},
 insects:{mission:"Share an idea about insect-based food for the future.",key:"Explain one possible benefit and one challenge; keep food safety in mind.",icons:["🦗","🌾","🍽️","🌍","🔍","⚖️"],question:"What benefit and challenge did you include, and why do they matter?",sample:"Some insects may provide protein, but we must make sure they are safe for people to eat."},
 "animal-vea":{mission:"Help someone reconsider their first impression of a misunderstood animal.",key:"Show a real helpful role and how we can respect wildlife safely.",icons:["🦇","🐍","🪳","🦅","🌳","🔍"],question:"How does your creation demonstrate Open-mindedness?",sample:"I learnt some bats help plants reproduce. I can consider new facts before judging an animal."},
 "animal-extension":{mission:"Invent something inspired by a real animal feature.",key:"Show the animal feature, a problem and how your invention solves it.",icons:["🐙","🦎","🦐","🔧","💡","🌊"],question:"Which animal feature inspired your idea, and how does it help solve the problem?",sample:"Gecko toe pads inspired a hook that can grip a surface."},
 "plant-vea":{"mission": "Create a plant-care guide for a class garden helper.", "key": "Show a plant's needs, a suitable action and why caring for its needs or habitat shows Responsibility.", "icons": ["🌻", "🌳", "🌿", "🌺", "💧", "☀️"], "sample": "Before watering a fern, I would check the plant's growing conditions and ask my teacher. I protect wild orchids by leaving them where they grow.", "criteria": ["I identified a plant and one of its needs.", "I proposed a suitable action that helps the plant.", "I explained how the action shows Responsibility."], "modeBriefs": {"draw": "Draw a plant-care guide with labels.", "comic": "Tell a story about noticing a plant in need and helping appropriately.", "poster": "Make a care guide with a plant, need and action.", "song": "Write an original rhyme about responsible plant care.", "write": "Write an advice card for a garden helper.", "speak": "Prepare a short plant-care briefing."}, "starter": "Start with: “This plant needs… I can help by… This shows Responsibility because…”"},
 "plant-extension":{mission:"Share or invent a carnivorous plant and explain its special trap.",key:"Show how the trap obtains nutrients; remember plants still need light, water and air.",icons:["🌿","🪰","🏺","💧","☀️","🔍"],question:"How does the trap in your creation help the plant, and why does it still need light?",sample:"The sticky droplets trap prey for extra nutrients. The plant still uses light to make food."},
 "bacteria-vea":{"mission": "Become a microbe fact-checker. Help a school newsletter check a claim about bacteria before it is shared.", "key": "Choose a claim, use a specific evidence example to check it, and ask one further question if evidence is missing.", "icons": ["🦠", "🥛", "🍂", "🧼", "🔬", "🔎"], "sample": "Claim: all bacteria harm us. Evidence: selected bacteria help make yoghurt. I would ask which bacteria are involved and what evidence shows their effects.", "criteria": ["I identified a claim that needs checking.", "I used a relevant fact and avoided assuming all bacteria are alike.", "I asked a useful further question to show Healthy Scepticism."], "modeBriefs": {"draw": "Draw a claim-versus-evidence fact-check card.", "comic": "Tell a three-panel story about a claim, evidence and a better question.", "poster": "Make a fact-check infographic: claim, evidence, question.", "song": "Write an original rhyme about checking a claim with evidence.", "write": "Write a short fact-check for the school newsletter.", "speak": "Prepare three cue cards: claim, evidence and question."}, "starter": "Start with: “The claim says… The evidence shows… Before accepting it, I would ask…”"},
 "bacteria-extension":{mission:"Introduce a helpful bacterium or imagine a science idea inspired by useful bacteria.",key:"Show one real helpful process and explain a question you would investigate safely.",icons:["🦠","🥛","🔬","🍂","💡","🧪"],question:"What helpful process did you represent, and what question would you investigate safely?",sample:"Selected bacteria help make yoghurt. I wonder how scientists compare different yoghurt bacteria using reliable evidence."},
 "fungi-vea":{mission:"Create an honest science message about fungi.",key:"Show one useful role, recognise that not all fungi are safe or helpful, and avoid exaggerating.",icons:["🍄","🍂","🌳","🍞","🔍","⚖️"],sample:"Many fungi break down dead wood and recycle nutrients. Some mushrooms are poisonous, so we must not claim that all are safe to eat."},
 "fungi-extension":{mission:"Design a package inspired by mycelium and explain how it protects an object.",key:"Show the object, your chosen material and shape, and one property you would test.",icons:["🍄","📦","🌾","💧","🛡️","♻️"],sample:"I would design shaped cushions made with mycelium to protect a dry ornament and test how well they protect it."},
 "materials-vea":{"mission": "Become an upcycling inventor. Design a useful object for a classroom need using a safe, clean unwanted item.", "key": "Identify a real need, show a new design and explain how a material property makes it useful.", "icons": ["♻️", "📦", "📰", "🧴", "✏️", "💡"], "sample": "I would turn a sturdy clean carton into a stationery organiser with card dividers. Its firm shape holds pencils and the dividers keep them tidy.", "criteria": ["I identified a classroom problem.", "I designed a new useful object from safe, clean materials and explained a material property.", "I explained how the idea solves the problem and shows Creativity."], "modeBriefs": {"draw": "Draw your upcycled invention and label its parts.", "comic": "Tell a three-panel story of a problem, design and improved classroom.", "poster": "Create an invention infographic showing the material, properties and purpose.", "song": "Write an original invention jingle that explains your design.", "write": "Write a short pitch for your upcycling invention.", "speak": "Prepare a three-part inventor pitch: problem, idea and why it works."}, "starter": "Start with: “Our class needs… I could turn… into… The material is useful because…”"},
 "materials-extension":{mission:"Design an imaginary superhero accessory with materials that suit its function.",key:"Label two useful properties, explain how each helps, and identify a test that would support your choices.",icons:["🦸","🧥","🥽","🧤","💧","🔬"],sample:"I would use a flexible coated fabric sample for a rain cape because it bends and does not allow water through in the model test."},
 "plant-cycles-vea":{"mission": "Become a food-crop detective. Make a question-and-discovery guide about when farmers harvest crops.", "key": "Show two stages of a food crop, ask a question about its development or harvest, and suggest a safe way to find out.", "icons": ["🌰", "🌱", "🌼", "🫛", "🥬", "🔎"], "sample": "A bean plant grows from a seed to a flowering plant with pods. I wonder how to tell when a pod has mature seeds. I could observe pictures of pods over time.", "criteria": ["I showed two stages of a food crop in order.", "I asked an interesting scientific question about the crop.", "I suggested a way to investigate, showing Curiosity."], "modeBriefs": {"draw": "Draw a crop journey and a question bubble at a stage you wonder about.", "comic": "Tell a story of a crop detective noticing a change, asking a question and investigating.", "poster": "Create a crop detective infographic: stages, question and investigation plan.", "song": "Write an original question-and-discovery rhyme about plant growth.", "write": "Write a detective journal entry with your question and investigation plan.", "speak": "Prepare three cue cards: what I see, what I wonder, how to find out."}, "starter": "Start with: “I noticed… I wonder why/how… I could find out by…”"},
 "plant-cycles-extension":{mission:"Invent your own space garden that can grow crops for future missions.",key:"Show suitable conditions for plant growth and how a flowering crop can provide new seeds for another generation.",icons:["🚀","🛰️","🌱","💡","💧","🌶️"],sample:"My space garden provides water, air, suitable temperature and growing lights. Some pepper plants can be allowed to form mature fruits and seeds for future crops."},
 "animal-cycles-vea":{mission:"Create a mozzie-prevention message for your school or family.",key:"Show a possible breeding site, the water-dependent larva and pupa stages, and a safe responsible action with adult help.",icons:["🦟","💧","🪴","🪣","🏠","🛑"],sample:"Larvae and pupae live in water. If I see water collecting in a plant saucer, I can alert a teacher so an adult can empty it safely. I can help protect everyone."},
 "animal-cycles-extension":{mission:"Create a transformation field guide comparing two insects with different life cycles.",key:"Show the correct order of life stages for each insect, identify whether it has a pupa, and explain one striking change.",icons:["🪷","🐞","🦋","🐛","🥚","🔎"],sample:"A ladybird has egg, larva, pupa and adult stages. A dragonfly has egg, nymph and adult stages. Its nymph lives underwater, but the winged adult can fly."},
 "magnets-vea":{"mission": "Design a magnetic carnival game makeover for younger visitors. Show how a failed trial led to a better design.", "key": "Show the first failed trial, one evidence-based change, the resulting observation and how you stayed resilient.", "icons": ["🧲", "📎", "🎯", "🏁", "💡", "🔁"], "sample": "The steel token did not move on a thick board. I kept the same magnet and token but tried a thinner board; the token moved. I learnt from the setback.", "criteria": ["I showed a failed trial and what I learnt from it.", "I explained one change using magnetic materials or distance, and the result.", "I showed Resilience by using evidence to improve instead of giving up."], "modeBriefs": {"draw": "Draw a before-and-after game diagram and label the change.", "comic": "Tell a three-panel story: first attempt, thoughtful change, result.", "poster": "Design an improvement infographic with the first result, change and new result.", "song": "Write an original rhyme about learning from a failed magnetic game trial.", "write": "Write a short designer's report for the carnival booth.", "speak": "Prepare a designer's demonstration: failed trial, change and lesson learnt."}, "starter": "Start with: “At first… I noticed… I changed… The result was… I showed Resilience by…”", "brief": {"title": "The carnival game needs your help!", "label": "FIRST TRIAL", "claim": "THE STEEL TOKEN STAYED STILL!", "situation": "Your class needs a working magnetic maze. The first design failed, but a setback is a clue. Choose a thoughtful change based on your investigation and show what happens.", "evidence": [["🧲", "Same magnet", "Keep it the same"], ["📎", "Steel token", "Magnetic material"], ["🎯", "Board thickness", "Changes the distance"]], "steps": [["1", "Notice the setback", "Show what did not work."], ["2", "Make one change", "Use science to choose a useful improvement."], ["3", "Share what you learnt", "Show the result and connect your approach to Resilience."]]}, "fields": {"draw": [["description", "Describe your before-and-after design (or use words instead)", "At first… My change… The result…"]], "comic": [["panel1", "Panel 1 · The failed trial", "Show the game problem…"], ["panel2", "Panel 2 · The improvement", "Show one evidence-based change…"], ["panel3", "Panel 3 · What I learnt", "Show the result and Resilience…"]], "poster": [["headline", "Your game makeover title", "My improved magnetic maze…"], ["fact", "First result and change", "At first… I changed…"], ["action", "Improved result and lesson", "The result… I showed resilience by…"]], "song": [["title", "Your original rhyme title", "Name your rhyme…"], ["verse", "Verse · Fail, learn and improve", "Describe the failed test and a useful change…"], ["chorus", "Chorus · What I learnt", "Tell the result and a resilient message…"]], "write": [["writing", "Designer’s report", "Explain the first trial, change, result and resilience…"]], "speak": [["opening", "Cue 1 · First trial", "My game did not work because…"], ["evidence", "Cue 2 · Change and test", "I changed… The new result…"], ["closing", "Cue 3 · What I learnt", "I showed resilience by…"]]}, "sampleFields": {"description": "Steel stayed still on the thick board. I changed to a thin board and the token moved. I used the setback to improve.", "panel1": "The steel token stays still on the thick board.", "headline": "My magnetic maze makeover", "opening": "Our first trial failed: the token stayed still.", "title": "Try, learn, improve!", "verse": "On a thick board the token stayed, I tried a thinner board for the maze.", "chorus": "It moved! Learn from a setback, test a change and try again."}},
 "magnets-extension":{mission:"Invent a guided model maglev train and explain how it works.",key:"Label facing like poles, show how repulsion can provide lift in a guided light model, and explain the need for guidance and movement.",icons:["🚄","🧲","🛤️","⚡","↕️","🔧"],sample:"The N pole of my train faces the N pole on the track to repel. Side guides keep the model aligned. A real maglev needs a separate powered system to move forward."},
 "plant-system-vea":{"mission": "Design a shaded school waiting area that protects a living tree and serves the community.", "key": "Show roots, stems and leaves working together, a responsible care choice and why it helps people and the tree.", "icons": ["🌳", "🌱", "🍃", "☀️", "🚶", "💧"], "sample": "My waiting area keeps a suitable space for roots. Roots absorb water and the trunk transports it to leaves. Leaves make food and give shade. I would ask trained adults to care for the tree.", "criteria": ["I linked at least two plant-part functions correctly.", "I proposed a responsible action that protects the tree and explained why.", "I explained how the plan benefits people or other living things."], "modeBriefs": {"draw": "Draw a school waiting area and label the tree parts, water path and protection plan.", "comic": "Create a three-panel story: a tree problem, your science-based solution and its benefit.", "poster": "Make a green school plan infographic with plant-part functions and a shared benefit.", "song": "Write original lyrics about the jobs of plant parts and one responsible action.", "write": "Write a short proposal to the school explaining your design and why it helps.", "speak": "Prepare a pitch to school leaders: your plan, science and responsible action."}, "starter": "Start with: My design… Roots… The stem… Leaves… I will protect… This helps…"},
 "plant-system-extension":{"mission": "Design a compact hydroponic farm that meets the needs of the whole plant system.", "key": "Show the root water/mineral supply and oxygen access, stem transport and leaf light. Propose a one-condition investigation.", "icons": ["🥬", "💧", "☀️", "🌱", "🔬", "🏙️"], "sample": "The roots receive nutrient solution and oxygen; stems transport water and minerals; leaves receive light. I would compare plants with different light, keeping the nutrient solution the same.", "criteria": ["I showed how the farm supplies water, mineral salts, oxygen and light.", "I explained the jobs of roots, stems and leaves and where food is made.", "I proposed a comparison that changes one condition and measures growth."], "modeBriefs": {"draw": "Draw and label a growing channel, root supply, stem, leaves and light. Add your investigation idea.", "comic": "Tell a three-panel story: a growing problem, your improved design and a comparison test.", "poster": "Design a farm blueprint infographic with plant needs, transport and a test.", "song": "Write original lyrics explaining soil-free growing and a one-condition test.", "write": "Write a short farm design proposal with a fair comparison.", "speak": "Prepare a farm inventor pitch: system, science and investigation."}, "starter": "Start with: Roots receive… The stem… Leaves make… I would compare… keeping… the same."}

};
const syllabusCriteria={
 dog:["I identified a living thing in need.","I suggested a safe action and explained how it helps.","I showed Responsibility by obtaining suitable help."],
 "animal-vea":["I showed a real helpful role of an animal.","I explained how new evidence can change a judgement.","I showed Open-mindedness and safe behaviour."],
 "fungi-vea":["I included a specific helpful role of fungi.","I avoided exaggerated or unsafe claims.","I showed Integrity by sharing accurate evidence."],
 "animal-cycles-vea":["I identified a possible breeding site.","I linked water to the larva and pupa stages.","I showed Responsibility by suggesting safe adult help."]
};
const studioModes=[
 {id:"draw",icon:"🎨",title:"Draw it",desc:"Illustrate your idea"},
 {id:"comic",icon:"💬",title:"Tell a story",desc:"Make a comic strip"},
 {id:"poster",icon:"📊",title:"Design it",desc:"Create an infographic"},
 {id:"song",icon:"🎵",title:"Sing it",desc:"Write a song, rap or rhyme"},
 {id:"write",icon:"✍️",title:"Write it",desc:"Express your ideas in words"},
 {id:"speak",icon:"🎙️",title:"Say it",desc:"Plan an oral presentation"}
];
const studioColours=["#173d34","#22845a","#e45e6c","#2563b3","#e99c27","#7b4ca3"];
const supportLevels=[["guided","More guidance"],["independent","Some guidance"],["open","My own way"]];
const newStudio=()=>({mode:null,support:"guided",drafts:{},reflection:"",checks:[false,false,false]});
function studioDraft(mode=session.studio.mode){
 const s=session.studio;
 if(!s.drafts[mode])s.drafts[mode]={fields:{},icons:{},marks:[],colour:studioColours[0],size:5};
 return s.drafts[mode];
}
function studioFields(mode){
 const custom=studioMissions[session.j.id]?.fields?.[mode];if(custom)return custom;
 if(mode==="comic")return [["panel1","Panel 1 · What happens?","Set the scene…"],["panel2","Panel 2 · What do you discover?","Show the science clue…"],["panel3","Panel 3 · What happens next?","Show your idea or action…"]];
 if(mode==="poster")return [["headline","Your headline","Give your idea a catchy title…"],["fact","Science fact","One fact is…"],["action","My message or idea","This matters because…"]];
 if(mode==="song")return [["title","Song / rap title","Name your song…"],["verse","Verse · Tell the science story","Write two to four lines about your science idea…"],["chorus","Chorus · Repeat your main message","Write a memorable line or rhyme…"]];
 if(mode==="speak")return [["opening","Cue 1 · Opening","Did you know…?"],["evidence","Cue 2 · Science evidence","I discovered that…"],["closing","Cue 3 · My message","I want people to know…"]];
 if(mode==="write")return [["writing","Your message","I learnt that… My idea is… This matters because…"]];
 return [["description","Describe your drawing (or use words instead)","My drawing shows…"]];
}
function studioField(key,label,hint,d){
 const max=key==="writing"?600:key==="verse"||key==="chorus"?240:160;
 const rows=key==="writing"?6:3;
 return `<label class="studio-field" for="studio-${key}">${esc(label)}</label><textarea id="studio-${key}" data-studio-field="${key}" placeholder="${session.studio.support==="open"?"Your own idea…":esc(hint)}" maxlength="${max}" rows="${rows}" autocomplete="off" spellcheck="false">${esc(d.fields[key]||"")}</textarea>`;
}
function studioIconSelect(key,d,m){
 return `<label class="studio-icon-label">Picture <select data-studio-icon="${key}">${m.icons.map((icon,i)=>`<option value="${i}" ${(d.icons[key]||0)===i?"selected":""}>${icon}</option>`).join("")}</select></label>`;
}
function studioEditor(j){
 const s=session.studio,m=studioMissions[j.id],mode=s.mode;
 if(!mode)return '<div class="studio-start">Choose any mode above. You can change your mind later.</div>';
 const d=studioDraft(),fields=studioFields(mode);
 let editor="";
 if(mode==="draw"){
 editor=`<div class="draw-tools"><div><strong>Brush colour</strong><div class="swatches" role="group" aria-label="Brush colours">${studioColours.map((c,i)=>`<button class="swatch swatch-${i}" data-studio-colour="${i}" aria-label="${["Dark green","Green","Pink","Blue","Orange","Purple"][i]}" aria-pressed="${d.colour===c}"></button>`).join("")}</div></div><label>Brush size <select id="studio-brush"><option value="3" ${d.size===3?"selected":""}>Thin</option><option value="5" ${d.size===5?"selected":""}>Medium</option><option value="10" ${d.size===10?"selected":""}>Thick</option></select></label><button class="button secondary" data-studio-undo>↶ Undo</button></div><canvas id="studio-canvas" width="800" height="480" aria-label="Drawing canvas. Draw with mouse or touch; use sticker buttons or describe your idea in words instead."></canvas><div class="lab-buttons" role="group" aria-label="Add picture stickers">${m.icons.map((icon,i)=>`<button class="button secondary" data-studio-stamp="${i}" aria-label="Add ${icon} sticker">${icon}</button>`).join("")}</div><p class="small">Draw with your finger or mouse. Add pictures with the buttons. Undo the last stroke or picture.</p>${studioField(...fields[0],d)}`;
 }else if(mode==="comic"){
 editor=`<div class="comic-grid">${fields.map(([key,label,hint],i)=>`<div class="comic-panel"><div class="comic-scene"><span class="comic-icon" data-studio-preview-icon="${key}" aria-hidden="true">${m.icons[d.icons[key]||0]}</span><p class="comic-bubble" data-studio-preview="${key}">${esc(d.fields[key]||"Your story goes here…")}</p></div>${studioIconSelect(key,d,m)}${studioField(key,label,hint,d)}</div>`).join("")}</div>`;
 }else if(mode==="poster"){
 editor=`<div class="poster-preview"><span data-studio-preview-icon="poster" aria-hidden="true">${m.icons[d.icons.poster||0]}</span><h3 data-studio-preview="headline">${esc(d.fields.headline||"Your headline")}</h3><div class="poster-facts"><div><strong>Science fact</strong><p data-studio-preview="fact">${esc(d.fields.fact||"Your science fact")}</p></div><div><strong>My message</strong><p data-studio-preview="action">${esc(d.fields.action||"Your message")}</p></div></div></div>${studioIconSelect("poster",d,m)}${fields.map(f=>studioField(...f,d)).join("")}`;
 }else{
 editor=`<div class="studio-paper ${mode==="song"?"song-paper":mode==="speak"?"cue-paper":""}">${mode==="song"?'<p class="small">Write your own lyrics. Perform your creation aloud if you wish. No music or recording is created online.</p>':mode==="speak"?'<p class="small">Make cue cards and practise speaking to a partner. No microphone or recording is used.</p>':""}${fields.map(f=>studioField(...f,d)).join("")}</div>`;
 }
 const guidance=s.support==="guided"?`<div class="studio-hint"><strong>Ideas and sentence starters</strong><p>${esc(m.key)}</p><p>${esc(m.starter||"Start with: “I discovered…” or “My idea is…” Then explain: “This matters because…”")}</p></div>`:s.support==="independent"?`<div class="studio-hint"><strong>Remember:</strong> ${esc(m.key)}</div>`:"";
 return `<div class="studio-editor"><h3>${studioModes.find(x=>x.id===mode).icon} ${studioModes.find(x=>x.id===mode).title}</h3>${m.modeBriefs?.[mode]?`<p class="mode-task">${esc(m.modeBriefs[mode])}</p>`:""}${guidance}${editor}<div class="studio-export"><button class="button secondary" data-studio-download>↓ Download my creation</button><button class="button secondary" data-studio-sample>Try a fictional creation</button><span class="small">Local PNG for pictures; text file for writing, lyrics and cue cards. No upload.</span></div><p id="studio-status" role="status" class="feedback"></p></div>`;
}
function studioBrief(m){
 if(!m.brief)return "";const b=m.brief;
 return `<section class="myth-mission"><h3>${esc(b.title)}</h3><div class="myth-sign"><span>${esc(b.label||"MISLEADING CLAIM")}</span><strong>${esc(b.claim)}</strong></div><p>${esc(b.situation)}</p><details class="myth-evidence"><summary>Open your evidence file</summary><p>Clues from your Experience practice activity:</p><div class="myth-samples">${b.evidence.map(([icon,name,result])=>`<div><span aria-hidden="true">${icon}</span><strong>${esc(name)}</strong><small>${esc(result)}</small></div>`).join("")}</div></details><div class="myth-steps">${b.steps.map(([n,title,desc])=>`<div><span>${n}</span><strong>${esc(title)}</strong><p>${esc(desc)}</p></div>`).join("")}</div></section>`;
}
function studioView(j){
 const m=studioMissions[j.id],s=session.studio,c=consolidations[j.id];
 if(!m||!c)return "";
 return `<div class="activity studio"><div class="studio-heading"><span class="media-type">EMPOWER STUDIO</span><h3>Your mission</h3><p>${esc(m.mission)}</p></div>${studioBrief(m)}<h3>Choose how to share your learning</h3><div class="studio-modes" role="group" aria-label="Choose how to share">${studioModes.map(x=>`<button data-studio-mode="${x.id}" aria-pressed="${s.mode===x.id}"><span aria-hidden="true">${x.icon}</span><strong>${x.title}</strong><small>${x.desc}</small></button>`).join("")}</div><p class="small">All six choices work towards the same mission. Your drafts stay here while you explore.</p><fieldset class="studio-support"><legend>How much help would you like?</legend><div class="lab-buttons">${supportLevels.map(([key,label])=>`<button class="button secondary" data-studio-support="${key}" aria-pressed="${s.support===key}">${label}</button>`).join("")}</div></fieldset><div id="studio-editor">${studioEditor(j)}</div></div>
 <div class="activity"><h3>My success checklist</h3><p>Check your work against these goals.</p>${(m.criteria||syllabusCriteria[j.id]||["I included accurate science.","I explained my idea or action.",j.type==="VEA Journal"?"I showed the value: "+j.focus:"I shared an application or a scientific question."]).map((x,i)=>`<label class="option"><input type="checkbox" data-studio-check="${i}" ${s.checks[i]?"checked":""}><span>${esc(x)}</span></label>`).join("")}</div>
 <div class="activity consolidation"><span class="media-type">APPLY YOUR LEARNING</span><h3>My final reflection</h3><p>Use what you learnt in a new situation. Everyone answers the same question, whatever creation mode you chose.</p>${j.empower.recallPoll&&session.poll!==null?`<div class="poll-recall"><strong>Your first impression:</strong> ${esc(j.equip.poll.options[session.poll])}</div>`:""}<div class="consolidation-scenario"><strong>${j.type==="VEA Journal"?"A new situation · "+esc(j.focus):"A new science challenge"}</strong><p>${esc(c.scenario)}</p></div><label class="reflection-label" for="studio-reflection">${esc(c.question)}</label>${s.support==="guided"?`<div class="studio-hint consolidation-hints"><strong>Build your explanation</strong><ul>${c.stems.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:s.support==="independent"?`<div class="studio-hint"><strong>Think:</strong> choose your response, use evidence and explain why.</div>`:""}<textarea id="studio-reflection" rows="4" maxlength="750" autocomplete="off" spellcheck="false" placeholder="Explain in 2–3 sentences. Do not enter names or personal details.">${esc(s.reflection)}</textarea><details class="consolidation-check"><summary>Check your reasoning before finishing</summary><p>${esc(c.check)}</p></details><p class="small">There may be more than one reasonable answer. Your teacher can discuss your reasoning; the portal checks only that you have entered a response.</p><div class="submit-note"><strong>Demo submission only</strong><p>Download your creation before finishing if you want to keep it. Finishing clears your temporary work. Nothing is sent to the teacher.</p></div><button class="button primary" data-submit>Finish practice journal →</button><p id="submit-error" class="feedback" role="status"></p></div>`;
}
function studioReady(s=session.studio){
 if(!s.mode)return false;
 const d=s.drafts[s.mode];if(!d)return false;
 if(s.mode==="draw")return d.marks.length>0||Boolean((d.fields.description||"").trim());
 return studioFields(s.mode).every(([key])=>Boolean((d.fields[key]||"").trim()));
}
function studioSample(){
 const s=session.studio,m=studioMissions[session.j.id];if(!s.mode)s.mode="write";
 const d=studioDraft(),examples=session.j.empower.reflection.map(r=>r.sample);
 const fields={description:m.sample,panel1:"Someone asks: "+session.j.title,panel2:examples[0],panel3:examples[1],headline:session.j.title,fact:examples[0],action:examples[1],title:session.j.title,verse:examples[0],chorus:"Look closely, learn and share! "+examples[1],writing:m.sample,opening:"Did you know? "+examples[0],evidence:examples[0],closing:examples[1]};
 if(m.sampleFields)Object.assign(fields,m.sampleFields);
 for(const [key] of studioFields(s.mode))if(!(d.fields[key]||"").trim())d.fields[key]=fields[key];
 // The new transfer response is always the pupil's own work.
}
function paintMarks(c,d){
 const g=c.getContext?.("2d");if(!g)return;
 g.fillStyle="#ffffff";g.fillRect(0,0,c.width,c.height);
 for(const mark of d.marks){
  if(mark.type==="stamp"){g.font="48px sans-serif";g.textBaseline="middle";g.textAlign="center";g.fillText(mark.icon,mark.x,mark.y);continue}
  const p=mark.points;g.strokeStyle=mark.colour;g.fillStyle=mark.colour;g.lineWidth=mark.size;g.lineCap="round";g.lineJoin="round";
  if(p.length===1){g.beginPath();g.arc(p[0][0],p[0][1],mark.size/2,0,Math.PI*2);g.fill();continue}
  g.beginPath();g.moveTo(p[0][0],p[0][1]);for(const [x,y] of p.slice(1))g.lineTo(x,y);g.stroke();
 }
}
function initStudio(){
 if(session?.stage!==2||session.done||session.studio.mode!=="draw")return;
 const c=$("#studio-canvas");if(!c||!c.getContext)return;
 const d=studioDraft();paintMarks(c,d);
 const point=e=>{const r=c.getBoundingClientRect();return [Math.max(0,Math.min(c.width,(e.clientX-r.left)*c.width/r.width)),Math.max(0,Math.min(c.height,(e.clientY-r.top)*c.height/r.height))]};
 let stroke=null,active=null;
 c.addEventListener("pointerdown",e=>{if(active!==null||e.button>0)return;active=e.pointerId;stroke={type:"stroke",colour:d.colour,size:d.size,points:[point(e)]};d.marks.push(stroke);c.setPointerCapture(e.pointerId);paintMarks(c,d);e.preventDefault()});
 c.addEventListener("pointermove",e=>{if(!stroke||e.pointerId!==active)return;if(stroke.points.length<2500)stroke.points.push(point(e));paintMarks(c,d)});
 const end=e=>{if(e.pointerId===active){stroke=null;active=null}};c.addEventListener("pointerup",end);c.addEventListener("pointercancel",end);c.addEventListener("lostpointercapture",end);
}
function refreshStudio(){
 $("#studio-editor").innerHTML=studioEditor(session.j);initStudio();
}
function studioClick(b){
 const s=session.studio,m=studioMissions[session.j.id];
 if(b.dataset.studioMode!==undefined){if(!studioModes.some(x=>x.id===b.dataset.studioMode))return true;s.mode=b.dataset.studioMode;renderJournal();$('[data-studio-mode="'+s.mode+'"]').focus();return true}
 if(b.dataset.studioSupport!==undefined){if(!supportLevels.some(x=>x[0]===b.dataset.studioSupport))return true;s.support=b.dataset.studioSupport;renderJournal();$('[data-studio-support="'+s.support+'"]').focus();return true}
 if(b.hasAttribute("data-studio-sample")){studioSample();renderJournal();$("[data-studio-sample]").focus();return true}
 if(!s.mode)return false;
 const d=studioDraft();
 if(b.dataset.studioColour!==undefined){const c=studioColours[Number(b.dataset.studioColour)];if(c)d.colour=c;refreshStudio();$('[data-studio-colour="'+b.dataset.studioColour+'"]').focus();return true}
 if(b.dataset.studioStamp!==undefined){const icon=m.icons[Number(b.dataset.studioStamp)];if(icon){const i=d.marks.filter(x=>x.type==="stamp").length;d.marks.push({type:"stamp",icon,x:90+(i%7)*103,y:75+(Math.floor(i/7)%4)*105});const c=$("#studio-canvas");if(c)paintMarks(c,d)}return true}
 if(b.hasAttribute("data-studio-undo")){d.marks.pop();const c=$("#studio-canvas");if(c)paintMarks(c,d);return true}
 if(b.hasAttribute("data-studio-download")){downloadStudio();return true}
 return false;
}
function studioInput(t){
 if(!session||session.stage!==2)return false;
 if(t.id==="studio-reflection"){session.studio.reflection=t.value.slice(0,750);return true}
 if(t.dataset.studioField!==undefined&&session.studio.mode){const key=t.dataset.studioField;studioDraft().fields[key]=t.value;const preview=$('[data-studio-preview="'+key+'"]');if(preview)preview.textContent=t.value||"Your idea goes here…";return true}
 return false;
}
function studioChange(t){
 if(!session||session.stage!==2)return false;
 if(t.dataset.studioCheck!==undefined){session.studio.checks[Number(t.dataset.studioCheck)]=t.checked;return true}
 if(t.id==="studio-brush"){studioDraft().size=Number(t.value);return true}
 if(t.dataset.studioIcon!==undefined){const d=studioDraft(),key=t.dataset.studioIcon,i=Number(t.value),m=studioMissions[session.j.id];if(!m.icons[i])return true;d.icons[key]=i;const p=$('[data-studio-preview-icon="'+key+'"]');if(p)p.textContent=m.icons[i];return true}
 return false;
}
function studioText(g,text,x,y,maxWidth,lineHeight){
 for(const para of String(text).split("\n")){
  let line="";for(const word of para.split(/\s+/)){
   const chars=Array.from(word);let segment="";for(const ch of chars){if(g.measureText(segment+ch).width>maxWidth&&segment){if(line){g.fillText(line,x,y);y+=lineHeight;line=""}g.fillText(segment,x,y);y+=lineHeight;segment=ch}else segment+=ch}
   const next=line?line+" "+segment:segment;if(g.measureText(next).width>maxWidth&&line){g.fillText(line,x,y);y+=lineHeight;line=segment}else line=next;
  }
  g.fillText(line,x,y);y+=lineHeight;
 }return y;
}
function downloadStudio(){
 const s=session.studio,m=studioMissions[session.j.id],d=studioDraft(),mode=s.mode, status=$("#studio-status");
 if(!studioReady()){status.textContent="Add your creation first. Complete each field, or draw, add a sticker or describe your idea.";return}
 try{
 let url,ext;
 if(["draw","comic","poster"].includes(mode)){
  const c=document.createElement("canvas");c.width=1000;c.height=mode==="draw"?1000:1300;const g=c.getContext("2d");
  g.fillStyle="#f0f7e8";g.fillRect(0,0,c.width,c.height);g.fillStyle="#164c3b";g.font="bold 34px sans-serif";studioText(g,session.j.title,45,60,910,40);
  g.font="bold 22px sans-serif";g.fillText("My Empower Studio creation",45,148);g.textAlign="left";g.textBaseline="alphabetic";
  if(mode==="draw"){
   const a=document.createElement("canvas");a.width=800;a.height=480;paintMarks(a,d);g.drawImage(a,45,170,910,546);g.fillStyle="#164c3b";g.font="24px sans-serif";studioText(g,d.fields.description||"",45,775,910,32);
  }else{
   let top=175;for(const [key,label] of studioFields(mode)){
    g.fillStyle="#ffffff";g.fillRect(45,top,910,315);g.fillStyle="#164c3b";g.font="54px sans-serif";g.fillText(m.icons[d.icons[mode==="poster"?"poster":key]||0],75,top+72);g.font="bold 25px sans-serif";studioText(g,label,160,top+50,730,30);g.font="28px sans-serif";studioText(g,d.fields[key]||"",160,top+105,740,36);top+=350;
   }
  }
  url=c.toDataURL("image/png");ext="png";
 }else{const content=[session.j.title,"My Empower Studio creation",...studioFields(mode).map(([key,label])=>label+"\n"+(d.fields[key]||""))].join("\n\n");url="data:text/plain;charset=utf-8,"+encodeURIComponent(content);ext="txt"}
 const a=document.createElement("a");a.href=url;a.download="IDEAs-"+session.j.id+"-"+mode+"."+ext;document.body.appendChild(a);a.click();a.remove();status.textContent="Your download was requested. Check your device's Downloads folder. Nothing was uploaded.";
 }catch(e){status.textContent="Download is unavailable on this device. You can show your creation on screen or ask your teacher for help."}
}
