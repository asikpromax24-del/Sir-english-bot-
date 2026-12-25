// Capstone + Portfolio inside the Academy screen.
const capOver=proOverview;let CAP=null,CAPID=null;
proOverview=function(){capOver();$("#proBody").insertAdjacentHTML("beforeend",`<div class="card"><b>🏁 Capstone & Portfolio • ক্যাপস্টোন ও পোর্টফোলিও</b><br><button class="btn sm" id="capOpen">Open • খুলুন</button></div>`);$("#capOpen").onclick=()=>capLoad()};
async function capLoad(view){const el=$("#proBody");try{CAP=await api("/api/capstone")}catch(e){return toast(proErr(e))}
 if(!el.isConnected)return;const p=CAP.projects.find(x=>x.id===CAPID)||CAP.projects[0];CAPID=p&&p.id;view==="folio"?capFolio(el):capWork(el,p)}
const capFb=r=>`<p><b>${r.score}% ${r.passed?"✅ Passed":"🔁 Retry"}</b><br>${esc(r.summary)}<br>${esc(r.bn)}</p>`+r.criteria.map(c=>`<p><b>${esc(c.name)}</b> ${c.score}/4${c.quote?` — “${esc(c.quote)}”`:""}<br>${esc(c.suggestion)}<br><span class="mu">${esc(c.bn)}</span></p>`).join("");
const capDims=p=>Object.entries(p.dimensions).map(([k,v])=>`${k}: ${v===null?"–":v+"%"}`).join(" • ");
function capWork(el,p){
 let h=`<button class="btn ghost sm" id="capBack">← Academy</button> <button class="btn ghost sm" id="capFolio">Portfolio</button><h2>Capstone</h2><p class="mu">AI educational assessment; research facts are not verified. Pass mark ${CAP.pass_mark}%.</p>
 <div class="card"><input id="capCo" placeholder="Company" maxlength="80"><input id="capInd" placeholder="Industry" maxlength="80"><button class="btn sm" id="capNew">New project</button>${CAP.projects.length?`<select id="capSel" style="max-width:100%">`+CAP.projects.map(x=>`<option value="${x.id}" ${p.id===x.id?"selected":""}>${esc(x.company)}</option>`).join("")+`</select>`:""}</div>`;
 if(p)h+=`<p><span id="capDim">${capDims(p)}</span>${p.mastery?"<br>🏆 Capstone mastery":""}</p>`+Object.entries(CAP.steps).map(([k,s])=>{const b=p.best[k],lock=k==="final"&&!p.final_unlocked;
  return `<details class="card" data-k="${k}"><summary>${b&&b.result.passed?"✅ ":""}${esc(s.title)} • ${esc(s.bn)}</summary><p>${esc(s.task)}</p>`+(lock?"<p class='mu'>🔒 Pass the seven steps first.</p>":
  (k==="networking"?`<div class="capChat">${p.chat.map(m=>`<p><b>${m.role==="user"?"You":"Contact"}:</b> ${esc(m.content)}</p>`).join("")}</div><input class="capMsg" maxlength="600" placeholder="Your reply"><button class="btn sm capSend">Send</button> <button class="btn ghost sm capReset">Restart</button><br>`:`<textarea class="capTx" rows="6" style="width:100%" maxlength="6000" placeholder="${s.min_words}+ words">${b?esc(b.text):""}</textarea>`)+`<button class="btn sm capGo">Assess • মূল্যায়ন</button>`)+`<div class="capOut">${b?"<p class='mu'>Best attempt:</p>"+capFb(b.result):""}</div></details>`}).join("");
 el.innerHTML=h;$("#capBack").onclick=()=>proGo("overview",{});$("#capFolio").onclick=()=>capLoad("folio");
 $("#capNew").onclick=async e=>{try{CAPID=(await api("/api/capstone/project",{company:$("#capCo").value,industry:$("#capInd").value})).id;capLoad()}catch(x){toast(proErr(x))}};
 if($("#capSel"))$("#capSel").onchange=e=>{CAPID=+e.target.value;capLoad()};
 el.querySelectorAll("details[data-k]").forEach(d=>{const k=d.dataset.k,q=s=>d.querySelector(s);
  const run=(sel,fn)=>{const b=q(sel);if(b)b.onclick=async()=>{b.disabled=true;try{await fn()}catch(x){toast(proErr(x))}b.disabled=false}};
  const chat=async body=>{const r=await api("/api/capstone/chat",{project:p.id,...body});p.chat=r.chat;q(".capChat").innerHTML=r.chat.map(m=>`<p><b>${m.role==="user"?"You":"Contact"}:</b> ${esc(m.content)}</p>`).join("");q(".capMsg").value=""};
  run(".capSend",()=>chat({message:q(".capMsg").value}));run(".capReset",()=>chat({reset:true}));
  run(".capGo",async()=>{const r=await api("/api/capstone/submit",{project:p.id,step:k,text:q(".capTx")?.value});q(".capOut").innerHTML=capFb(r);
   if(r.passed)d.querySelector("summary").textContent="✅ "+CAP.steps[k].title;const n=await api("/api/capstone"),np=n.projects.find(x=>x.id===p.id);if(np.final_unlocked!==p.final_unlocked||np.mastery!==p.mastery)capLoad();else{p.dimensions=np.dimensions;$("#capDim").textContent=capDims(p)}})})}
function capFolio(el){const P=CAP.profile,obj=o=>Object.entries(o).map(([k,v])=>`${esc(k)}: ${v}`).join(" • ");
 el.innerHTML=`<button class="btn ghost sm" id="capBack">← Capstone</button><h2>Portfolio • পোর্টফোলিও</h2><div class="card"><b>${esc(P.name||"Learner")}</b> ${esc(P.cefr||"")} (estimate)<br>Modules completed — ${obj(CAP.modules_complete)}<br>Voice sessions — ${obj(CAP.voice_sessions)}</div>`+
 (CAP.projects.map(p=>`<div class="card"><b>${esc(p.company)}</b> (${esc(p.industry)}) ${p.mastery?"🏆 Capstone mastery":p.passed_steps.length+"/8 passed"}<br>${capDims(p)}`+
  Object.entries(p.best).map(([k,b])=>`<details><summary>${esc(CAP.steps[k].title)} — ${b.result.score}% (${p.history.filter(h=>h.step===k).length} attempt(s))</summary><p style="white-space:pre-wrap">${esc(b.text)}</p>${capFb(b.result)}</details>`).join("")+
  `<p class="mu">Demonstrated skills: ${esc([...new Set(Object.values(p.best).flatMap(b=>b.result.criteria.filter(c=>c.score>=3).map(c=>c.name)))].join(", ")||"none yet")}</p></div>`).join("")||"<p class='mu'>No Capstone work yet.</p>");
 $("#capBack").onclick=()=>capLoad()}
