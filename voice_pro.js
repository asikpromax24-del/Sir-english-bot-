// Course voice practice on top of the existing Live Call loop.
let VP=null;let vpUrls=[];const vpStt=transcribe,vpTurn=turn,vpClose=callClose,vpAdapt=proLoadAdaptive;
proLoadAdaptive=async function(cid){const at=$("#adaptBox");await vpAdapt(cid);if(!at||!at.isConnected||$("#vpBox"))return;
 try{const v=await api("/api/pro/voice?course="+encodeURIComponent(cid));if($("#vpBox")||!at.isConnected)return;
  const opt=(a,num)=>a.map((x,i)=>`<option value="${num?i:esc(x)}">${esc(x)}</option>`).join("");
  at.insertAdjacentHTML("afterend",`<div class="card" id="vpBox"><b>🎙 Voice practice • কথা বলার অনুশীলন</b><br><select id="vpS" style="max-width:100%">${opt(v.scenarios,1)}</select><br><select id="vpL">${opt(v.levels)}</select><br><button class="btn sm" id="vpGo">Start call • কল শুরু করুন</button><div id="vpOut"></div>${v.history.length?`<p class="mu">History: `+v.history.map(h=>`${esc(h.scenario)} (${esc(h.level)}, ${h.feedback.issues.length} points)`).join("; ")+`</p>`:""}</div>`);
  $("#vpGo").onclick=()=>vpStart(cid,+$("#vpS").value,$("#vpL").value,v.scenarios)
 }catch(e){toast(proErr(e))}};
transcribe=async function(blob){const s=VP,tx=await vpStt(blob);if(!s)return tx;if(VP!==s||!V.call)return "";if(tx&&!junk(tx)&&s.clips.length<30)s.clips.push({blob,tx});return tx};
function vpClips(s){const out=$("#vpOut");if(!out||!s.clips.length)return;const box=document.createElement("div");box.innerHTML="<p><b>🔁 Your recordings</b> (kept on this device only, until the next call)</p>";
 s.clips.forEach(c=>{const u=URL.createObjectURL(c.blob);vpUrls.push(u);const p=document.createElement("p"),a=document.createElement("audio");p.textContent=c.tx;a.controls=true;a.src=u;a.style.maxWidth="100%";p.append(document.createElement("br"),a);box.append(p)});out.after(box);box.id="vpClips"}
async function vpStart(cid,i,level,names){if(V.call)return;
 vpUrls.splice(0).forEach(URL.revokeObjectURL);$("#vpClips")?.remove();if($("#vpOut"))$("#vpOut").textContent="";
 VP={cid,i,level,lines:[],clips:[],old:msgs.splice(0)};MSN="vp";MS_OPEN.vp=`Let's practise: ${names[i]}. Please begin when you are ready.`;
 await startCall();if(!V.call&&VP)vpRestore()}
function vpRestore(){msgs.splice(0,msgs.length,...VP.old);VP=null;MSN=""}
turn=async function(text,hid){if(!VP)return vpTurn(text,hid);const s=VP;
 if(!hid){bubble("user",text);s.lines.push(text);if(CU)CU.turns++}msgs.push({role:"user",content:text});setStatus("thinking");
 try{const r=await api("/api/pro/voice/turn",{course:s.cid,scenario:s.i,level:s.level,messages:msgs});if(VP!==s||!V.call)return;
  msgs.push({role:"assistant",content:r.reply});bubble("assistant",r.reply);await speak(r.reply)}
 catch(e){toast(proErr(e));if(V.call)setTimeout(listenLoop,1500)}};
callClose=async function(){if(!VP)return vpClose();const s=VP;if(CU){CU.open=false;clearInterval(CU.iv);CU=null}$("#callUI").classList.add("hide");vpRestore();vpClips(s);vpAssess(s)};
async function vpAssess(s){const out=$("#vpOut");if(!out)return;out.textContent="Preparing feedback…";
 try{const r=await api("/api/pro/voice/assess",{course:s.cid,scenario:s.i,level:s.level,lines:s.lines});
  if(!r.saved){out.textContent="Too short for feedback: say at least 3 replies (25 words).";return}
  const f=r.feedback;api("/api/pro/adaptive?course="+encodeURIComponent(s.cid)).then(a=>{const el=$("#vpRec");if(el&&out.isConnected)el.textContent=a.voice.recommendation?"🎙 "+a.voice.recommendation:""}).catch(()=>{});
  out.innerHTML=`<p><b>AI feedback</b> (from the transcript, not a measurement)<br>${esc(f.summary)}<br>${esc(f.bn)}</p>`+f.issues.map(x=>`<p><b>${esc(x.category)}</b>: “${esc(x.quote)}” → ${esc(x.better)}<br><span class="mu">${esc(x.bn)}</span></p>`).join("")+`<p>📝 ${esc(f.exercise)}</p><p class="mu">Tap Start call to retry.</p>`
 }catch(e){out.innerHTML=`${esc(proErr(e))} <button class="btn sm" id="vpRe">Retry feedback</button>`;$("#vpRe").onclick=()=>vpAssess(s)}}
