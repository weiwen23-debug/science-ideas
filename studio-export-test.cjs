// Optional extended renderer test: requires @napi-rs/canvas (no network needed when installed).
const fs=require('node:fs'), vm=require('node:vm'), path=require('node:path'),assert=require('node:assert/strict');
const {createCanvas}=require('@napi-rs/canvas');
let downloaded=null;
const status={textContent:''},main={querySelector:s=>status,addEventListener(){},focus(){},innerHTML:''};
const ctx=vm.createContext({window:{IDEAS:{journals:{}},scrollTo(){},addEventListener(){}},document:{querySelector:s=>s==='#main'?main:status,createElement(tag){if(tag==='canvas')return createCanvas(1000,1300);return {click(){downloaded={href:this.href,name:this.download}},remove(){}}},body:{appendChild(){}}},location:{hash:'#home'},URLSearchParams,console});
const run=s=>vm.runInContext(s,ctx);
for(const f of ['topics.js','dog.js','insects.js','animal-vea.js','animal-extension.js','plant-vea.js','plant-extension.js','bacteria-vea.js','bacteria-extension.js','fungi-vea.js','fungi-extension.js','materials-vea.js','materials-extension.js','plant-cycles-vea.js','plant-cycles-extension.js','animal-cycles-vea.js','animal-cycles-extension.js','magnets-vea.js','magnets-extension.js','plant-system-vea.js','plant-system-extension.js','human-system-vea.js','human-system-extension.js','matter-vea.js','matter-extension.js','light-vea.js','light-extension.js','heat-vea.js','heat-extension.js','consolidation.js','studio.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),ctx);
run('let session={j:window.IDEAS.journals.dog,studio:newStudio()};const $=s=>document.querySelector(s);const esc=s=>String(s);');
for(const id of ['dog','insects','animal-vea','animal-extension','plant-vea','plant-extension','bacteria-vea','bacteria-extension','fungi-vea','fungi-extension','materials-vea','materials-extension','plant-cycles-vea','plant-cycles-extension','animal-cycles-vea','animal-cycles-extension','magnets-vea','magnets-extension','plant-system-vea','plant-system-extension','human-system-vea','human-system-extension','matter-vea','matter-extension','light-vea','light-extension','heat-vea','heat-extension']){
 run('session.j=window.IDEAS.journals['+JSON.stringify(id)+'];session.studio=newStudio()');
 if(id==='light-vea')run('auditExample()');
 for(const mode of (id==='matter-vea'?['draw','poster']:['draw','comic','poster','song','write','speak'])){
  run('session.studio.mode='+JSON.stringify(mode)+';studioSample()');
  if(mode==='draw')run('studioDraft().marks.push({type:"stroke",colour:"#22845a",size:5,points:[[10,10],[200,200]]},{type:"stamp",icon:"🌱",x:100,y:100})');
  downloaded=null;run('downloadStudio()');assert.ok(downloaded,id+' '+mode+' '+status.textContent);
  assert.match(downloaded.name,new RegExp(mode+'\\.(png|txt)$'));
  if(mode==='draw'||mode==='comic'||mode==='poster'){const png=Buffer.from(downloaded.href.split(',')[1],'base64');assert.equal(png.subarray(1,4).toString(),'PNG');assert.ok(png.length>1000)}
  else assert.match(decodeURIComponent(downloaded.href),/My Empower Studio creation/);
 }
}
console.log('PASS — native canvas generated 83 visual PNGs and 81 text exports across twenty-eight journals, including drawn strokes and stickers.');
