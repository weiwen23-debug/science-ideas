// No dependencies. Exercises the real application code against a minimal DOM harness.
// This is not a real-browser layout test.
const vm=require('node:vm'); const fs=require('node:fs'); const path=require('node:path'); const assert=require('node:assert/strict');
const root=__dirname;
const handlers={},elements=new Map();
function el(){return {innerHTML:'',textContent:'',className:'',value:'',isConnected:true,focus(){},setAttribute(){},removeAttribute(){},scrollIntoView(){},classList:{toggle(){},add(){}},replaceChildren(...children){this.children=children},querySelector:get,querySelectorAll(){return[]}}}
function get(selector){if(!elements.has(selector))elements.set(selector,el());return elements.get(selector)}
const main=get('#main');main.addEventListener=(event,handler)=>handlers[event]=handler;
const hash={hash:'#home'};const win={scrollTo(){},addEventListener(){}};
const ctx=vm.createContext({window:win,document:{querySelector:get,createElement:tag=>({...el(),tagName:tag})},location:hash,console,URLSearchParams});
for(const f of ['topics.js','dog.js','insects.js','animal-vea.js','animal-extension.js','plant-vea.js','plant-extension.js','bacteria-vea.js','bacteria-extension.js','fungi-vea.js','fungi-extension.js','materials-vea.js','materials-extension.js','materials-labs.js','plant-cycles-vea.js','plant-cycles-extension.js','plant-cycle-labs.js','animal-cycles-vea.js','animal-cycles-extension.js','animal-cycle-labs.js','consolidation.js','studio.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
const run=s=>vm.runInContext(s,ctx);const go=h=>{hash.hash=h;run('route()')};
const has=s=>assert.ok(main.innerHTML.includes(s),s);
const count=s=>main.innerHTML.split(s).length-1;
const click=attributes=>handlers.click({target:{closest:()=>({dataset:attributes,hasAttribute:k=>Object.hasOwn(attributes,k.replace('data-',''))})}});
assert.equal(count('class="topic-card"'),9);assert.equal(count('journal-link unavailable'),2);
has("A Dog in Danger!");has("Could Insects Be Our Future Food?");
click({level:'4'});assert.equal(count('class="topic-card"'),5);assert.equal(count('journal-link unavailable'),10);
handlers.change({target:{id:'topic-filter',value:'ready'}});has('coming soon');click({level:'3'});assert.equal(count('class="topic-card"'),8);
handlers.change({target:{id:'topic-filter',value:'all'}});
const topics=run('topics');assert.equal(topics.length,14);assert.equal(topics.filter(t=>t.veaId).length,8);
for(const id of ['dog','insects','animal-vea','animal-extension','plant-vea','plant-extension','bacteria-vea','bacteria-extension','fungi-vea','fungi-extension','materials-vea','materials-extension','plant-cycles-vea','plant-cycles-extension','animal-cycles-vea','animal-cycles-extension']){
 go('#journal/'+id);has('EQUIP');has('EXPERIENCE');has('EMPOWER');has('My mission');has('Check answer');
 const q=run('session.j.equip.quiz');assert.equal(run('isCorrect(session.j.equip.quiz,[])'),false);
 assert.equal(run('isCorrect(session.j.equip.quiz,session.j.equip.quiz.correct)'),true);
 // Verify incorrect and correct selections in real template rendering.
 run('session.answers.equip={selected:[],checked:true};renderJournal()');has('Keep thinking!');
 run('session.answers.equip={selected:session.j.equip.quiz.correct,checked:true};renderJournal()');has('Well done!');
 if(id==='animal-vea'){run('session.poll=2');} click({next:''});has('Card 1 of 4');has('Read the full story / transcript');
 if(id==='animal-extension'){has('Camouflage lab');click({skin:'sand'});click({'test-camo':''});assert.match(get('#camouflage-lab').innerHTML,/Contrasting pattern: easier to spot/);click({skin:'rock'});click({'test-camo':''});assert.match(get('#camouflage-lab').innerHTML,/Similar pattern: harder to spot/);click({habitat:'sand'});click({'test-camo':''});assert.match(get('#camouflage-lab').innerHTML,/Contrasting pattern: easier to spot/);click({skin:'sand'});click({'test-camo':''});assert.match(get('#camouflage-lab').innerHTML,/Similar pattern: harder to spot/);}
 if(id==='plant-extension'){
  has('Trap Detective'); has('0 of 3 traps matched');
  click({trapAnswer:'sticky'});assert.match(get('#trap-lab').innerHTML,/Try again/);
  click({trapAnswer:'snap'});assert.match(get('#trap-lab').innerHTML,/1 of 3 traps matched/);
  click({trapPlant:'1'});assert.match(get('#trap-lab').innerHTML,/hollow cup-shaped leaf/);
  click({trapAnswer:'pitfall'});assert.match(get('#trap-lab').innerHTML,/2 of 3 traps matched/);
  click({trapPlant:'2'});click({trapAnswer:'sticky'});assert.match(get('#trap-lab').innerHTML,/3 of 3 traps matched/);
  click({trapPlant:'0'});assert.match(get('#trap-lab').innerHTML,/Correct! The two halves/);
 }
 if(id==='bacteria-extension'){has('Milk to yoghurt');click({microbe:'1'});assert.match(get('#microbe-lab').innerHTML,/produce acid/);click({microbe:'2'});assert.match(get('#microbe-lab').innerHTML,/milk thicken/);}
 if(id==='fungi-extension'){has('Packaging detective');has('fictional practice results');click({packageChoice:'mycelium'});assert.match(get('#packaging-lab').innerHTML,/Try again/);click({packageChoice:'both'});assert.match(get('#packaging-lab').innerHTML,/Correct! Both models/);click({packageTest:'water'});assert.match(get('#packaging-lab').innerHTML,/Water reached the model/);click({packageChoice:'foam'});assert.match(get('#packaging-lab').innerHTML,/Correct! The model stayed dry/);}
 if(id==='materials-vea'){has('Waste or Wonder sorting mission');click({wasteAnswer:'waste'});assert.match(get('#waste-lab').innerHTML,/Try again/);click({wasteAnswer:'reuse'});assert.match(get('#waste-lab').innerHTML,/1 of 4 items/);click({wasteItem:'1'});click({wasteAnswer:'recycle'});click({wasteItem:'2'});click({wasteAnswer:'waste'});click({wasteItem:'3'});click({wasteAnswer:'recycle'});assert.match(get('#waste-lab').innerHTML,/4 of 4 items sorted correctly/);}
 if(id==='materials-extension'){has('Build your superhero suit');has('fictional sample test results');has('Clear helmet visor');has('Flexible gloves');assert.ok(!main.innerHTML.includes('Wiping patch'));click({suitChoice:'clear'});assert.match(get('#suit-lab').innerHTML,/Try again/);click({suitChoice:'coated'});assert.match(get('#suit-lab').innerHTML,/1 of 3 parts matched/);click({suitPart:'visor'});click({suitChoice:'clear'});assert.match(get('#suit-lab').innerHTML,/2 of 3 parts matched/);click({suitPart:'gloves'});click({suitChoice:'paper'});assert.match(get('#suit-lab').innerHTML,/Try again/);click({suitChoice:'stretch'});assert.match(get('#suit-lab').innerHTML,/3 of 3 parts matched/);click({suitPart:'cape'});assert.match(get('#suit-lab').innerHTML,/Correct! The coated fabric/);}
 if(id==='plant-cycles-vea'){has('Seed-to-harvest mission');click({cycleChoice:'adult'});assert.match(get('#harvest-lab').innerHTML,/Try again/);for(const stage of ['seed','young','adult','fruit'])click({cycleChoice:stage});assert.match(get('#harvest-lab').innerHTML,/4 of 4 stages completed/);click({cycleReset:''});assert.match(get('#harvest-lab').innerHTML,/0 of 4 stages completed/);click({cycleChoice:'seed'});assert.equal(run('session.plantCycles.sequence.step'),1);}
 if(id==='plant-cycles-extension'){has('Space farm mission');has('fictional practice observations');click({spaceAnswer:'0'});assert.match(get('#space-farm-lab').innerHTML,/Try again/);click({spaceAnswer:'1'});assert.match(get('#space-farm-lab').innerHTML,/1 of 3 missions/);click({spaceMission:'1'});click({spaceAnswer:'2'});assert.match(get('#space-farm-lab').innerHTML,/2 of 3 missions/);click({spaceMission:'2'});click({spaceAnswer:'0'});assert.match(get('#space-farm-lab').innerHTML,/3 of 3 missions solved/);click({spaceMission:'0'});assert.match(get('#space-farm-lab').innerHTML,/Correct! More seeds/);}
 if(id==='animal-cycles-vea'){has('Mozzie detectives');has('Larva');has('Pupa');click({mozzieAnswer:'0'});assert.match(get('#mozzie-lab').innerHTML,/Try again/);click({mozzieAnswer:'1'});assert.match(get('#mozzie-lab').innerHTML,/1 of 4 spots/);click({mozzieSpot:'1'});click({mozzieAnswer:'0'});assert.match(get('#mozzie-lab').innerHTML,/Eggs may cling/);click({mozzieSpot:'2'});click({mozzieAnswer:'0'});assert.match(get('#mozzie-lab').innerHTML,/Try again/);click({mozzieAnswer:'2'});click({mozzieSpot:'3'});click({mozzieAnswer:'0'});assert.match(get('#mozzie-lab').innerHTML,/4 of 4 spots/);click({mozzieReset:''});assert.match(get('#mozzie-lab').innerHTML,/0 of 4 spots/);click({mozzieAnswer:'1'});}
 if(id==='animal-cycles-extension'){has('Transformation files');has('fictional observation records');click({transformAnswer:'0'});assert.match(get('#transformation-lab').innerHTML,/Try again/);click({transformAnswer:'1'});assert.match(get('#transformation-lab').innerHTML,/1 of 3 cases/);click({transformCase:'1'});click({transformAnswer:'0'});assert.match(get('#transformation-lab').innerHTML,/2 of 3 cases/);click({transformCase:'2'});click({transformAnswer:'0'});assert.match(get('#transformation-lab').innerHTML,/Try again/);click({transformAnswer:'2'});assert.match(get('#transformation-lab').innerHTML,/3 of 3 cases/);click({transformReset:''});assert.match(get('#transformation-lab').innerHTML,/0 of 3 cases/);click({transformAnswer:'1'});}
 has('Load teacher-approved video');has("Can't watch? Read the key ideas");has('Explore original resource');
 assert.ok(!main.innerHTML.includes('<iframe'));
 assert.match(run('mediaUrl(session.j.experience.media)'),/^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}\?/);
 if(id==='insects'){assert.match(run('mediaUrl(session.j.experience.media)'),/start=45/);assert.match(run('mediaUrl(session.j.experience.media)'),/end=180/);}
 click({'load-media':''});let frame=get('#video-host').children[0];assert.equal(frame.tagName,'iframe');assert.match(frame.src,/youtube-nocookie/);assert.equal(frame.referrerPolicy,'strict-origin-when-cross-origin');assert.equal(frame.allowFullscreen,true);
 assert.equal(get('[data-unload-media]').hidden,false);
 click({'unload-media':''});has('Load teacher-approved video');assert.ok(!main.innerHTML.includes('<iframe'));
 run('session.answers.media={selected:session.j.experience.media.checkpoint.correct,checked:true};renderJournal()');has('Well done!');
 click({slide:'1'});has('Card 2 of 4');click({slideIndex:'3'});has('Card 4 of 4');
 if(id==='dog')has('A caring choice');else if(id==='insects')has('Safety matters');else if(id==='animal-vea')has("clean-up crew");else if(id==='animal-extension')has('Nature inspires inventors');else if(id==='plant-vea')has('Care is thoughtful action');else if(id==='plant-extension')has('Still a plant!');else if(id==='bacteria-vea')has('Evidence before judgement');else if(id==='bacteria-extension')has('Ask a scientist');else if(id==='fungi-vea')has('Make a fair claim');else if(id==='fungi-extension')has('Choose using evidence');else if(id==='materials-vea')has('Responsibility in action');else if(id==='materials-extension')has('Test your design');else if(id==='plant-cycles-vea')has('Gratitude in action');else if(id==='plant-cycles-extension')has('Plan for the next generation');else if(id==='animal-cycles-vea')has('Stage 4 · Adult');else has('Evidence before conclusions');
 // Exercise browser narration fallback through actual handler.
 click({read:''});assert.match(get('#audio-status').textContent,/not available/);
 run('session.answers.experience={selected:session.j.experience.quiz.correct,checked:true};session.answers.extra={selected:session.j.experience.extra.correct,checked:true};renderJournal()');assert.equal(count('Well done!'),3);
 click({next:''});has('Empower Studio'.toUpperCase());has('My final reflection');has('APPLY YOUR LEARNING');has('Build your explanation');has('Check your reasoning');has('Demo submission only');assert.ok(run('consolidations[session.j.id].scenario.length>50'));has(run('esc(consolidations[session.j.id].question)'));has(run('esc(consolidations[session.j.id].scenario)'));assert.ok(!main.innerHTML.includes(run('esc(consolidations[session.j.id].model)')));if(id==='animal-vea'){has('Your first impression:');has('I feel uneasy or afraid of bats.');}
 for(const mode of ['draw','comic','poster','song','write','speak']){
  click({studioMode:mode});assert.equal(run('session.studio.mode'),mode);has('Download my creation');
  assert.equal(run('studioReady()'),false);
  run('studioSample();renderJournal()');assert.equal(run('studioReady()'),true);assert.equal(run('session.studio.reflection'),'');
 }
 click({studioSupport:'open'});assert.equal(run('session.studio.support'),'open');assert.ok(!main.innerHTML.includes('Ideas and sentence starters'));assert.ok(!main.innerHTML.includes('Build your explanation'));
 click({studioMode:'write'});handlers.input({target:{dataset:{studioField:'writing'},value:'Fictional <example> & answer'}});run('renderJournal()');has('Fictional &lt;example&gt; &amp; answer');
 handlers.input({target:{dataset:{},id:'studio-reflection',value:''}});click({submit:''});assert.match(get('#submit-error').textContent,/final reflection/);
 handlers.input({target:{dataset:{},id:'studio-reflection',value:'Fictional reflection'}});click({submit:''});has('Mission complete!');assert.equal(run('Object.keys(session.studio.drafts).length'),0);assert.equal(run('session.studio.reflection'),'');assert.equal(run('Object.keys(session.answers).length'),0);assert.equal(run('Object.keys(session.trap.answers).length'),0);assert.equal(run('Object.keys(session.materials.suit.choices).length'),0);assert.equal(run('Object.keys(session.materials.waste.answers).length'),0);
 assert.equal(run('session.plantCycles.sequence.step'),0);assert.equal(run('Object.keys(session.plantCycles.space.answers).length'),0);
 assert.equal(run('Object.keys(session.animalCycles.mozzie.answers).length'),0);assert.equal(run('Object.keys(session.animalCycles.transform.answers).length'),0);
 click({restart:''});has('My mission');assert.equal(run('session.stage'),0);
}
go('#home');assert.equal(count('Practised this session'),16);
go('#dashboard');assert.equal(count('activity sample'),34);has('FICTIONAL DATA');has('Transfer scenario');has('Fictional developed response');has('Fictional developing response');
handlers.change({target:{id:'group-filter',value:'0'}});assert.equal(count('activity sample'),17);
handlers.change({target:{id:'journal-filter',value:'insects'}});assert.equal(count('activity sample'),1);has('25%');
assert.ok(!main.innerHTML.includes('Fictional &lt;example&gt;')); 
const code=['app.js','studio.js','materials-labs.js','plant-cycle-labs.js','animal-cycle-labs.js'].map(f=>fs.readFileSync(path.join(root,f),'utf8')).join(' ');assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|WebSocket)\b/.test(code));
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.match(html,/connect-src 'none'/);assert.match(html,/frame-src https:\/\/www\.youtube-nocookie\.com/);assert.match(html,/form-action 'none'/);assert.ok(!/<form\b/.test(html));
for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g))assert.ok(fs.existsSync(path.join(root,m[1].split('?')[0])),m[1]);
assert.ok(fs.existsSync(path.join(root,'hero.png')));
console.log('PASS — 14-topic catalogue, level/filter navigation, sixteen 3Es journals, quiz logic, story cards and transcript, speech fallback, validation, escaped reflection text, demo completion and clearing, sample filters, click-to-load media, media checkpoints, camouflage and trap model states, first-impression recall, six Empower modes per journal, support settings, clearing, and transfer scenarios, new consolidation prompts, no auto-filled answers, packaging evidence model, sorting and suit design, plant cycle sequencing and space farm investigation, mozzie inspection and transformation evidence, reset state, and source-level privacy checks.');
