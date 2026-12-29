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
for(const f of ['topics.js','dog.js','insects.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
const run=s=>vm.runInContext(s,ctx);const go=h=>{hash.hash=h;run('route()')};
const has=s=>assert.ok(main.innerHTML.includes(s),s);
const count=s=>main.innerHTML.split(s).length-1;
const click=attributes=>handlers.click({target:{closest:()=>({dataset:attributes,hasAttribute:k=>Object.hasOwn(attributes,k.replace('data-',''))})}});
assert.equal(count('class="topic-card"'),9);assert.equal(count('journal-link unavailable'),16);
has("A Dog in Danger!");has("Could Insects Be Our Future Food?");
click({level:'4'});assert.equal(count('class="topic-card"'),5);assert.equal(count('journal-link unavailable'),10);
handlers.change({target:{id:'topic-filter',value:'ready'}});has('coming soon');click({level:'3'});assert.equal(count('class="topic-card"'),1);
handlers.change({target:{id:'topic-filter',value:'all'}});
const topics=run('topics');assert.equal(topics.length,14);assert.equal(topics.filter(t=>t.veaId).length,1);
for(const id of ['dog','insects']){
 go('#journal/'+id);has('EQUIP');has('EXPERIENCE');has('EMPOWER');has('My mission');has('Check answer');
 const q=run('session.j.equip.quiz');assert.equal(run('isCorrect(session.j.equip.quiz,[])'),false);
 assert.equal(run('isCorrect(session.j.equip.quiz,session.j.equip.quiz.correct)'),true);
 // Verify incorrect and correct selections in real template rendering.
 run('session.answers.equip={selected:[],checked:true};renderJournal()');has('Keep thinking!');
 run('session.answers.equip={selected:session.j.equip.quiz.correct,checked:true};renderJournal()');has('Well done!');
 click({next:''});has('Card 1 of 4');has('Read the full story / transcript');
 has('Load teacher-approved video');has("Can't watch? Read the key ideas");has('Explore original resource');
 assert.ok(!main.innerHTML.includes('<iframe'));
 assert.match(run('mediaUrl(session.j.experience.media)'),/^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}\?/);
 if(id==='insects'){assert.match(run('mediaUrl(session.j.experience.media)'),/start=45/);assert.match(run('mediaUrl(session.j.experience.media)'),/end=180/);}
 click({'load-media':''});let frame=get('#video-host').children[0];assert.equal(frame.tagName,'iframe');assert.match(frame.src,/youtube-nocookie/);assert.equal(frame.referrerPolicy,'strict-origin-when-cross-origin');assert.equal(frame.allowFullscreen,true);
 assert.equal(get('[data-unload-media]').hidden,false);
 click({'unload-media':''});has('Load teacher-approved video');assert.ok(!main.innerHTML.includes('<iframe'));
 run('session.answers.media={selected:session.j.experience.media.checkpoint.correct,checked:true};renderJournal()');has('Well done!');
 click({slide:'1'});has('Card 2 of 4');click({slideIndex:'3'});has('Card 4 of 4');
 if(id==='dog')has('A caring choice');else has('Safety matters');
 // Exercise browser narration fallback through actual handler.
 click({read:''});assert.match(get('#audio-status').textContent,/not available/);
 run('session.answers.experience={selected:session.j.experience.quiz.correct,checked:true};session.answers.extra={selected:session.j.experience.extra.correct,checked:true};renderJournal()');assert.equal(count('Well done!'),3);
 click({next:''});has('My final reflections');has('Demo submission only');
 click({submit:''});assert.match(get('#submit-error').textContent,/both questions/);
 handlers.input({target:{dataset:{reflection:'0'},value:'Fictional <example> & answer'}});assert.equal(run('session.reflections[0]'),'Fictional <example> & answer');
 run('renderJournal()');has('Fictional &lt;example&gt; &amp; answer');
 click({sample:''});assert.ok(run('session.reflections.every(x=>x.length>0)'));
 click({submit:''});has('Mission complete!');assert.equal(run('session.reflections.join("")'),'');assert.equal(run('Object.keys(session.answers).length'),0);
 click({restart:''});has('My mission');assert.equal(run('session.stage'),0);
}
go('#home');assert.equal(count('Practised this session'),2);
go('#dashboard');assert.equal(count('activity sample'),6);has('FICTIONAL DATA');
handlers.change({target:{id:'group-filter',value:'0'}});assert.equal(count('activity sample'),3);
handlers.change({target:{id:'journal-filter',value:'insects'}});assert.equal(count('activity sample'),1);has('25%');
assert.ok(!main.innerHTML.includes('Fictional &lt;example&gt;')); 
const code=fs.readFileSync(path.join(root,'app.js'),'utf8');assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|WebSocket)\b/.test(code));
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.match(html,/connect-src 'none'/);assert.match(html,/frame-src https:\/\/www\.youtube-nocookie\.com/);assert.match(html,/form-action 'none'/);assert.ok(!/<form\b/.test(html));
for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g))assert.ok(fs.existsSync(path.join(root,m[1])),m[1]);
assert.ok(fs.existsSync(path.join(root,'hero.png')));
console.log('PASS — 14-topic catalogue, level/filter navigation, both 3Es journals, quiz logic, story cards and transcript, speech fallback, validation, escaped reflection text, demo completion and clearing, sample filters, click-to-load media, media checkpoints, and source-level privacy checks.');
