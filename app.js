"use strict";
const {topics,journals}=window.IDEAS;
const main=document.querySelector("#main");
const stages=["Equip","Experience","Empower"];
const stageDesc=["Get ready to learn","Explore and discover","Make learning your own"];
const icons=["🎒","🧭","🚀"];
let level=3, filter="all", session=null, currentRoute="", completed=new Set();
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=s=>main.querySelector(s);
const link=(id)=>"#journal/"+id;
function focusMain(){main.focus({preventScroll:true});window.scrollTo(0,0)}
function stopSpeech(){if("speechSynthesis" in window) window.speechSynthesis.cancel()}
function route(){
 const hash=location.hash.slice(1)||"home";stopSpeech();
 if(hash!==currentRoute){session=null;currentRoute=hash}
 const homeLink=document.querySelector("#home-link");if(hash==="home")homeLink.setAttribute("aria-current","page");else homeLink.removeAttribute("aria-current");
 const teacherLink=document.querySelector("#teacher-link");if(hash==="teacher"||hash==="dashboard")teacherLink.setAttribute("aria-current","page");else teacherLink.removeAttribute("aria-current");
 if(hash.startsWith("journal/")&&journals[hash.split("/")[1]]){let j=journals[hash.split("/")[1]];if(!session)session={j,stage:0,slide:0,answers:{},poll:null,reflections:["",""],done:false,visited:new Set([0]),lab:{habitat:"rock",skin:"sand",tested:false},trap:{plant:0,answers:{}},microbe:0,packaging:{test:"drop",choice:null},materials:freshMaterials(),plantCycles:freshPlantCycles(),animalCycles:freshAnimalCycles(),magnets:freshMagnets(),plantSystems:freshPlantSystems(),humans:freshHumans(),matter:freshMatter(),light:freshLight(),heat:freshHeat(),studio:newStudio()};renderJournal()}
 else if(hash==="teacher"||hash==="dashboard")renderTeacherResources();else renderHome();focusMain();
}
function renderHome(){
 const selected=topics.filter(t=>t.level===level&&(filter==="all"||t.veaId));
 main.innerHTML=`<section class="hero"><div class="hero-copy"><p class="eyebrow">YOUR SCIENCE ADVENTURE</p><h1>Discover.<br>Think. <em>Grow.</em></h1><p>Explore the world, ask big questions and put your learning into action.</p><a class="button hero-button" href="#catalogue" data-action="catalogue">Explore journals ↓</a></div><div class="hero-art has-image" aria-hidden="true"><div class="orb orb-one">🦋</div><div class="orb orb-two">🧲</div><div class="orb orb-three">🌱</div><div class="orb orb-four">🔍</div><div class="orbit"></div></div></section>
 <section class="three-es" aria-label="The three Es">${stages.map((s,i)=>`<div class="mini-stage e${i}"><span aria-hidden="true">${icons[i]}</span><div><strong>${s.toUpperCase()}</strong><small>${stageDesc[i]}</small></div></div>`).join("")}</section>
 <section id="catalogue" class="catalogue"><div class="section-head"><div><h2>Choose your Science journal</h2><p>Explore a VEA Journal or discover science beyond the classroom.</p></div><div class="counter"><strong>${level===3?"9":"5"}</strong> topics</div></div>
 <div class="toolbar"><div class="tabs" role="group" aria-label="Primary level"><button class="${level===3?"active":""}" data-level="3" aria-pressed="${level===3}">Primary 3</button><button class="${level===4?"active":""}" data-level="4" aria-pressed="${level===4}">Primary 4</button></div><label class="filter-label">Show <select id="topic-filter"><option value="all"${filter==="all"?" selected":""}>All topics</option><option value="ready"${filter==="ready"?" selected":""}>Ready to explore</option></select></label></div>
 <div class="legend"><span><span class="dot pink"></span> VEA · Growing as a person</span><span><span class="dot green"></span> Extension · Growing as a scientist</span></div>
 <div class="topic-grid">${selected.map(topicCard).join("")||'<div class="empty">These journals are coming soon. Try Primary 3 for the working prototype.</div>'}</div></section>
 <aside class="privacy"><strong>Practice mode</strong> · No names, classes or other personal details are needed. Work is temporary unless you choose a local download. Nothing is submitted.</aside>`;
}
function topicCard(t){return `<article class="topic-card"><div class="topic-top ${t.tone}"><span class="topic-icon" aria-hidden="true">${t.icon}</span><h3>${esc(t.name)}</h3></div><div class="journal-links">${journalCard(t,"vea","VEA Journal","♥")}${journalCard(t,"extension","Extension Journal","✦")}</div></article>`}
function journalCard(t,k,label,symbol){let id=t[k+"Id"];return id?`<a class="journal-link ${k}" href="${link(id)}"><span class="journal-symbol" aria-hidden="true">${symbol}</span><span><small>${label}</small><strong>${esc(t[k])}</strong>${k==="vea"?`<span class="catalogue-vea">VEA: ${esc(journals[id].focus)}</span>`:""}<span class="state">${completed.has(id)?"Practised this session":"Start journal"} →</span></span></a>`:`<div class="journal-link unavailable"><span class="journal-symbol" aria-hidden="true">${symbol}</span><span><small>${label}</small><strong>${esc(t[k])}</strong><span class="state">Coming soon</span></span></div>`}
function renderJournal(){
 let s=session,j=s.j,i=s.stage;
 main.innerHTML=`<a class="back" href="#home">← All journals</a><section class="journal-hero ${j.tone}"><div><div class="eyebrow">${esc(j.type)} · PRIMARY ${j.level} · ${esc(j.duration)}</div><h1>${esc(j.title)}</h1><p>${esc(j.intro)}</p><span class="focus-tag">${j.type==="VEA Journal"?"VEA: ":"Focus: "}${esc(j.focus)}</span></div><div class="journal-hero-icon" aria-hidden="true">${j.icon}</div></section>
 <div class="journal-layout"><aside class="journey"><h2>Your learning journey</h2><div class="progress-track"><div class="progress-segment ${i>=0?"filled":""}"></div><div class="progress-segment ${i>=1?"filled":""}"></div><div class="progress-segment ${i>=2?"filled":""}"></div></div><p>Stage ${i+1} of 3</p>${stages.map((name,n)=>`<button data-stage="${n}" class="journey-step e${n} ${i===n?"current":""}" ${s.visited.has(n)&&!s.done?"":"disabled"} ${i===n?'aria-current="step"':""}><span aria-hidden="true">${icons[n]}</span><span><strong>${name.toUpperCase()}</strong><small>${stageDesc[n]}</small></span></button>`).join("")}<p class="small">Practice answers are not submitted. Creations and reflections stay in this page unless you download them.</p></aside>
 <section class="lesson"><div class="stage-heading e${i}"><span aria-hidden="true">${icons[i]}</span><div><small>${stages[i].toUpperCase()}</small><h2>${esc(stageDesc[i])}</h2></div></div>
 ${s.done?finishView(j):[equipView,experienceView,empowerView][i](j)}
 </section></div>`;
 if(i===2&&!s.done)initStudio();
}
function quizView(q,id){
 const a=session.answers[id]||{selected:[],checked:false}; const right=isCorrect(q,a.selected);
 return `<div class="activity quiz" data-quiz="${id}"><fieldset><legend>${esc(q.question)}</legend><p class="small">${q.multi?"Choose all that apply.":"Choose one answer."}</p>${q.options.map((opt,n)=>`<label class="option ${a.selected.includes(n)?"chosen":""}"><input type="${q.multi?"checkbox":"radio"}" name="${id}" value="${n}" ${a.selected.includes(n)?"checked":""}><span>${esc(opt)}</span></label>`).join("")}</fieldset><button class="button check" data-check="${id}" ${!a.selected.length?"disabled":""}>Check answer</button><div class="feedback ${a.checked?(right?"correct":"try"):""}" role="status">${a.checked?`<strong>${right?"Well done!":"Keep thinking!"}</strong> ${esc(right?q.success:q.retry)}`:""}</div></div>`
}
function isCorrect(q,selected){return selected.length===q.correct.length&&q.correct.every(x=>selected.includes(x))}
function pollView(p){return `<div class="activity"><fieldset><legend>${esc(p.question)}</legend>${p.options.map((o,i)=>`<label class="option"><input type="radio" name="poll" value="${i}" ${session.poll===i?"checked":""}><span>${esc(o)}</span></label>`).join("")}</fieldset><p class="feedback ${session.poll!==null?"correct":""}" role="status">${session.poll!==null?esc(p.feedback):""}</p></div>`}
function equipView(j){return `<div class="activity goal"><strong>My mission</strong><p>${esc(j.goal)}</p></div><div class="activity"><h3>${esc(j.equip.title)}</h3><p>${esc(j.equip.body)}</p></div>${j.equip.poll?pollView(j.equip.poll):""}${quizView(j.equip.quiz,"equip")}<div class="lesson-nav"><button class="button primary" data-next>Next: Experience →</button></div>`}
function mediaView(j){
 const m=j.experience.media;if(!m)return "";
 return `<section class="activity media-activity"><div class="media-heading"><span class="media-type">WATCH &amp; NOTICE</span><h3>${esc(m.heading)}</h3><p>${esc(m.task)}</p></div>
 <div class="video-panel"><div class="video-placeholder" id="video-host"><div class="video-symbol" aria-hidden="true">${esc(m.videoIcon)}</div><div><span class="media-type">VIDEO · ${esc(m.publisher)}</span><h3>${esc(m.videoTitle)}</h3><p>${esc(m.preview)}</p><button class="button video-load" data-load-media>▶ Load teacher-approved video</button><small>Ask your teacher before loading. YouTube may receive device and visit information.</small></div></div></div>
 <div class="media-controls"><button class="button secondary" data-unload-media hidden>✕ Close video</button><a href="${esc(m.watchUrl)}" target="_blank" rel="noopener noreferrer" class="button secondary">Open video on YouTube ↗</a><a href="${esc(m.sourcePage)}" target="_blank" rel="noopener noreferrer" class="media-source">Original source ↗</a></div>
 <p class="small" id="media-status" role="status">Video is optional. If it does not load, use the key ideas below.</p>
 <details class="media-summary"><summary>Can't watch? Read the key ideas</summary><p>${esc(m.summary)}</p></details>
 <div class="article-preview"><div class="article-icon" aria-hidden="true">📰</div><div><span class="media-type">EXPLORE A TRUSTED WEBSITE · ${esc(m.article.publisher)}</span><h3>${esc(m.article.title)}</h3><p>${esc(m.article.prompt)}</p><p class="source-summary">${esc(m.article.summary)}</p><a class="button secondary" target="_blank" rel="noopener noreferrer" href="${esc(m.article.url)}">Explore original resource ↗</a></div></div></section>`;
}
function mediaUrl(m){
 if(!m||!/^[A-Za-z0-9_-]{11}$/.test(m.videoId))return null;
 const params=new URLSearchParams({rel:"0",autoplay:"0",playsinline:"1",cc_load_policy:"1"});
 if(Number.isInteger(m.start)&&m.start>=0)params.set("start",String(m.start));
 if(Number.isInteger(m.end)&&m.end>(m.start||0))params.set("end",String(m.end));
 return "https://www.youtube-nocookie.com/embed/"+m.videoId+"?"+params.toString();
}
function loadMedia(){
 const m=session.j.experience.media,url=mediaUrl(m),host=$("#video-host"),status=$("#media-status");
 if(!url||!host)return;
 const iframe=document.createElement("iframe");
 iframe.src=url;iframe.title=m.videoTitle;iframe.referrerPolicy="strict-origin-when-cross-origin";iframe.allow="encrypted-media; fullscreen; picture-in-picture";iframe.allowFullscreen=true;iframe.className="embedded-player";
 host.replaceChildren(iframe);host.classList.add("video-loaded");$("[data-unload-media]").hidden=false;
 status.textContent="The external player has been opened. Press play. If playback is blocked, use the key ideas or ask your teacher to open the source. It closes when you move to another story card.";
}
function unloadMedia(){
 renderJournal();$("#video-host").querySelector("button").focus();
}
function camouflageLab(){
 const l=session.lab,matching=l.habitat===l.skin;
 const name=x=>x==="rock"?"Dark rocky reef":"Light sandy seabed";
 return `<div class="lab-title"><span class="media-type">INTERACTIVE INVESTIGATION</span><h3>Camouflage lab</h3><p>Change the surroundings and the model octopus's skin pattern. Compare how easy it is to see.</p></div>
 <div class="lab-controls"><div><strong>1. Choose a habitat</strong><div class="lab-buttons" role="group" aria-label="Choose a habitat"><button class="button secondary" data-habitat="rock" aria-pressed="${l.habitat==="rock"}">Rocky reef</button><button class="button secondary" data-habitat="sand" aria-pressed="${l.habitat==="sand"}">Sandy seabed</button></div></div>
 <div><strong>2. Choose a skin pattern</strong><div class="lab-buttons" role="group" aria-label="Choose a skin pattern"><button class="button secondary" data-skin="rock" aria-pressed="${l.skin==="rock"}">Dark mottled</button><button class="button secondary" data-skin="sand" aria-pressed="${l.skin==="sand"}">Light speckled</button></div></div></div>
 <div class="camouflage-scene habitat-${l.habitat}" role="img" aria-label="Model octopus with ${l.skin==="rock"?"dark mottled":"light speckled"} skin on a ${name(l.habitat)}. ${matching?"The skin pattern is similar to the background.":"The skin pattern contrasts with the background."}"><div class="model-octopus skin-${l.skin}" aria-hidden="true"><div class="octo-head"></div>${Array.from({length:8},(_,i)=>`<div class="octo-arm arm-${i}"></div>`).join("")}</div></div>
 <div class="lab-controls-row"><button class="button primary" data-test-camo>Compare patterns</button><p class="small">A simplified visual model, not a measurement of real octopus behaviour.</p></div>
 <div id="lab-result" class="lab-result ${l.tested?(matching?"match":"contrast"):""}" role="status">${l.tested?(matching?"Similar pattern: harder to spot! The model blends in with the background. Try another habitat.":"Contrasting pattern: easier to spot! Try the other skin pattern and compare."):"Predict: which pattern would be harder to notice in this habitat?"}</div>`;
}
function updateLab(action,value){
 const l=session.lab;
 if(action==="habitat"||action==="skin"){if(value!=="rock"&&value!=="sand")return;l[action]=value;l.tested=false;}
 else if(action==="test")l.tested=true;
 $("#camouflage-lab").innerHTML=camouflageLab();
 if(action==="test"){$("#camouflage-lab").querySelector("[data-test-camo]").focus()}
 else{$("#camouflage-lab").querySelector(`[data-${action}="${value}"]`).focus()}
}
const trapClues=[
 {name:"Venus flytrap",kind:"snap",clue:"Two leaf halves have teeth along their edges and sensitive hairs inside.",fact:"The two halves of the leaf can snap shut when triggered in the right way."},
 {name:"Pitcher plant",kind:"pitfall",clue:"A hollow cup-shaped leaf has a rim and slippery sides.",fact:"Small prey may slip into the hollow pitcher and become trapped."},
 {name:"Sundew",kind:"sticky",clue:"Tiny stalks on a leaf have glistening droplets.",fact:"Sticky droplets can hold small insects on the leaf."}
];
const trapChoices=[["snap","Snap shut"],["pitfall","Fall into a cup"],["sticky","Stick to droplets"]];
function trapLab(){
 const t=session.trap,c=trapClues[t.plant],answer=t.answers[t.plant],right=answer===c.kind;
 const illustration=c.kind==="snap"?'<div class="trap-stem"></div><div class="trap-lobe lobe-left"></div><div class="trap-lobe lobe-right"></div>':c.kind==="pitfall"?'<div class="pitcher-lid"></div><div class="pitcher-cup"></div><div class="pitcher-rim"></div>':'<div class="sundew-leaf"></div>'+Array.from({length:7},(_,i)=>'<div class="dew-stalk dew-'+i+'"></div>').join("");
 const solved=trapClues.filter((x,i)=>t.answers[i]===x.kind).length;
 return `<div class="lab-title"><span class="media-type">INTERACTIVE INVESTIGATION</span><h3>Trap Detective</h3><p>Choose a plant, study its model and match the trap to how it works.</p></div>
 <div class="lab-buttons" role="group" aria-label="Choose a plant">${trapClues.map((x,i)=>`<button class="button secondary" data-trap-plant="${i}" aria-pressed="${t.plant===i}">${x.name}${t.answers[i]===x.kind?" ✓":""}</button>`).join("")}</div>
 <div class="trap-board"><div class="trap-scene" role="img" aria-label="${esc(c.clue)}"><div class="trap-model" aria-hidden="true">${illustration}</div></div><div class="trap-clue"><strong>${c.name}</strong><p>${c.clue}</p><small>Simplified model, not to scale.</small></div></div>
 <strong>How does this trap catch prey?</strong><div class="lab-buttons" role="group" aria-label="Choose the trap mechanism">${trapChoices.map(([key,label])=>`<button class="button secondary" data-trap-answer="${key}" aria-pressed="${answer===key}">${label}</button>`).join("")}</div>
 <div class="lab-result ${answer?(right?"match":"contrast"):""}" role="status">${answer?(right?"Correct! "+c.fact:"Try again. Look closely at the leaf's shape and features."):"Choose a trap mechanism to check your prediction."}</div><p class="small" role="status">${solved} of 3 traps matched.${solved===3?" Great work, Trap Detective!":""}</p>`;
}
function updateTrap(action,value){
 const t=session.trap;
 if(action==="plant"){const i=Number(value);if(!Number.isInteger(i)||!trapClues[i])return;t.plant=i;}
 else if(action==="answer"){if(!trapChoices.some(x=>x[0]===value))return;t.answers[t.plant]=value;}
 $("#trap-lab").innerHTML=trapLab();
 $("#trap-lab").querySelector(`[data-trap-${action}="${value}"]`).focus();
}
const microbeSteps=[
 {icon:"🥛",title:"Milk contains sugar",text:"Milk contains a natural sugar. The model starts with milk before selected bacteria change it."},
 {icon:"🦠",title:"Helpful bacteria at work",text:"Selected bacteria use some milk sugar and produce acid under suitable conditions."},
 {icon:"🥣",title:"The milk changes",text:"The acid helps the milk thicken and gives yoghurt its sour taste. This model represents a real process, not a recipe."}
];
function microbeLab(){
 const i=session.microbe,x=microbeSteps[i];
 return `<div class="lab-title"><span class="media-type">INTERACTIVE MODEL</span><h3>Milk to yoghurt</h3><p>Explore a simplified model of fermentation. Choose each step to see what changes.</p></div><div class="lab-buttons" role="group" aria-label="Fermentation stage">${microbeSteps.map((step,n)=>`<button class="button secondary" data-microbe="${n}" aria-pressed="${i===n}">${n+1}. ${["Milk","Bacteria at work","Yoghurt"][n]}</button>`).join("")}</div><div class="microbe-model"><span aria-hidden="true">${x.icon}</span><div><h3>${x.title}</h3><p>${x.text}</p></div></div><p class="small">This is a visual model, not a live experiment. Do not grow bacteria or prepare food using this model.</p>`;
}
/* Fictional data to practise selecting evidence, not claims about actual products. */
const packagingTests={
 drop:{title:"Drop test · protecting a fragile model",method:"In this fictional test, identical model objects in equal-sized packages are dropped from the same height.",results:["Model intact","Model intact"],detail:["No damage seen","No damage seen"],question:"Which sample protected the model in this test?",correct:"both",success:"Both models remained intact. This result alone does not tell us which package is better for every situation."},
 water:{title:"Water test · keeping the model dry",method:"In this fictional test, the same amount of water is poured over each package for the same time.",results:["Water reached the model","Model stayed dry"],detail:["Water passed through","No water passed through"],question:"Which sample kept the model dry in this test?",correct:"foam",success:"The model stayed dry in the foam sample. This tells us about the tested samples, not every mycelium or foam product."}
};
function packagingLab(){
 const state=session.packaging,t=packagingTests[state.test],right=state.choice===t.correct;
 return `<div class="lab-title"><span class="media-type">VIRTUAL MATERIALS TEST</span><h3>Packaging detective</h3><p>These are <strong>fictional practice results</strong>, not measurements of actual products. Choose a test and interpret what the evidence shows.</p></div><div class="lab-buttons" role="group" aria-label="Choose a material test"><button class="button secondary" data-package-test="drop" aria-pressed="${state.test==="drop"}">📦 Drop test</button><button class="button secondary" data-package-test="water" aria-pressed="${state.test==="water"}">💧 Water test</button></div><div class="packaging-results"><h3>${t.title}</h3><p class="small">${t.method}</p><div class="package-cards">${["Mycelium sample","Plastic foam sample"].map((name,i)=>`<article class="package-card"><div class="package-picture ${i?"foam-sample":"mycelium-sample"}" aria-hidden="true">${state.test==="water"&&i===0?"💧":state.test==="drop"?"📦":"🛡️"}</div><strong>${name}</strong><p>${t.results[i]}</p><small>${t.detail[i]}</small></article>`).join("")}</div></div><strong>${t.question}</strong><div class="lab-buttons" role="group" aria-label="Choose evidence-based answer">${[["mycelium","Mycelium sample"],["foam","Plastic foam sample"],["both","Both samples"]].map(([key,label])=>`<button class="button secondary" data-package-choice="${key}" aria-pressed="${state.choice===key}">${label}</button>`).join("")}</div><div class="lab-result ${state.choice?(right?"match":"contrast"):""}" role="status">${state.choice?(right?"Correct! "+t.success:"Try again. Compare the two observations for this test."):"Compare the results, then choose your answer."}</div>`;
}
function experienceView(j){
 let a=j.experience.slides[session.slide];
 return `${mediaView(j)}${j.experience.media?.checkpoint?quizView(j.experience.media.checkpoint,"media"):""}${j.experience.lab==="camouflage"?`<section class="activity lab" id="camouflage-lab">${camouflageLab()}</section>`:""}${j.experience.lab==="traps"?`<section class="activity lab" id="trap-lab">${trapLab()}</section>`:""}${j.experience.lab==="microbes"?`<section class="activity lab" id="microbe-lab">${microbeLab()}</section>`:""}${j.experience.lab==="packaging"?`<section class="activity lab" id="packaging-lab">${packagingLab()}</section>`:""}${j.experience.lab==="recycling"?`<section class="activity lab" id="waste-lab">${wasteLab()}</section>`:""}${j.experience.lab==="suit"?`<section class="activity lab" id="suit-lab">${suitLab()}</section>`:""}${j.experience.lab==="harvest-cycle"?`<section class="activity lab" id="harvest-lab">${harvestLab()}</section>`:""}${j.experience.lab==="space-farm"?`<section class="activity lab" id="space-farm-lab">${spaceFarmLab()}</section>`:""}${j.experience.lab==="mozzie"?`<section class="activity lab" id="mozzie-lab">${mozzieLab()}</section>`:""}${j.experience.lab==="transformations"?`<section class="activity lab" id="transformation-lab">${transformationLab()}</section>`:""}${j.experience.lab==="magnet-evidence"?`<section class="activity lab" id="magnet-evidence-lab">${magnetEvidenceLab()}</section>`:""}${j.experience.lab==="magnet-maze"?`<section class="activity lab" id="magnet-maze-lab">${mazeLab()}</section>`:""}${j.experience.lab==="maglev"?`<section class="activity lab" id="maglev-lab">${maglevLab()}</section>`:""}${j.experience.lab==="tree-system"?`<section class="activity lab" id="tree-system-lab">${treeSystemLab()}</section>`:""}${j.experience.lab==="hydroponics"?`<section class="activity lab" id="hydroponics-lab">${hydroponicsLab()}</section>`:""}${j.experience.lab==="food-evidence"?`<section class="activity lab" id="food-evidence-lab">${foodEvidenceLab()}</section>`:""}${j.experience.lab==="gut-microbes"?`<section class="activity lab" id="gut-microbes-lab">${gutMicrobesLab()}</section>`:""}${j.experience.lab==="water-saving"?`<section class="activity lab" id="water-saving-lab">${waterSavingLab()}</section>`:""}${j.experience.lab==="heat-map"?`<section class="activity lab" id="heat-map-lab">${heatMapLab()}</section>`:""}${j.experience.lab==="evap-cooler"?`<section class="activity lab" id="evap-cooler-lab">${evapCoolerLab()}</section>`:""}${j.experience.lab==="night-light"?`<section class="activity lab" id="night-light-lab">${nightLightLab()}</section>`:""}${j.experience.lab==="mirror-box"?`<section class="activity lab" id="mirror-box-lab">${mirrorBoxLab()}</section>`:""}${j.experience.lab==="air-water"?`<section class="activity lab" id="air-water-lab">${airWaterLab()}</section>`:""}<div class="activity"><div class="story-head"><div><h3>${esc(j.experience.title)}</h3><p class="small">${esc(j.experience.label)}</p></div><button class="button secondary" data-read>🔊 Read aloud</button></div>
 <p class="small" id="audio-status" role="status">Read-aloud uses an on-device voice if available. You can always read the text below.</p><div class="story-card ${j.tone}"><div class="story-visual" aria-hidden="true">${a.icon}</div><div class="story-content"><small>Card ${session.slide+1} of ${j.experience.slides.length}</small><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></div></div>
 <div class="slide-controls"><button class="button secondary" data-slide="-1" ${session.slide===0?"disabled":""}>← Previous</button><span class="slide-dots" aria-label="Card ${session.slide+1} of ${j.experience.slides.length}">${j.experience.slides.map((_,i)=>`<button class="slide-dot ${i===session.slide?"on":""}" data-slide-index="${i}" aria-label="Open card ${i+1}" ${i===session.slide?'aria-current="true"':""}></button>`).join("")}</span><button class="button secondary" data-slide="1" ${session.slide===j.experience.slides.length-1?"disabled":""}>Next card →</button></div><details><summary>Read the full story / transcript</summary>${j.experience.slides.map(x=>`<p><strong>${esc(x.title)}</strong> — ${esc(x.text)}</p>`).join("")}</details></div>
 ${quizView(j.experience.quiz,"experience")}${quizView(j.experience.extra,"extra")}<div class="lesson-nav"><button class="button secondary" data-prev>← Equip</button><button class="button primary" data-next>Next: Empower →</button></div>`
}
function empowerView(j){return `<div class="activity goal"><h3>${esc(j.empower.title)}</h3><p>${esc(j.empower.summary)}</p></div>${studioView(j)}<div class="activity challenge"><h3>🌟 Your real-world challenge</h3><p>${esc(j.empower.challenge)}</p></div><details class="activity"><summary>Optional teacher-approved reading</summary><p>External sources are not required to complete this journal. Ask your teacher before opening.</p><ul>${j.sources.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a></li>`).join("")}</ul></details><div class="lesson-nav"><button class="button secondary" data-prev>← Experience</button></div>`}
function finishView(j){return `<div class="activity celebration"><div aria-hidden="true">🎉</div><h3>Mission complete!</h3><p>You practised all three Es. Your temporary creation and reflection have been cleared. Nothing was sent to a teacher by this portal. If you downloaded your portfolio, return to the SLS assignment to submit it.</p><p><strong>${esc(j.empower.challenge)}</strong></p><div class="finish-actions"><a class="button primary" href="#home">Explore more journals</a><button class="button secondary" data-restart>Practise again</button></div></div>`}
function curriculumOverview(){
 const official=["Curiosity","Creativity","Integrity","Objectivity","Open-mindedness","Resilience","Responsibility","Healthy Scepticism"];
 const ready=topics.filter(t=>t.veaId).map(t=>({topic:(t.level===4?"P4 · ":"")+t.name,focus:journals[t.veaId].focus}));
 return `<details class="activity curriculum-overview"><summary>P3 and P4 · VEA curriculum alignment</summary><p>Based on the eight Values, Ethics and Attitudes named in the 2023 MOE Primary Science syllabus (printed page 20). All eight now have a dedicated P3 or P4 journal; Objectivity is practised in P4 Human System, Light and Shadow, and Heat Energy. Other character dispositions may be discussed, but the primary label follows the syllabus.</p><div class="curriculum-grid">${official.map(v=>`<div><strong>${esc(v)}</strong><p>${esc(ready.filter(t=>t.focus===v).map(t=>t.topic).join(" · ")||"Upcoming focus")}</p></div>`).join("")}</div><a href="https://www.moe.gov.sg/-/media/files/primary/syllabus/2023-primary-science.pdf#page=21" target="_blank" rel="noopener noreferrer">MOE Primary Science syllabus ↗</a></details>`;
}
function renderTeacherResources(){
 main.innerHTML=`<a class="back" href="#home">← All journals</a><section class="teacher-resource-heading"><div><h1>Teacher Resources</h1><p>Plan, assign and assess the 28 Science Through IDEAs! journals with SLS.</p></div><a class="button secondary" href="TEACHER-SLS-GUIDE.md" download>↓ Teacher guide</a></section><aside class="privacy"><strong>Use SLS for submissions and progress monitoring.</strong> This public portal has no student records or grades. Pupils download their work locally and submit to their assigned SLS questions.</aside>${portfolioTeacherView()}${curriculumOverview()}${teacherAssessmentView()}`;
}
function changeStage(n){stopSpeech();session.stage=n;session.visited.add(n);renderJournal();focusMain()}
function getQuiz(id){let j=session.j;return id==="equip"?j.equip.quiz:id==="media"?j.experience.media.checkpoint:id==="experience"?j.experience.quiz:j.experience.extra}
main.addEventListener("click",e=>{
 let b=e.target.closest("button,[data-action]");if(!b)return;
 if(b.dataset.action==="catalogue"){e.preventDefault();$("#catalogue").scrollIntoView();return}
 if(b.dataset.level){level=Number(b.dataset.level);renderHome();main.querySelector(`[data-level="${level}"]`).focus();return}
 if(!session)return;
 if(session.stage===2&&!session.done&&b.hasAttribute("data-portfolio-pdf")){portfolioDownload();return}
 if(session.stage===2&&!session.done&&b.hasAttribute("data-portfolio-copy")){portfolioCopy();return}
 if(session.stage===2&&!session.done&&studioClick(b))return;
 if(mazeClick(b))return;
 if(matterLabClick(b))return;
 if(lightLabClick(b))return;
 if(heatLabClick(b))return;
 if(humanSystemLabClick(b))return;
 if(plantSystemLabClick(b))return;
 if(magnetLabClick(b))return;
 if(animalCycleLabClick(b))return;
 if(plantCycleLabClick(b))return;
 if(materialLabClick(b))return;
 if(b.dataset.packageTest!==undefined&&session.j.experience.lab==="packaging"){if(Object.hasOwn(packagingTests,b.dataset.packageTest)){session.packaging={test:b.dataset.packageTest,choice:null};$("#packaging-lab").innerHTML=packagingLab();$("#packaging-lab").querySelector(`[data-package-test="${b.dataset.packageTest}"]`).focus()}return}
 if(b.dataset.packageChoice!==undefined&&session.j.experience.lab==="packaging"){if(["mycelium","foam","both"].includes(b.dataset.packageChoice)){session.packaging.choice=b.dataset.packageChoice;$("#packaging-lab").innerHTML=packagingLab();$("#packaging-lab").querySelector(`[data-package-choice="${b.dataset.packageChoice}"]`).focus()}return}
 if(b.dataset.microbe!==undefined&&session.j.experience.lab==="microbes"){const n=Number(b.dataset.microbe);if(microbeSteps[n]){session.microbe=n;$("#microbe-lab").innerHTML=microbeLab();$("#microbe-lab").querySelector(`[data-microbe="${n}"]`).focus()}return}
 if(b.dataset.habitat!==undefined&&session.j.experience.lab==="camouflage"){updateLab("habitat",b.dataset.habitat);return}
 if(b.dataset.skin!==undefined&&session.j.experience.lab==="camouflage"){updateLab("skin",b.dataset.skin);return}
 if(b.hasAttribute("data-test-camo")&&session.j.experience.lab==="camouflage"){updateLab("test");return}
 if(b.dataset.trapPlant!==undefined&&session.j.experience.lab==="traps"){updateTrap("plant",b.dataset.trapPlant);return}
 if(b.dataset.trapAnswer!==undefined&&session.j.experience.lab==="traps"){updateTrap("answer",b.dataset.trapAnswer);return}
 if(b.hasAttribute("data-load-media")){loadMedia();return}
 if(b.hasAttribute("data-unload-media")){unloadMedia();return}
 if(b.dataset.stage!==undefined&&!session.done){changeStage(Number(b.dataset.stage));return}
 if(b.hasAttribute("data-next")){changeStage(Math.min(2,session.stage+1));return}
 if(b.hasAttribute("data-prev")){changeStage(Math.max(0,session.stage-1));return}
 if(b.dataset.check){let id=b.dataset.check;session.answers[id].checked=true;let box=b.closest("[data-quiz]");let q=getQuiz(id),a=session.answers[id],right=isCorrect(q,a.selected);let fb=box.querySelector(".feedback");fb.className="feedback "+(right?"correct":"try");fb.textContent=(right?"Well done! ":"Keep thinking! ")+(right?q.success:q.retry);return}
 if(b.dataset.slide!==undefined||b.dataset.slideIndex!==undefined){stopSpeech();session.slide=b.dataset.slideIndex!==undefined?Number(b.dataset.slideIndex):session.slide+Number(b.dataset.slide);renderJournal();main.querySelector(".story-card").setAttribute("tabindex","-1");main.querySelector(".story-card").focus();return}
 if(b.hasAttribute("data-read")){let status=$("#audio-status");if(!("speechSynthesis" in window)){status.textContent="Read-aloud is not available on this device. Read the text below.";return}let synth=window.speechSynthesis;if(synth.speaking){synth.cancel();status.textContent="Read-aloud stopped.";return}let voice=synth.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang));if(!voice){status.textContent="No on-device English voice is available. Please read the story or transcript.";return}let slide=session.j.experience.slides[session.slide];let u=new SpeechSynthesisUtterance(slide.title+". "+slide.text);u.voice=voice;u.rate=.9;u.onend=()=>{if(status.isConnected)status.textContent="Finished reading."};u.onerror=()=>{if(status.isConnected)status.textContent="Read-aloud unavailable. Please read the text below."};status.textContent="Reading this card. Press Read aloud again to stop.";synth.speak(u);return}
 if(b.hasAttribute("data-submit")){if(session.portfolioBusy){$("#submit-error").textContent="Wait for the PDF download to finish before clearing your work.";return}if(!studioReady()||!session.studio.reflection.trim()){$("#submit-error").className="feedback try";$("#submit-error").textContent=!studioReady()?(session.j.id==="light-vea"&&!auditComplete()?"Record all four conditions or select the fictional example first.":studioMissions[session.j.id]?.locations&&!session.studio.location?"Choose your school location first.":"Choose a mode and complete your creation first."):"Add your final reflection before finishing.";return}if(!session.studio.portfolioClear){$("#submit-error").textContent="Confirm that you have saved what you need (or are only practising) before clearing your work.";return}completed.add(session.j.id);session.reflections=["",""];session.answers={};session.poll=null;session.lab={habitat:"rock",skin:"sand",tested:false};session.trap={plant:0,answers:{}};session.microbe=0;session.packaging={test:"drop",choice:null};session.materials=freshMaterials();session.plantCycles=freshPlantCycles();session.animalCycles=freshAnimalCycles();session.magnets=freshMagnets();session.plantSystems=freshPlantSystems();session.humans=freshHumans();session.matter=freshMatter();session.light=freshLight();session.heat=freshHeat();session.studio=newStudio();session.done=true;renderJournal();focusMain();return}
 if(b.hasAttribute("data-restart")){currentRoute="";route();return}
});
main.addEventListener("change",e=>{
 let t=e.target;
 if(t.id==="topic-filter"){filter=t.value;renderHome();$("#topic-filter").focus();return}
 if(!session)return;
 if(studioChange(t))return;
 if(t.name==="poll"){session.poll=Number(t.value);let fb=t.closest(".activity").querySelector(".feedback");fb.className="feedback correct";fb.textContent=session.j.equip.poll.feedback;return}
 let box=t.closest("[data-quiz]");if(!box)return;let id=box.dataset.quiz;let selected=[...box.querySelectorAll("input:checked")].map(x=>Number(x.value));session.answers[id]={selected,checked:false};box.querySelectorAll(".option").forEach(o=>o.classList.toggle("chosen",o.querySelector("input").checked));box.querySelector(".check").disabled=!selected.length;let f=box.querySelector(".feedback");f.className="feedback";f.textContent="";
});
main.addEventListener("input",e=>{studioInput(e.target)});
window.addEventListener("hashchange",route);window.addEventListener("pagehide",stopSpeech);route();
