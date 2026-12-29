/* All portfolio content is created in memory, on this device. No upload or persistence. */
function portfolioView(){
 return `<section class="portfolio-panel activity"><span class="media-type">MY LEARNING PORTFOLIO</span><h3>Ready to share your learning?</h3><p>Complete your creation and final reflection above. Then save your work and return to the SLS assignment your teacher set.</p><div class="portfolio-actions"><button class="button primary" data-portfolio-pdf>↓ Download complete journal (PDF)</button><button class="button secondary" data-portfolio-copy>Copy final reflection</button></div><p id="portfolio-status" class="feedback" role="status"></p><div id="portfolio-copy-fallback" hidden><label for="portfolio-copy-text"><strong>Copy this text manually</strong></label><textarea id="portfolio-copy-text" readonly rows="5"></textarea><p class="small">Select the text, then choose Copy on your device.</p></div><ol class="portfolio-steps"><li>Open the downloaded PDF and check that it contains your work.</li><li>Return to the SLS assignment tab. Upload the PDF and paste your final reflection in the free-response box.</li><li>Submit in SLS. The portal cannot check whether SLS has received your work.</li></ol><label class="option"><input type="checkbox" data-portfolio-clear ${session.studio.portfolioClear?"checked":""}><span>I have saved what I need, or I am only practising. I understand finishing clears my temporary work.</span></label><p class="small">No names or personal details are needed. Keep files on an approved device and submit only through your school-approved SLS assignment. No files or journal answers are sent by this portal.</p><button class="button primary" data-submit>Finish and clear my work →</button><p id="submit-error" class="feedback" role="status"></p></section>`;
}
function portfolioTeacherView(){
 return `<section class="activity teacher-handoff"><h2>Use the portal with SLS</h2><p>One reusable submission module per topic: open the assigned journal in a new tab, download the PDF, paste the final reflection and upload the PDF in SLS. Student submissions and feedback belong in SLS.</p><a class="button secondary" href="TEACHER-SLS-GUIDE.md" download>↓ Download teacher guide and all journal links</a><details><summary>Direct links for all 28 journals</summary><div class="teacher-link-grid">${topics.map(t=>`<div><strong>P${t.level} · ${esc(t.name)}</strong>${[t.veaId,t.extensionId].map(id=>`<a href="https://weiwen23-debug.github.io/science-ideas/?v=17.1#journal/${id}" target="_blank" rel="noopener noreferrer">${esc(journals[id].title)} ↗</a><input aria-label="Direct link for ${esc(journals[id].title)}" readonly value="https://weiwen23-debug.github.io/science-ideas/?v=17.1#journal/${id}">`).join("")}</div>`).join("")}</div></details></section>`;
}
function teacherAssessmentView(){
 const prompt="Analyse the common consolidation responses for accurate science, relevant evidence, transfer of learning, and application of the stated VEA if applicable. Group recurring misconceptions and learning needs, citing short evidence from answers. Suggest age-appropriate feedback and follow-up teaching. Treat unattempted questions as missing data, not misconceptions. Do not infer a pupil’s character or intentions from a single reflection. Teacher to validate patterns before feedback.";
 return `<section class="activity"><h2>Assessment and feedback</h2><p>Use these formative criteria for journal work. Evaluate the learning evidence, not the pupil’s character or artistic skill.</p><div class="teacher-rubric-grid"><article><h3>Developing</h3><p>Partial scientific understanding, limited evidence or value/application not explained yet.</p></article><article><h3>Achieving</h3><p>Accurate science, relevant evidence and a practical, justified application of the value or idea.</p></article><article><h3>Extending</h3><p>Accurate science, evidence-based reasoning, thoughtful transfer or recognition of limitations.</p></article></div><h3>SLS Data Assistant prompt</h3><label for="teacher-feedback-prompt" class="small">Select and copy this prompt into Data Assistant for analysis of the written consolidation responses.</label><textarea id="teacher-feedback-prompt" readonly rows="6">${esc(prompt)}</textarea><p class="small">Review AI analysis for accuracy before providing feedback; direct analysis of PDF attachments by Data Assistant is not confirmed.</p><a href="https://www.learning.moe.edu.sg/teachers/teacher-user-guide/assess/analyse-students-responses-with-data-assistant/" target="_blank" rel="noopener noreferrer">SLS Data Assistant guide ↗</a><p>All 28 consolidation questions and teaching reference answers are included in the teacher guide. They are reference examples, not student records.</p></section>`;
}
function portfolioStatus(msg){const e=$("#portfolio-status");if(e)e.textContent=msg}
async function portfolioCopy(){
 const origin=session,text=origin.studio.reflection.trim();if(!text){portfolioStatus("Write your final reflection first.");return;}
 try{if(!navigator.clipboard?.writeText)throw Error("Clipboard unavailable");await navigator.clipboard.writeText(text);if(session!==origin||session.done)return;portfolioStatus("Reflection copied. Paste it into the SLS free-response box.");}
 catch(e){if(session!==origin||session.done)return;const host=$("#portfolio-copy-fallback"),field=$("#portfolio-copy-text");host.hidden=false;field.value=text;field.focus();field.select();portfolioStatus("Automatic copy is unavailable. Copy the selected text manually.");}
}
function portfolioCreationReady(){return studioReady()&&Boolean(session.studio.reflection.trim())}
function portfolioEvidence(){
 const s=session,out=[];const add=(k,v)=>out.push(k+": "+v), entries=o=>Object.entries(o||{}), cases=(rows,answers)=>entries(answers).forEach(([i,v])=>{const r=rows[i];if(r)add(r.question||r.name||r.title||"Case "+(Number(i)+1),r.options?.[v]??v)});
 switch(s.j.experience.lab){
 case "camouflage":if(s.lab.tested)add("Latest comparison",(s.lab.habitat==="rock"?"Rocky reef":"Sandy seabed")+" / "+(s.lab.skin==="rock"?"Dark mottled":"Light speckled")+" - "+(s.lab.habitat===s.lab.skin?"Similar pattern; harder to spot":"Contrasting pattern; easier to spot"));break;
 case "traps":entries(s.trap.answers).forEach(([i,v])=>add(trapClues[i].name,trapChoices.find(x=>x[0]===v)?.[1]||v));break;
 case "microbes":if(s.microbe>0)add("Last viewed model stage",microbeSteps[s.microbe].title);break;
 case "packaging":if(s.packaging.choice)add(packagingTests[s.packaging.test].question,{both:"Both samples",foam:"Plastic foam",mycelium:"Mycelium"}[s.packaging.choice]||s.packaging.choice);break;
 case "recycling":entries(s.materials.waste.answers).forEach(([i,v])=>add(wasteItems[i].name,v));break;
 case "suit":entries(s.materials.suit.choices).forEach(([k,v])=>add(suitParts.find(x=>x.id===k)?.name||k,suitSamples.find(x=>x.id===v)?.name||v));break;
 case "harvest-cycle":if(s.plantCycles.sequence.step>0)add("Life-cycle stages completed",s.plantCycles.sequence.step+" of "+cycleStages.length);if(s.plantCycles.sequence.choice)add("Last selected stage",s.plantCycles.sequence.choice);break;
 case "space-farm":cases(spaceMissions,s.plantCycles.space.answers);break;
 case "mozzie":cases(mozzieSpots,s.animalCycles.mozzie.answers);break;
 case "transformations":cases(transformationCases,s.animalCycles.transform.answers);break;
 case "magnet-evidence":entries(s.magnets.evidence.records).forEach(([i,r])=>add(magnetSamples[i].name,"Prediction: "+(r.prediction||"not recorded")+"; observation: "+(r.record||"not recorded")));break;
 case "magnet-maze":if(s.magnets.maze.tested||s.magnets.maze.trials.length>1)s.magnets.maze.trials.forEach((r,i)=>add("Trial "+(i+1),r.token+" token, "+r.board+" board: "+(r.moves?"moved":"did not move")));break;
 case "maglev":if(s.magnets.lev.tested)add("Facing poles",s.magnets.lev.train+" / "+s.magnets.lev.track+" - "+(s.magnets.lev.train===s.magnets.lev.track?"repulsion":"attraction"));cases(maglevQuestions,s.magnets.lev.answers);break;
 case "tree-system":cases(treeCases,s.plantSystems.tree.answers);break;
 case "hydroponics":s.plantSystems.farm.trials.forEach((r,i)=>add("Trial "+(i+1),r.solution+", light: "+r.light+", air: "+r.air+" - "+r.why));break;
 case "food-evidence":{const r=s.humans.food;if(r.prediction)add("Prediction",r.prediction);entries(r.tested).filter(x=>x[1]).forEach(([k])=>{const v=rumbleRecords.find(x=>x.id===k);if(v)add(v.title,v.context+" "+v.sound)});cases(foodClaims,r.answers);break;}
 case "gut-microbes":entries(s.humans.gut.tested).filter(x=>x[1]).forEach(([k])=>add("Sample "+k.toUpperCase(),k==="a"?"10 fibre units remain; no gas observed":"4 fibre units remain; gas observed"));cases(microbeQuestions,s.humans.gut.answers);break;
 case "water-saving":cases(waterCases,s.matter.water.answers);break;
 case "air-water":s.matter.air.trials.forEach((r,i)=>add("Trial "+(i+1),r.humidity+" air, "+r.surface+" surface: "+r.volume+" mL"));break;
 case "night-light":entries(s.light.night.tested).filter(x=>x[1]).forEach(([k])=>add(lampDesigns[k].name,lampDesigns[k].path+" path tiles; "+lampDesigns[k].garden+" garden tiles"));if(s.light.night.answer)add("My recommendation",lampDesigns[s.light.night.answer]?.name||s.light.night.answer);break;
 case "mirror-box":s.light.mirror.trials.forEach((r,i)=>add("Trial "+(i+1),r.setup+" mirrors, "+r.view+" viewpoint: illusion "+(r.ok?"works":"fails")));break;
 case "heat-map":entries(s.heat.map.tiles).forEach(([k,v])=>add("Tile in "+k,v+"°C"));entries(s.heat.map.places).forEach(([k,v])=>add(heatPlaces[k].name,v+"°C"));if(s.heat.map.answer)add("My selected conclusion",({court:"Courtyard is coolest",walk:"Covered walkway has lowest surface temperature",safe:"Coolest floor proves safety"})[s.heat.map.answer]);break;
 case "evap-cooler":s.heat.cool.trials.forEach((r,i)=>add("Trial "+(i+1),r.cloth+" cloth, "+(r.air==="dry"?"drier":"humid")+" air: 30°C to "+r.t+"°C"));break;
 }
 return out;
}
function portfolioQuiz(q,key){
 if(!q)return null;const a=session.answers[key];
 return [q.question,a?.selected?.length?a.selected.map(i=>q.options[i]).join(" / "):"Not answered",a?.selected?.length?(a.checked?(isCorrect(q,a.selected)?"Checked: correct":"Checked: try again"):"Not checked"):"Not checked"];
}
function portfolioSections(){
 const j=session.j,s=session.studio,m=studioMissions[j.id],c=consolidations[j.id],d=studioDraft(),sections=[];
 const eq=[],ex=[],emp=[],ref=[],self=[];
 if(j.equip.poll)eq.push([j.equip.poll.question,session.poll===null?"Not answered":j.equip.poll.options[session.poll]]);
 const a=portfolioQuiz(j.equip.quiz,"equip");if(a)eq.push([a[0],a[1]+" ("+a[2]+")"]);
 for(const [q,key] of [[j.experience.media?.checkpoint,"media"],[j.experience.quiz,"experience"],[j.experience.extra,"extra"]]){const z=portfolioQuiz(q,key);if(z)ex.push([z[0],z[1]+" ("+z[2]+")"])}
 if(j.experience.lab){const e=portfolioEvidence();ex.push(["Recorded investigation evidence (latest retained records; model results are illustrative)",e.length?e.join("\n"):"No investigation responses currently recorded."]);}else ex.push(["Investigation","Story and media exploration; video viewing is not tracked."]);
 emp.push(["Mission",m.mission],["Chosen mode",studioModesFor(j).find(x=>x.id===s.mode)?.title||s.mode],["Support selected",supportLevels.find(x=>x[0]===s.support)?.[1]||s.support]);
 if(m.locations&&s.location)emp.push(["School location",m.locations.find(x=>x[0]===s.location)?.[1]||s.location]);
 if(j.id==="light-vea"&&s.lightAudit.source)emp.push(["Light Detective evidence ("+(s.lightAudit.source==="fictional"?"fictional example":"pupil observation record")+")",auditRows.map(([k,label])=>label+": "+(auditOptions.find(x=>x[0]===s.lightAudit.records[k])?.[1]||"Not recorded")).join("\n")]);
 for(const [k,label] of studioFields(s.mode))emp.push([label,d.fields[k]||"No written description"]);
 ref.push(["Transfer scenario",c.scenario],["Question",c.question],["My final reflection",s.reflection]);
 const criteria=m.criteria||syllabusCriteria[j.id]||["I included accurate science.","I explained my idea or action.",j.type==="VEA Journal"?"I showed the value: "+j.focus:"I shared an application or a scientific question."];
 for(let i=0;i<criteria.length;i++)self.push([criteria[i],s.checks[i]?"Self-checked":"Not checked"]);
 sections.push(["EQUIP",eq],["EXPERIENCE",ex],["EMPOWER",emp],["CONSOLIDATION",ref],["MY SUCCESS CHECKLIST",self]);
 return sections;
}
/* PDF text is selectable for supported Latin characters. For unsupported glyphs,
   render only that line as an image, carrying its original Unicode as ActualText. */
async function makePortfolioPDF(){
 const {PDFDocument,StandardFonts,rgb,PDFHexString,PDFName,PDFOperator,PDFOperatorNames}=PDFLib;
 const j=session.j,sections=portfolioSections(),visual=["draw","comic","poster"].includes(session.studio.mode)?studioCreationCanvas():null;
 const doc=await PDFDocument.create();const regular=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold);
 doc.setTitle(j.title+" - Science Through IDEAs!");doc.setAuthor("Science Through IDEAs!");doc.setSubject("Local journal portfolio");doc.setCreator("Science Through IDEAs! V17");
 const W=595.28,H=841.89,M=43,usable=W-2*M,green=rgb(.09,.27,.22),dark=rgb(.13,.20,.18),muted=rgb(.32,.38,.36);
 let page,y;const newPage=()=>{page=doc.addPage([W,H]);page.drawRectangle({x:0,y:H-17,width:W,height:17,color:green});page.drawText("SCIENCE THROUGH IDEAs!  |  LEARNING PORTFOLIO",{x:M,y:H-39,font:bold,size:10,color:green});y=H-65;};
 const ensure=h=>{if(y-h<55)newPage()};
 const canvas=document.createElement("canvas");const measure=canvas.getContext("2d");
 const normalise=t=>String(t??"").replace(/\r\n?/g,"\n").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,"").replace(/\t/g,"    ");
 const fontWidth=(font,t,size)=>{try{return font.widthOfTextAtSize(t,size)}catch(e){measure.font=(font===bold?"bold ":"")+size+"px sans-serif";return measure.measureText(t).width}};
 const wrap=(text,font,size,width)=>{const all=[];for(const para of normalise(text).split("\n")){let line="";for(const char of Array.from(para)){if(line&&fontWidth(font,line+char,size)>width){let ix=line.lastIndexOf(" ");if(ix>0){all.push(line.slice(0,ix));line=line.slice(ix+1)+char}else{all.push(line);line=char}}else line+=char}all.push(line)}return all;};
 async function line(text,font,size,color){
  const h=size*1.36;ensure(h);if(text){try{page.drawText(text,{x:M,y:y-size,font,size,color});}catch(e){
    const c=document.createElement("canvas");c.width=Math.ceil(usable*2);c.height=Math.ceil(h*2);const g=c.getContext("2d");g.scale(2,2);g.fillStyle="#ffffff";g.fillRect(0,0,usable,h);g.font=(font===bold?"bold ":"")+size+"px sans-serif";g.fillStyle="#21332e";g.textBaseline="alphabetic";g.fillText(text,0,size);
    const image=await doc.embedPng(c.toDataURL("image/png"));
    // ActualText lets compatible PDF readers recover the original Unicode line.
    const prop=doc.context.obj({ActualText:PDFHexString.fromText(text)});
    page.pushOperators(PDFOperator.of(PDFOperatorNames.BeginMarkedContentSequence,[PDFName.of("Span"),prop]));
    page.drawText("x",{x:M,y:y-size,font:regular,size:1,color:rgb(1,1,1)});
    page.pushOperators(PDFOperator.of(PDFOperatorNames.EndMarkedContent,[]));
    page.drawImage(image,{x:M,y:y-h,width:usable,height:h});
  }}y-=h;
 }
 async function text(t,font=regular,size=11,color=dark){for(const l of wrap(t,font,size,usable-2))await line(l,font,size,color)}
 async function heading(t){ensure(46);y-=8;page.drawRectangle({x:M,y:y-25,width:usable,height:25,color:rgb(.89,.95,.90)});page.drawText(t,{x:M+8,y:y-17,font:bold,size:12,color:green});y-=34;}
 newPage();await text(j.title,bold,23,green);await text("Primary "+j.level+" | "+j.topic+" | "+j.type,bold,12);await text((j.type==="VEA Journal"?"VEA: ":"Focus: ")+j.focus,regular,12,muted);y-=8;await text("This portfolio records the last retained answers and selected creation. Practice checks are not grades. No personal identifier is required.",regular,10,muted);
 // Put the shared final reflection first, so teachers can quickly read the common assessment.
 const order=[sections[3],sections[0],sections[1],sections[2],sections[4]];
 for(const [title,items] of order){
  await heading(title);
  for(const [label,value] of items){ensure(44);await text(label,bold,11,green);await text(value);y-=7;}
  if(title==="EMPOWER"&&visual){
   const c=visual;const pic=await doc.embedPng(c.toDataURL("image/png"));const maxHeight=610,w=Math.min(usable,maxHeight*c.width/c.height),h=w*c.height/c.width;
   ensure(h+38);await text("My visual creation",bold,11,green);page.drawImage(pic,{x:M+(usable-w)/2,y:y-h,width:w,height:h});y-=h+12;
  }
 }
 const pages=doc.getPages();pages.forEach((p,i)=>p.drawText("Local portfolio | "+(i+1)+" / "+pages.length,{x:M,y:30,font:regular,size:9,color:muted}));
 return doc.save();
}
async function portfolioDownload(){
 if(!portfolioCreationReady()){portfolioStatus("Complete your creation, required observations and final reflection before downloading.");return;}
 const origin=session;if(origin.portfolioBusy)return;origin.portfolioBusy=true;const button=$("[data-portfolio-pdf]");if(button)button.disabled=true;portfolioStatus("Preparing your PDF on this device…");
 try{
  const bytes=await makePortfolioPDF();if(session!==origin||session.done)return;
  const url=URL.createObjectURL(new Blob([bytes],{type:"application/pdf"}));const a=document.createElement("a");a.href=url;a.download="IDEAs-"+session.j.id+"-Portfolio.pdf";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  portfolioStatus("Download requested. Open the PDF to check it, then upload it in SLS.");
 }catch(e){if(session===origin)portfolioStatus("PDF download could not be created. Keep this page open, copy your reflection and download your creation separately, or ask your teacher for help.");}
 finally{origin.portfolioBusy=false;if(button)button.disabled=false;}
}
