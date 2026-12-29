/* Run with NODE_PATH pointing to @napi-rs/canvas and pdf-lib. No browser/network. */
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict'),os=require('node:os'),cp=require('node:child_process');
const {createCanvas}=require('@napi-rs/canvas');const {PDFDocument}=require('pdf-lib');
const files=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').matchAll(/<script src="([^"?]+)\?v=17\.1"/g);
const ctx=vm.createContext({window:{IDEAS:{journals:{}},scrollTo(){},addEventListener(){}},document:{querySelector(){return {innerHTML:'',focus(){},querySelector(){return{focus(){}}},setAttribute(){},removeAttribute(){},addEventListener(){}}},createElement(tag){if(tag==='canvas')return createCanvas(1000,1300);return {click(){},remove(){}}},body:{appendChild(){}}},location:{hash:'#home'},URLSearchParams,console,setTimeout,clearTimeout});
for(const [,f] of files)vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),ctx,{filename:f});
const run=s=>vm.runInContext(s,ctx);
const ids=run('Object.keys(journals)');assert.equal(ids.length,28);
(async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ideas-pdf-'));let count=0;
 for(const id of ids){
  ctx.location.hash='#journal/'+id;run('route();session.stage=2;session.studio.reflection="Fictional reflection: the evidence supports my conclusion.";session.answers.equip={selected:session.j.equip.quiz.correct,checked:true};session.studio.checks[0]=true');
  if(id==='light-vea')run('auditExample()');
  const modes=run('studioModesFor(session.j).map(x=>x.id)');
  for(const mode of modes){
   run('session.studio.mode='+JSON.stringify(mode)+';studioSample()');if(mode==='draw')run('studioDraft().marks.push({type:"stroke",colour:"#22845a",size:5,points:[[10,10],[200,200]]},{type:"stamp",icon:"🌱",x:100,y:100})');
   const bytes=await run('makePortfolioPDF()');const pdf=await PDFDocument.load(Buffer.from(bytes));assert.ok(pdf.getPageCount()>=2);assert.equal(pdf.getTitle(),run('session.j.title')+' - Science Through IDEAs!');
   const f=path.join(dir,id+'-'+mode+'.pdf');fs.writeFileSync(f,Buffer.from(bytes));
   const t=cp.execFileSync('pdftotext',[f,'-'],{encoding:'utf8'});for(const v of ['Fictional reflection: the evidence supports my conclusion.','EQUIP','EXPERIENCE','EMPOWER','CONSOLIDATION','MY SUCCESS CHECKLIST','Checked: correct'])assert.ok(t.includes(v),id+' '+mode+' missing '+v);
   count++;
  }
 }
 // Unicode fallback and long user text. Preserve the original via ActualText.
 ctx.location.hash='#journal/dog';run('route();session.stage=2;session.studio.mode="write";studioSample();session.studio.reflection="温度 🌱 Evidence: "+ "This is a fictional long response. ".repeat(20).slice(0,650);');
 const b=await run('makePortfolioPDF()');const f=path.join(dir,'unicode.pdf');fs.writeFileSync(f,Buffer.from(b));const txt=cp.execFileSync('pdftotext',[f,'-'],{encoding:'utf8'});assert.ok(txt.includes('温度')||txt.includes('Evidence:'),'Unicode fallback text lost');assert.ok(txt.includes('fictional long response'));
 // Exercise the download handoff and both clipboard routes with mocked browser controls.
 const fields=new Map();const get=k=>{if(!fields.has(k))fields.set(k,{textContent:'',value:'',hidden:true,disabled:false,focus(){},select(){this.selected=true}});return fields.get(k)};
 ctx.getPortfolioElement=get;run('main.querySelector=getPortfolioElement');
 let copied=null;ctx.navigator={clipboard:{writeText:async t=>{copied=t}}};
 await run('portfolioCopy()');assert.equal(copied,run('session.studio.reflection.trim()'));assert.match(get('#portfolio-status').textContent,/Reflection copied/);
 ctx.navigator={clipboard:{writeText:async()=>{throw Error('blocked')}}};await run('portfolioCopy()');assert.equal(get('#portfolio-copy-fallback').hidden,false);assert.ok(get('#portfolio-copy-text').selected);assert.equal(get('#portfolio-copy-text').value,run('session.studio.reflection.trim()'));
 let downloaded=null,blob=null;ctx.Blob=Blob;ctx.URL={createObjectURL:b=>{blob=b;return 'blob:test'},revokeObjectURL(){}};
 const oldCreate=ctx.document.createElement;ctx.document.createElement=tag=>tag==='a'?{click(){downloaded={name:this.download,href:this.href}},remove(){}}:oldCreate(tag);
 ctx.setTimeout=(f,ms)=>setTimeout(f,Math.min(ms,2));await run('portfolioDownload()');assert.equal(downloaded.name,'IDEAs-dog-Portfolio.pdf');assert.equal(blob.type,'application/pdf');assert.ok(blob.size>1000);assert.match(get('#portfolio-status').textContent,/Download requested/);
 console.log('PASS: '+count+' PDF portfolios across all 28 journals and formats; extractable responses, multi-page files and Unicode/long-text fallback. Test directory '+dir);
})().catch(e=>{console.error(e);process.exit(1)});
