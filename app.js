const API=window.SIR_API_URL||"https://sir-english-ai.onrender.com";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const TG=window.Telegram&&Telegram.WebApp;if(TG){TG.ready();TG.expand()}
const T={tag:["Your Personal AI English Academy","আপনার ব্যক্তিগত AI ইংরেজি একাডেমি"],learn:["Learn English, The Smart Way","আপনার ব্যক্তিগত AI শিক্ষক"],learnbn:["with Coach Maya","কোচ মায়ার সাথে"],
f1:["Personalized Learning • আপনার লেভেল অনুযায়ী","Personalized Learning • আপনার লেভেল অনুযায়ী"],f2:["Speaking Practice • AI এর সাথে কথা বলো","Speaking Practice • AI এর সাথে কথা বলো"],f3:["Track Your Progress • প্রতিদিন উন্নতি দেখো","Track Your Progress • প্রতিদিন উন্নতি দেখো"],
start:["Get Started • শুরু করুন","শুরু করুন • Get Started"],pers:["Let's personalize your learning • আপনার জন্য সেরা প্ল্যান","আপনার জন্য সেরা প্ল্যান • Personalize"],name:["Your name • আপনার নাম","আপনার নাম • Your name"],
goal:["What's your goal? • আপনার লক্ষ্য কী?","আপনার লক্ষ্য কী? • Goal"],daily:["Daily time • প্রতিদিন কত সময়?","প্রতিদিন কত সময়? • Daily time"],ulang:["Preferred language • পছন্দের ভাষা","পছন্দের ভাষা • Language"],cont:["Continue • এগিয়ে যান","এগিয়ে যান • Continue"],
place:["Placement Test • লেভেল টেস্ট","লেভেল টেস্ট • Placement Test"],placeNote:["10 questions. Practice estimate only, not an official score. • এটি অনুমান মাত্র","১০টি প্রশ্ন। এটি অনুমান মাত্র, অফিসিয়াল স্কোর নয়"],skip:["Skip • এড়িয়ে যান","এড়িয়ে যান • Skip"],
cefr:["CEFR Level","CEFR লেভেল"],talk:["Talk to Maya • মায়ার সাথে কথা বলুন","মায়ার সাথে কথা বলুন • Talk to Maya"],plan:["Today's Plan • আজকের প্ল্যান","আজকের প্ল্যান • Today's Plan"],quick:["Quick Actions • দ্রুত অ্যাকশন","দ্রুত অ্যাকশন • Quick Actions"],
turnNote:["Turn-based Voice • Not a live call. You speak, then Maya replies.","টার্ন-ভিত্তিক ভয়েস • সত্যিকারের লাইভ কল নয়। আপনি বলুন, তারপর মায়া উত্তর দেবে।"],
echo:["AI কথা বলার সময় mic বন্ধ থাকবে, যাতে নিজের voice রেকর্ড না হয়","AI কথা বলার সময় mic বন্ধ থাকবে, যাতে নিজের voice রেকর্ড না হয়"],hold:["Hold to Talk • ধরে রেখে বলুন","ধরে রেখে বলুন • Hold to Talk"],
callOn:["📞 Call mode","📞 কল মোড"],callOff:["📞 End call","📞 কল শেষ"],hands:["Hands-free","হ্যান্ডস-ফ্রি"],mute:["Mute","মিউট"],stop:["Stop","থামান"],hint:["Hint","ইঙ্গিত"],clear:["Clear Chat","চ্যাট মুছুন"],report:["Speaking Report","স্পিকিং রিপোর্ট"],
check:["Check grammar • ব্যাকরণ দেখুন","ব্যাকরণ দেখুন • Check grammar"],mastery:["Mastery","মাস্টারি"],listen:["🔊 Listen","🔊 শুনুন"],flip:["Tap to flip","উল্টান"],addWord:["Add personal word • নিজের শব্দ","নিজের শব্দ যোগ করুন"],add:["Add • যোগ করুন","যোগ করুন • Add"],
chooseRole:["Choose Roleplay • রোলপ্লে বাছুন","রোলপ্লে বাছুন • Choose Roleplay"],restart:["Restart","আবার"],pause:["Pause","বিরতি"],tapStart:["🎙 Tap to Start","🎙 শুরু করুন"],tapStop:["⏹ Tap to Stop","⏹ থামান"],finish:["Finish & Get Report","শেষ করে রিপোর্ট নিন"],
soon:["Academy, Exams, Learning Lab and File Help are not built yet.","অ্যাকাডেমি, পরীক্ষা, লার্নিং ল্যাব ও ফাইল হেল্প এখনো তৈরি হয়নি।"],micErr:["Microphone permission denied or unsupported. Use text instead.","মাইক্রোফোনের অনুমতি নেই বা সমর্থিত নয়। টাইপ করুন।"],
listening:["Listening...","শুনছি..."],thinking:["Maya is thinking...","মায়া ভাবছে..."],speaking:["Maya is speaking (mic off)","মায়া বলছে (mic বন্ধ)"],idle:["Ready","প্রস্তুত"],netErr:["Server error. Try again.","সার্ভার সমস্যা। আবার চেষ্টা করুন।"],
home:["Home","হোম"],coach:["Coach","কোচ"],grammar:["Grammar","গ্রামার"],vocab:["Vocab","ভোকাব"],role:["Roleplay","রোলপ্লে"],pitch:["Pitch","পিচ"],academy:["Academy","একাডেমি"],prog:["Progress","প্রগ্রেস"],
saveM:["Save Mistake • সেভ করুন","সেভ করুন • Save Mistake"],saved:["Saved","সেভ হয়েছে"],why:["Why is it wrong?","কেন ভুল?"]};
const S=(()=>{try{return JSON.parse(localStorage.getItem("se")||"null")}catch(e){return null}})()||{lang:"bn",name:"",goal:"",mins:10,ulang:"bn",done:false,cefr:"A1",vocab:[],mistakes:[],hist:[],persona:"friendly"};
const save=()=>{try{localStorage.setItem("se",JSON.stringify(S))}catch(e){}};
const t=k=>{const l=S.lang;if(l==="bn")return(T[k]||[k,k])[1];if(l==="en")return(T[k]||[k,k])[0];const i=UI_KEYS.indexOf(k);if(UI[l]&&i>=0&&UI[l][i])return UI[l][i];return String((T[k]||[k,k])[0]).split(" • ")[0]};
function i18n(){document.documentElement.lang=S.lang;document.documentElement.dir=["ar","ur"].includes(S.lang)?"rtl":"ltr";$$("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));$("#langBtn").textContent=S.lang.toUpperCase();buildNav();renderStatic();
 $("#pSt").textContent=pit.on?"RECORDING":"/ 01:00";$("#callBtn").textContent=t(V.call?"callOff":"callOn");$("#pMic").textContent=t(pit.on?"tapStop":"tapStart")}
function toast(m){const e=$("#toast");e.textContent=m;e.style.display="block";setTimeout(()=>e.style.display="none",3500)}
// ---- API ----
let SESSION=localStorage.getItem("ses")||"";
async function hdr(){const h={"X-NL":S.lang||"bn"};if(TG&&TG.initData)h["X-Init-Data"]=TG.initData;else{if(!SESSION){const r=await fetch(API+"/api/session",{method:"POST"});SESSION=(await r.json()).session;localStorage.setItem("ses",SESSION)}h["X-Session"]=SESSION}return h}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function api(p,body,raw){let last,reauth=false;if(navigator.onLine===false){toast(S.lang==="bn"?"ইন্টারনেট নেই":"You are offline");throw new Error("offline")}
 for(let a=0;a<3;a++){try{const h=await hdr();let o={headers:h};if(body instanceof FormData){o.method="POST";o.body=body}else if(body){o.method="POST";h["Content-Type"]="application/json";o.body=JSON.stringify(body)}
  const r=await fetch(API+p,o);
  if(r.status===401&&!reauth&&SESSION){reauth=true;SESSION="";try{localStorage.removeItem("ses")}catch(_){}a--;continue}
  if(!r.ok){let m="";try{m=(await r.text()).slice(0,120)}catch(_){}
   if([502,503,504].includes(r.status)&&a<2){toast(S.lang==="bn"?"সার্ভার জেগে উঠছে... একটু অপেক্ষা":"Server is waking up... retrying");await sleep(3000*(a+1));continue}
   throw new Error(r.status+" "+m)}
  return raw?r:await r.json()}catch(e){last=e;if(e instanceof TypeError&&a<2){await sleep(1500*(a+1));continue}break}}
 toast(t("netErr")+" ("+p+") "+(last&&last.message||""));throw last}
// ---- router ----
const NAV=[["home","🏠","home"],["coach","🎙️","coach"],["studio","🎛️","studio"],["grammar","✍️","grammar"],["vocab","📚","vocab"],["role","🎭","role"],["pitch","⏱","pitch"],["listen","🎧","listen"],["write","📝","write"],["academy","🎓","academy"],["exam","📋","exam"],["lab","🧪","lab"],["tools","🧰","tools"],["prog","📊","prog"]];
const SCR={home:"s-home",studio:"s-studio",tools:"s-tools",coach:"s-coach",grammar:"s-grammar",vocab:"s-vocab",role:"s-role",pitch:"s-pitch",listen:"s-listen",write:"s-write",academy:"s-academy",exam:"s-exam",lab:"s-lab",prog:"s-prog"};
let cur="home";
function go(n){if(!S.done&&!["onb","pers","place"].includes(n))return;if(V.call&&n!=="coach")endCall();cur=n;$$(".scr").forEach(s=>s.classList.remove("on"));
 const id=SCR[n]||"s-"+n;$("#"+id).classList.add("on");$("#nav").style.display=S.done?"flex":"none";$$("#nav button").forEach(b=>b.classList.toggle("on",b.dataset.n===n));
 if(n==="home")renderHome();if(n==="vocab")showCard();if(n==="role")renderRole();if(n==="prog")renderProg();if(n==="academy")renderAcademy();if(n==="pro")renderPro();if(n==="exam")renderExam();if(n==="lab")renderLab();if(n==="studio")renderStudio();if(n==="tools")renderTools();if(n==="path")renderPath();if(n==="skills")renderSkills();if(n==="mission")renderMission();if(n==="accent")renderAccent();window.scrollTo(0,0)}
function buildNav(){$("#nav").innerHTML=NAV.map(([n,i,k])=>`<button data-n="${n}" class="${n===cur?"on":""}"><span>${i}</span>${t(k)}</button>`).join("");$$("#nav button").forEach(b=>b.onclick=()=>go(b.dataset.n))}
let U={xp:0,minutes:0,streak:0,rank:"-",cefr:S.cefr};
async function sync(){try{const u=await api("/api/user/load");U=u;S.cefr=u.cefr||S.cefr;if(u.data&&u.data.vocab&&!S.vocab.length){Object.assign(S,u.data)}save();await api("/api/user/save",{name:S.name,data:{lang:S.lang,goal:S.goal,mins:S.mins,ulang:S.ulang,vocab:S.vocab,mistakes:S.mistakes,hist:S.hist,done:S.done,persona:S.persona,lessons:S.lessons,exams:S.exams,mem:S.mem,memOn:S.memOn,mode:S.mode,roadmap:S.roadmap,notes:S.notes,path:S.path,calls:S.calls,sp:S.sp,acc:S.acc,ms:S.ms}});renderHome()}catch(e){}}
// ---- onboarding ----
const GOALS=[["Job & Career","চাকরি ও ক্যারিয়ার"],["Speaking Fluently","সাবলীলভাবে কথা বলা"],["Exam Preparation","পরীক্ষার প্রস্তুতি"],["Daily Conversation","দৈনন্দিন কথোপকথন"]];
function chips(el,items,key,fmt){$(el).innerHTML=items.map(i=>`<span class="chip ${S[key]==i[0]?"sel":""}" data-v="${i[0]}">${fmt(i)}</span>`).join("");$$(el+" .chip").forEach(c=>c.onclick=()=>{S[key]=isNaN(c.dataset.v)?c.dataset.v:+c.dataset.v;save();chips(el,items,key,fmt)})}
function renderStatic(){chips("#goals",GOALS,"goal",g=>g[0]+" • "+g[1]);chips("#mins",[5,10,15,30].map(x=>[x]),"mins",x=>x[0]+" min");chips("#langs",LANGS.map(l=>[l[0],l[2]+" "+l[1]]),"ulang",x=>x[1]);
 $$("#chips").forEach(()=>{});$("#chips").innerHTML=SC.map(([k,l])=>`<span class="chip ${k===scen?"sel":""}" data-k="${k}">${l}</span>`).join("")+PERS.map(([k,l])=>`<span class="chip ${k===S.persona?"sel":""}" data-p="${k}">${l}</span>`).join("");
 $$("#chips [data-k]").forEach(c=>c.onclick=()=>{scen=c.dataset.k;renderStatic()});$$("#chips [data-p]").forEach(c=>c.onclick=()=>{S.persona=c.dataset.p;save();renderStatic()})}
const SC=[["daily","Daily Talk"],["school","At School"],["travel","Travel"],["interview","Interview"]],PERS=[["friendly","Friendly"],["strict","Strict"],["partner","Partner"],["interviewer","Interviewer"]];let scen="daily";
$("#startBtn").onclick=()=>go("pers");
$("#contBtn").onclick=()=>{S.name=$("#inName").value.trim()||S.name;if(!S.name)return toast("Name?");if(!S.goal)return toast("Goal?");S.lang=S.ulang;save();i18n();go("place");loadQuiz()};
let QS=[],QA=[];
async function loadQuiz(){try{QS=await api("/api/quiz/questions");QA=[];showQ()}catch(e){}}
function showQ(){const i=QA.length;if(i>=QS.length)return finishQ();$("#qBar").style.width=i*10+"%";const q=QS[i];$("#qBox").innerHTML=`<b>${i+1}/10 ${q.q}</b><br><br>`+q.o.map((o,k)=>`<div class="chip" data-k="${k}" style="display:block">${o}</div>`).join("");$$("#qBox .chip").forEach(c=>c.onclick=()=>{QA.push(+c.dataset.k);showQ()})}
async function finishQ(){try{const r=await api("/api/quiz/score",{answers:QA});S.cefr=r.cefr;toast(`${r.score}/${r.total} → ${r.cefr} (estimate)`)}catch(e){}S.done=true;save();go("home");sync()}
$("#skipPlace").onclick=()=>{S.done=true;save();go("home");sync()};
// ---- home ----
const PLAN=[["Speaking Practice","কথা বলার অনুশীলন","coach",10],["Photo / PDF Analysis","ছবি ও PDF বিশ্লেষণ","studio",5],["Learn New Words","নতুন শব্দ শিখো","vocab",8],["Grammar Fix","গ্রামার","grammar",7],["Listening (Maya reads aloud)","শোনার অনুশীলন","coach",5]];
const QUICK=[["🎙","Speaking","coach"],["📚","Vocabulary","vocab"],["✍️","Grammar","grammar"],["🎧","Listening","listen"],["📝","Writing","write"],["🔊","Pronunciation","pitch"],["📖","Reading","listen"],["🎛️","Studio","studio"],["🗣","Shadowing","tools"],["📒","Notebook","tools"],["🖼","Picture","studio"],["📄","PDF","studio"],["🧪","Test","place"]];
function today(){return new Date().toISOString().slice(0,10)}
function renderHome(){const m=S.hist.filter(h=>h.d===today()).reduce((a,h)=>a+h.m,0),p=Math.min(100,Math.round(m/S.mins*100));
 $("#hCefr").textContent=S.cefr;$("#hRing").style.setProperty("--p",p+"%");$("#hPct").textContent=p+"%";$("#hGoalTx").textContent=(S.lang==="bn"?"আজকের লক্ষ্য ":"Daily Goal ")+m+" / "+S.mins+" min";
 dailyWord();$("#hStreak").textContent=U.streak||0;$("#hXp").textContent=U.xp||0;$("#hMin").textContent=U.minutes||0;$("#hHi").textContent=`Hi ${S.name}! Let's continue. ${S.lang==="bn"?"আজ আমরা নতুন কিছু শিখবো!":""}`;
 $("#plan").innerHTML=PLAN.map((x,i)=>`<div class="card row" data-g="${x[2]}"><div><b>${x[0]}</b><br><span class="mu">${x[1]}</span></div><span>${x[3]} min ›</span></div>`).join("");$$("#plan [data-g]").forEach(c=>c.onclick=()=>go(c.dataset.g));
 $("#quick").innerHTML=QUICK.map(q=>`<span class="chip" data-g="${q[2]}" data-t="${q[1]}"><b>${q[0]}</b>${q[1]}</span>`).join("");$$("#quick [data-g]").forEach(c=>c.onclick=()=>c.dataset.g==="place"?(go("place"),loadQuiz()):(stTab=c.dataset.t==="Picture"?"pic":c.dataset.t==="PDF"?"pdf":stTab,tlTab=c.dataset.t==="Shadowing"?"shadow":c.dataset.t==="Notebook"?"book":tlTab,go(c.dataset.g)))}
$("#talkMaya").onclick=()=>go("coach");
function logMin(m){S.hist.push({d:today(),m});if(S.hist.length>200)S.hist.shift();save()}
// ---- Voice / chat ----
const V={stream:null,rec:null,chunks:[],busy:false,call:false,hands:false,muted:false,barge:false,stopFlag:false,speed:1,audio:null,ctx:null,raf:0,t0:Date.now()};
let msgs=[],lines=[];
const wv=el=>{$(el).innerHTML="<i></i>".repeat(28)};wv("#wave");wv("#pWave");
function setStatus(k){$("#status").textContent="● "+t(k);const o=$("#orb");if(o)o.className="orb "+(k==="idle"?"":k);const cs=$("#cuState");if(cs)cs.textContent="● "+t(k)}
function note(r){[["✏️",r.fix],["💡",r.bn]].forEach(([i,x])=>{if(x){const d=document.createElement("div");d.className="bub ai";d.style.cssText="font-size:13px;opacity:.9;border-style:dashed";d.textContent=i+" "+x;$("#chatbox").appendChild(d)}});if(r.fix){S.mistakes.push({o:r.fix,c:"",bn:r.bn||""});save()}$("#chatbox").scrollTop=1e9}
function bubble(role,text){capt(role,text);const d=document.createElement("div");d.className="bub "+(role==="user"?"me":"ai");d.textContent=text;$("#chatbox").appendChild(d);$("#chatbox").scrollTop=1e9}
function mime(){return["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg"].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m))||""}
async function getMic(){if(V.stream&&V.stream.active)return V.stream;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("no_mic");try{V.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(_){V.stream=await navigator.mediaDevices.getUserMedia({audio:true})}return V.stream}
function stopMicTracks(){if(V.stream){V.stream.getTracks().forEach(x=>x.stop());V.stream=null}cancelAnimationFrame(V.raf)}
function animate(an,el){const d=new Uint8Array(an.frequency_bin||an.frequencyBinCount);const bars=$$(el+" i");(function f(){an.getByteFrequencyData(d);bars.forEach((b,i)=>b.style.height=6+d[i*2]/5+"px");V.raf=requestAnimationFrame(f)})()}
async function record(o){ // o:{auto,wave,onStop}
 if(V.busy||V.muted)return null;let st;try{st=await getMic()}catch(e){toast(t("micErr"));return null}
 const m=mime();let rec;try{rec=new MediaRecorder(st,m?{mimeType:m}:{})}catch(e){toast(t("micErr"));return null}
 V.rec=rec;V.chunks=[];rec.ondataavailable=e=>e.data.size&&V.chunks.push(e.data);
 const ctx=V.ctx||(V.ctx=new(window.AudioContext||window.webkitAudioContext)());if(ctx.state==="suspended")ctx.resume();
 const an=ctx.createAnalyser();an.fftSize=256;const src=ctx.createMediaStreamSource(st);src.connect(an);animate(an,o.wave||"#wave");
 let spoke=false,last=Date.now(),start=Date.now();const buf=new Uint8Array(an.fftSize);
 let noise=0,nN=0,thr=6,speechMs=0;const tick=100;const vad=setInterval(()=>{if(!o.auto)return;an.getByteTimeDomainData(buf);let s=0;for(const v of buf)s+=(v-128)**2;const rms=Math.sqrt(s/buf.length),now=Date.now();
  if(now-start<600){noise+=rms;nN++;thr=Math.max(5,(noise/nN)*2.2+2.5);return}
  if(rms>thr){speechMs+=tick;if(speechMs>=250)spoke=true;last=now}
  const gap=1300+(speechMs<1800?600:0);
  if(spoke&&now-last>gap)rec.state==="recording"&&rec.stop();
  if(!spoke&&now-start>15000)rec.state==="recording"&&rec.stop();
  if(now-start>45000)rec.state==="recording"&&rec.stop()},tick);
 const done=new Promise(res=>{rec.onstop=()=>{clearInterval(vad);src.disconnect();cancelAnimationFrame(V.raf);res({blob:new Blob(V.chunks,{type:rec.mimeType||m||"audio/webm"}),spoke:o.auto?spoke:true})}});
 rec.start();setStatus("listening");return{rec,done}}
async function transcribe(blob){const ext=blob.type.includes("mp4")?"m4a":blob.type.includes("ogg")?"ogg":"webm";const f=new FormData();f.append("file",blob,"a."+ext);return(await api("/api/ai/transcribe",f)).text}
async function turn(text,hid){if(!hid){bubble("user",text);lines.push(text);if(CU)CU.turns++}msgs.push({role:"user",content:text});setStatus("thinking");
 try{const r=await api("/api/ai/chat",{messages:msgs,persona:S.persona,scenario:scen,level:S.cefr,memory:S.memOn?S.mem:[],call:!!V.call,mission:MSN});msgs.push({role:"assistant",content:r.reply});bubble("assistant",r.reply);note(r);logMin(1);await speak(r.reply)}catch(e){setStatus("idle");setTimeout(after,1500)}}
function watchBarge(){let stop=false,iv;getMic().then(st=>{if(stop)return;const ctx=V.ctx||(V.ctx=new(window.AudioContext||window.webkitAudioContext)());const an=ctx.createAnalyser();an.fftSize=256;ctx.createMediaStreamSource(st).connect(an);const b=new Uint8Array(256);let n=0;
 iv=setInterval(()=>{an.getByteTimeDomainData(b);let s=0;for(const v of b)s+=(v-128)**2;n=Math.sqrt(s/256)>22?n+1:0;if(n>=3){V.stopFlag=true;if(V.audio){V.audio.pause();V.audio.dispatchEvent(new Event("ended"))}clearInterval(iv)}},100)}).catch(()=>{});return()=>{stop=true;clearInterval(iv)}}
function speakBrowser(text){return new Promise(res=>{if(!window.speechSynthesis||V.stopFlag)return res();try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);const hasBn=/[\u0980-\u09ff]/.test(text);u.lang=hasBn?"bn-BD":"en-US";u.rate=Math.max(0.75,Math.min(1.25,V.speed||1));u.onend=res;u.onerror=res;speechSynthesis.speak(u)}catch(_){res()}})}
async function speak(text){if(V.muted){setStatus("idle");return after()}V.busy=true;V.stopFlag=false;const bg=V.barge&&V.call?watchBarge():null;if(!bg)stopMicTracks();setStatus("speaking");
 const parts=(text.match(/[^.!?।]+[.!?।]*/g)||[text]).map(s=>s.trim()).filter(Boolean).slice(0,6);
 const urls=parts.map(p=>api("/api/tts",{text:p,rate:1},true).then(r=>r.ok?r.blob():null).then(b=>b?URL.createObjectURL(b):null).catch(()=>null));
 let playedAny=false;
 for(const u of urls){const url=await u;if(!url||V.stopFlag)continue;playedAny=true;const a=V.audio=new Audio(url);a.playbackRate=V.speed;await new Promise(res=>{a.onended=res;a.onerror=res;a.play().catch(res)});URL.revokeObjectURL(url)}
 if(!playedAny&&!V.stopFlag)await speakBrowser(text);
 if(bg)bg();V.busy=false;setStatus("idle");after()}
function after(){if(V.call&&cur==="coach")listenLoop()}
let fails=0;
async function listenLoop(){if(!V.call||V.busy)return;if(CU&&CU.mute){setStatus("idle");setTimeout(listenLoop,400);return}const r=await record({auto:true,wave:"#wave"});if(!r){endCall();return}const x=await r.done;if(!V.call)return;
 if(CU&&CU.help){CU.help=false;await turn("(I am stuck. Please give me a very simple sentence starter or two easy options to answer your last question.)",true);return}
 if(CU&&CU.repeat){CU.repeat=false;await speak(lastAI());return}
 if(!x.spoke||x.blob.size<1500)return listenLoop();
 setStatus("thinking");try{const tx=await transcribe(x.blob);fails=0;if(!tx||junk(tx))return listenLoop();await turn(tx)}catch(e){if(++fails>=3){endCall();return}setTimeout(listenLoop,1500)}}
function endCall(){V.call=false;V.rec&&V.rec.state==="recording"&&V.rec.stop();V.audio&&V.audio.pause();V.busy=false;stopMicTracks();setStatus("idle");$("#callBtn").textContent=t("callOn");callClose()}
$("#callBtn").onclick=async()=>{if(V.call)return endCall();V.call=true;$("#callBtn").textContent=t("callOff");const g=msgs.length?"":"Hello! I'm Maya, your English coach. How was your day today?";
 if(g){msgs.push({role:"assistant",content:g});bubble("assistant",g);await speak(g)}else listenLoop()};
$("#handsBtn").onclick=e=>{V.hands=!V.hands;e.target.style.borderColor=V.hands?"#22D3EE":""};
$("#muteBtn").onclick=e=>{V.muted=!V.muted;e.target.style.borderColor=V.muted?"#f87171":"";if(V.muted&&V.audio)V.audio.pause()};
$("#stopBtn").onclick=()=>{endCall();V.rec&&V.rec.state==="recording"&&V.rec.stop()};
$$("[data-sp]").forEach(b=>b.onclick=()=>{V.speed=+b.dataset.sp;$$("[data-sp]").forEach(x=>x.classList.toggle("sel",x===b));if(V.audio)V.audio.playbackRate=V.speed});
// push-to-talk
let ptt=null;
async function pttStart(e){e.preventDefault();if(V.busy||V.call)return;$("#mic").classList.add("rec");ptt=await record({auto:V.hands,wave:"#wave"})}
async function pttEnd(e){e.preventDefault();$("#mic").classList.remove("rec");if(!ptt)return;const p=ptt;ptt=null;if(p.rec.state==="recording")p.rec.stop();const x=await p.done;
 try{const tx=await transcribe(x.blob);if(!tx)return toast("…");await turn(tx)}catch(er){}}
const mic=$("#mic");["touchstart","mousedown"].forEach(ev=>mic.addEventListener(ev,pttStart));["touchend","mouseup","touchcancel"].forEach(ev=>mic.addEventListener(ev,pttEnd));
const sendTxt=async()=>{const v=$("#msgIn").value.trim();if(!v||V.busy)return;$("#msgIn").value="";await turn(v)};
$("#sendBtn").onclick=sendTxt;$("#msgIn").onkeydown=e=>e.key==="Enter"&&sendTxt();
$("#hintBtn").onclick=()=>{$("#msgIn").value="";toast(S.lang==="bn"?"চেষ্টা করুন: I went to ... and ... because ...":"Try: I went to ... and ... because ...")};
$("#clearBtn").onclick=()=>{msgs=[];lines=[];$("#chatbox").innerHTML="";$("#repBox").classList.add("hide")};
$("#repBtn").onclick=async()=>{if(!lines.length)return toast("…");try{const r=await api("/api/ai/report",{lines,minutes:1});$("#repBox").classList.remove("hide");
 $("#repBox").innerHTML=`<b>Speaking Report</b> <span class="mu">(transcript-based estimate)</span><br>Fluency ${r.fluency} • Grammar ${r.grammar} • Vocabulary ${r.vocabulary} • Pronunciation ${r.pronunciation}<p>${r.bn}</p><p class="mu">Next: ${r.next}</p><button class="btn sm" id="tryAg">Try Again</button>`;$("#tryAg").onclick=()=>$("#clearBtn").click()}catch(e){}};
// ---- grammar ----
let lastG=null;
$("#gBtn").onclick=async()=>{const s=$("#gIn").value.trim();if(!s)return;$("#gSt").textContent="✨ AI is checking your grammar...";$("#gOut").innerHTML="";
 try{const r=await api("/api/ai/grammar",{text:s});lastG={orig:s,...r};$("#gSt").textContent="✓";const row=(c,l,tx)=>`<div class="card ${c}"><b>${l}</b><p>${tx}</p><button class="btn ghost sm" data-say="${tx.replace(/"/g,"&quot;")}">🔊</button> <button class="btn ghost sm" data-cp="${tx.replace(/"/g,"&quot;")}">⧉</button></div>`;
  $("#gOut").innerHTML=row("ok","Correct Version",r.correct)+row("nat","Natural Version",r.natural)+row("pro","Professional Version",r.professional)+`<div class="card"><b>বাংলা ব্যাখ্যা</b> <span class="mu">${t("why")}</span><p>${r.bn}</p></div><button class="btn" id="saveM">${t("saveM")}</button>`;
  $$("#gOut [data-say]").forEach(b=>b.onclick=()=>speakOnly(b.dataset.say));$$("#gOut [data-cp]").forEach(b=>b.onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(b.dataset.cp).then(()=>toast("Copied")));
  $("#saveM").onclick=()=>{S.mistakes.push({o:lastG.orig,c:lastG.correct,bn:lastG.bn});save();toast(t("saved"));sync()}}catch(e){$("#gSt").textContent=""}};
async function speakOnly(x,lg){try{const r=await api("/api/tts",{text:x,rate:V.speed,lang:lg},true);const u=URL.createObjectURL(await r.blob());const a=new Audio(u);a.onended=()=>URL.revokeObjectURL(u);a.play()}catch(e){}}
// ---- vocab (SRS) ----
const SEED=[["Resilient","/rɪˈzɪl.jənt/","সহনশীল • স্থিতিস্থাপক","Resilient people learn from every failure and keep moving forward."],["Improve","/ɪmˈpruːv/","উন্নতি করা","I want to improve my English every day."],["Confident","/ˈkɒn.fɪ.dənt/","আত্মবিশ্বাসী","She feels confident when she speaks."],["Habit","/ˈhæb.ɪt/","অভ্যাস","Reading daily is a good habit."],["Achieve","/əˈtʃiːv/","অর্জন করা","You can achieve your goal with practice."],["Fluent","/ˈfluː.ənt/","সাবলীল","He is fluent in three languages."]];
function deck(){if(!S.vocab.length){S.vocab=SEED.map(s=>({w:s[0],ph:s[1],bn:s[2],ex:s[3],due:0,iv:0}));save()}return S.vocab}
let vi=null,flipped=false;
function showCard(){const d=deck(),now=Date.now(),due=d.filter(c=>c.due<=now);const mast=Math.round(d.filter(c=>c.iv>=1440).length/d.length*100);$("#vMast").textContent=mast+"%";$("#vCount").textContent=`${due.length} due / ${d.length}`;
 vi=due[0]||null;if(!vi){const n=Math.min(...d.map(c=>c.due));$("#flash").innerHTML=`<h2>🎉 Done</h2><p class="mu">Next review: ${new Date(n).toLocaleString()}</p>`;$("#vNext").textContent="";return}flipped=false;drawCard()}
function drawCard(){$("#flash").innerHTML=flipped?`<h2>${vi.w}</h2><h2 style="color:#22D3EE">${vi.bn}</h2><p>${vi.ex}</p>`:`<h1>${vi.w}</h1><p class="mu">${vi.ph}</p>`}
$("#flash").onclick=()=>{if(!vi)return;flipped=!flipped;drawCard()};$("#vFlip").onclick=()=>$("#flash").click();$("#vListen").onclick=()=>vi&&speakOnly(vi.w+". "+vi.ex);
$$("[data-g]").forEach(b=>{if(b.closest("#s-vocab"))b.onclick=()=>{if(!vi)return;const g=+b.dataset.g,M=[1,10,1440,4320][g];vi.iv=g===0?0:Math.max(M,Math.round(vi.iv*(g===1?1.2:g===2?2:3)));if(g===0)vi.iv=0;vi.due=Date.now()+(g===0?60000:vi.iv*60000);save();
 $("#vNext").textContent="Next review: "+new Date(vi.due).toLocaleString();showCard();sync()}});
$("#wAdd").onclick=()=>{const w=$("#wW").value.trim(),b=$("#wB").value.trim();if(!w)return;deck().push({w,ph:"",bn:b,ex:"",due:0,iv:0});save();$("#wW").value=$("#wB").value="";showCard();toast(t("saved"))};
// ---- roleplay ----
const ROLES=[["interview","Job Interview","চাকরির ইন্টারভিউ","A2","Popular"],["restaurant","Restaurant","রেস্টুরেন্ট অর্ডার","A1",""],["ielts","IELTS Speaking","আইইএলটিএস স্পিকিং","B1","NEW"],["business","Business Meeting","বিজনেস মিটিং","B2",""],["pitch","Startup Pitch","স্টার্টআপ পিচ","B2",""]];
const LV=["A1","A2","B1","B2","C1","C2"];
function renderRole(){$("#rHi").textContent=`Hello, ${S.name}! Let's practice`;$("#rXp").textContent=U.xp||0;$("#rLv").textContent=S.cefr;$("#rMin").textContent=(U.minutes||0)+" min";
 $("#roles").innerHTML=ROLES.map(r=>{const lock=LV.indexOf(S.cefr)<LV.indexOf(r[3]);return`<div class="card row" data-r="${r[0]}" style="${lock?"opacity:.6":""}"><div><b>${r[1]}</b> ${r[4]?`<small>${r[4]}</small>`:""}<br><span class="mu">${r[2]} • ${r[3]}</span></div><span>${lock?"🔒":"▶"}</span></div>`}).join("");
 $$("#roles [data-r]").forEach(c=>c.onclick=()=>{const r=ROLES.find(x=>x[0]===c.dataset.r);if(LV.indexOf(S.cefr)<LV.indexOf(r[3]))return toast(`Needs ${r[3]} • ${S.lang==="bn"?"এই লেভেল দরকার":"level required"}`);
  if(r[0]==="pitch")return go("pitch");scen=r[0];S.persona=r[0]==="interview"||r[0]==="ielts"?"interviewer":S.persona;msgs=[];lines=[];$("#chatbox").innerHTML="";go("coach");renderStatic()})}
// ---- pitch ----
const pit={on:false,paused:false,sec:0,iv:0,rec:null,p:null};
function fmt(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
async function pitchStart(){if(pit.on){return pitchStop()}const p=await record({auto:false,wave:"#pWave"});if(!p)return;pit.p=p;pit.on=true;pit.sec=0;pit.paused=false;$("#pOut").innerHTML="";i18n();
 pit.iv=setInterval(()=>{if(pit.paused)return;pit.sec++;$("#pTime").textContent=fmt(pit.sec);if(pit.sec>=60)pitchStop()},1000)}
async function pitchStop(){if(!pit.on)return;pit.on=false;clearInterval(pit.iv);const p=pit.p;if(p.rec.state!=="inactive")p.rec.stop();const x=await p.done;stopMicTracks();i18n();$("#pSt").textContent="…";
 try{const tx=await transcribe(x.blob);const r=await api("/api/ai/pitch",{transcript:tx,seconds:Math.max(1,pit.sec)});logMin(1);
  $("#pOut").innerHTML=`<h2>Live Feedback</h2><div class="grid" style="grid-template-columns:repeat(3,1fr)"><div class="card">Clarity<h2>${r.clarity}/100</h2></div><div class="card">Pace<h2>${r.wpm} wpm</h2><small>${r.pace}</small></div><div class="card">Vocab<h2>${r.vocabulary}/100</h2></div></div><div class="card"><b>Try this instead:</b><p>"${r.better}"</p><p>${r.bn}</p></div><p class="mu">${r.words} words • transcript-based</p>`}catch(e){}$("#pSt").textContent="/ 01:00"}
$("#pMic").onclick=pitchStart;$("#pPause").onclick=()=>{if(!pit.on)return;pit.paused=!pit.paused;if(pit.paused)pit.p.rec.pause();else pit.p.rec.resume()};
$("#pRestart").onclick=async()=>{if(pit.on){clearInterval(pit.iv);pit.on=false;pit.p.rec.onstop=null;pit.p.rec.stop();stopMicTracks()}pit.sec=0;$("#pTime").textContent="00:00";$("#pOut").innerHTML="";i18n()};
$("#pFinish").onclick=()=>pit.on?pitchStop():go("prog");
// ---- progress ----
async function renderProg(){await sync();$("#pName").textContent=S.name;$("#pLvl").textContent="Level "+S.cefr+" • Lv "+(Math.floor((U.xp||0)/100)+1);$("#pXp").textContent=U.xp||0;$("#pMin").textContent=(U.minutes||0)+" min";$("#pCefr").textContent=S.cefr;$("#pRank").textContent="#"+U.rank;
 const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5).toISOString().slice(0,10);return S.hist.filter(h=>h.d===d).reduce((a,h)=>a+h.m,0)}),mx=Math.max(1,...days);$("#wk").innerHTML=days.map(v=>`<i style="height:${Math.max(4,v/mx*100)}%" title="${v}m"></i>`).join("");
 const B=badges();$("#badges").innerHTML=B.map(b=>`<span class="chip" style="opacity:${b[1]?1:.5}">${b[0]}</span>`).join("");
 try{const l=await api("/api/leaderboard");$("#lb").innerHTML=l.length?l.map((x,i)=>`<div class="card row"><b>${i+1}</b><span>${x.name}</span><span>${x.xp} XP</span></div>`).join("")+`<p class="mu">Only real users</p>`:`<p class="mu">No XP recorded yet</p>`}catch(e){}}
Object.assign(T,{listen:["Listen","শোনা"],write:["Write","লেখা"]});
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
async function runQuiz(kind,topic,box,cb){const el=$(box),q=s=>el.querySelector(s);el.innerHTML="<p class='mu'>⏳ AI...</p>";let g;
 try{g=await api("/api/ai/gen",{kind,level:S.cefr,topic})}catch(e){el.innerHTML="";return}
 const qs=g.qs||[],A=[];let head="";
 if(g.passage)head=kind==="reading"?`<div class="card">${esc(g.passage)}</div>`:`<div class="card"><button class="btn sm" id="qPlay">🔊 ${t("listen")}</button> <button class="btn ghost sm" id="qShow">Text</button><p class="hide" id="qTx">${esc(g.passage)}</p></div>`;
 el.innerHTML=head+'<div id="qArea"></div>';if(q("#qPlay")){q("#qPlay").onclick=()=>speakOnly(g.passage);q("#qShow").onclick=()=>q("#qTx").classList.toggle("hide")}
 const draw=async()=>{const i=A.length,a=q("#qArea");
  if(i>=qs.length){try{const r=await api("/api/quiz/score",{qid:g.qid,answers:A});logMin(2);if(cb)cb(r);if(box==="#exBox"){S.exams.push({k:kind,s:r.score+"/"+r.total,d:today()});save();renderExam()}a.innerHTML=`<div class="card"><b>${r.score}/${r.total}</b></div>`+qs.map((x,k)=>{const ok=A[k]===r.review[k].a;return`<div class="card ${ok?"ok":""}"><b>${esc(x.q)}</b><p>${ok?"✓":"✗"} ${esc(x.o[r.review[k].a])}</p><p class="mu">${esc(r.review[k].why)}</p></div>`}).join("")}catch(e){}return}
  const x=qs[i];a.innerHTML=`<div class="card"><b>${i+1}/${qs.length} ${esc(x.q)}</b><br><br>`+x.o.map((o,k)=>`<div class="chip" data-k="${k}" style="display:block">${esc(o)}</div>`).join("")+"</div>";
  [...a.querySelectorAll(".chip")].forEach(c=>c.onclick=()=>{A.push(+c.dataset.k);draw()})};draw()}
$("#vGen").onclick=async()=>{const tp=$("#vTopic").value.trim()||"daily life";try{const r=await api("/api/ai/gen",{kind:"vocab",level:S.cefr,topic:tp});let n=0;(r.words||[]).forEach(w=>{if(w.w&&!deck().some(c=>c.w.toLowerCase()===String(w.w).toLowerCase())){S.vocab.push({w:String(w.w),ph:w.ph||"",bn:w.bn||"",ex:w.ex||"",due:0,iv:0});n++}});save();showCard();toast("+"+n+" words");sync()}catch(e){}};
$("#vQuizBtn").onclick=()=>runQuiz("quiz","vocabulary words: "+deck().slice(-10).map(c=>c.w).join(", "),"#vQuiz");
$("#lGo").onclick=()=>runQuiz("listening",$("#lTopic").value.trim()||"daily life","#lBox");$("#rGo").onclick=()=>runQuiz("reading",$("#lTopic").value.trim()||"daily life","#lBox");
$("#wTask").onclick=async()=>{try{const r=await api("/api/ai/gen",{kind:"task",level:S.cefr,topic:"daily life"});$("#wTaskTx").textContent=r.task;$("#wTaskTx").classList.remove("hide")}catch(e){}};
$("#wCheck").onclick=async()=>{const x=$("#wIn").value.trim();if(!x)return;$("#wOut").innerHTML="<p class='mu'>⏳ AI...</p>";try{const r=await api("/api/ai/gen",{kind:"writing",level:S.cefr,text:x});logMin(2);
 $("#wOut").innerHTML=`<div class="card"><b>Score ${esc(r.score)}/100</b> <span class="mu">(practice estimate)</span></div><div class="card ok"><b>Corrected</b><p>${esc(r.corrected)}</p></div><div class="card pro"><b>Improved</b><p>${esc(r.improved)}</p></div><div class="card"><p>${(r.issues||[]).map(esc).join("<br>")}</p><p>${esc(r.bn)}</p></div>`}catch(e){$("#wOut").innerHTML=""}};
$("#bargeBtn").onclick=e=>{V.barge=!V.barge;e.target.style.borderColor=V.barge?"#22D3EE":"";toast(V.barge?"🎧 Headphones recommended / হেডফোন ব্যবহার করুন":"Interrupt off")};
$("#fileBtn").onclick=()=>$("#fileIn").click();
$("#fileIn").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(f)await sendFile(f)};
function shrink(f){if(!f.type.startsWith("image/"))return Promise.resolve(f);return new Promise(res=>{const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{const s=Math.min(1,1280/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext("2d").drawImage(img,0,0,c.width,c.height);c.toBlob(b=>{URL.revokeObjectURL(u);res(b||f)},"image/jpeg",0.8)};img.onerror=()=>res(f);img.src=u})}
async function sendFile(f){if(V.busy)return;const q=$("#msgIn").value.trim();$("#msgIn").value="";bubble("user","📎 "+f.name+(q?"\n"+q:""));setStatus("thinking");
 try{const isImg=f.type.startsWith("image/"),blob=await shrink(f),fd=new FormData();fd.append("file",blob,isImg?f.name.replace(/\.\w+$/,"")+".jpg":f.name);fd.append("q",q);
  const r=await api("/api/ai/upload",fd);
  if(r.kind==="audio"){if(!r.text){bubble("assistant","…");setStatus("idle");return}await turn(r.text);return}
  msgs.push({role:"user",content:"(Shared file: "+f.name+") "+(q||"Explain it.")});msgs.push({role:"assistant",content:String(r.reply).slice(0,600)});bubble("assistant",r.reply);logMin(1);setStatus("idle")}catch(e){setStatus("idle")}}
S.lessons=S.lessons||{};S.exams=S.exams||[];S.mem=S.mem||[];S.memOn=!!S.memOn;S.mode=S.mode||"balanced";S.roadmap=S.roadmap||null;
Object.assign(T,{tools:["Tools","টুলস"],studio:["Studio","স্টুডিও"],exam:["Exams","পরীক্ষা"],lab:["Lab","ল্যাব"]});
function writeHTML(r){return`<div class="card"><b>Score ${esc(r.score)}/100</b> <span class="mu">(practice estimate)</span></div><div class="card ok"><b>Corrected</b><p>${esc(r.corrected)}</p></div><div class="card pro"><b>Improved</b><p>${esc(r.improved)}</p></div><div class="card"><p>${(r.issues||[]).map(esc).join("<br>")}</p><p>${esc(r.bn)}</p></div>`}
// ---- Academy ----
const COURSES={A1:["Greetings & Introductions","Present Simple","Numbers & Time","Family & Friends","Food & Drink","Daily Routine"],A2:["Past Simple","Future Plans","Comparatives","Shopping","Asking Directions","Health & Body"],B1:["Present Perfect","First & Second Conditionals","Passive Voice","Giving Opinions","Travel Problems","Work & Study"],B2:["Reported Speech","Mixed Conditionals","Debating & Agreeing","Phrasal Verbs","Formal Emails","Collocations"],C1:["Inversion","Hedging & Nuance","Academic Style","Idioms","Cohesion & Linking","Presentations"],C2:["Register Shifts","Rhetorical Devices","Subtle Word Differences","Literary Language","Précis & Summary","Negotiation Language"]};
let acLv=null;
// ---- Professional Skills Academy (server-validated; nothing is marked done locally) ----
const PRO={view:"overview",course:null,module:null,week:null,lesson:null,ov:null,data:null,result:null};
const PRO_LVL=["Beginner • শুরু","Intermediate • মধ্যম","Advanced • উন্নত","Mastery • দক্ষতা"];
const PRO_STAGE_BN={"UNDERSTAND":"বুঝুন","DEVELOP":"দক্ষতা গড়ুন","PRACTICE":"অনুশীলন","APPLY & ASSESS":"প্রয়োগ ও যাচাই"};
function proErr(e){const m=String(e&&e.message||e||"");
 if(/^403/.test(m))return "🔒 This step is locked. Finish the previous step first. • এই ধাপটি এখনও খোলা নেই।";
 if(/^409/.test(m))return "Finish all lessons in this week first. • এই সপ্তাহের সব পাঠ আগে শেষ করুন।";
 if(/^404/.test(m))return "This module is not published yet. • এই মডিউলটি এখনও প্রকাশিত হয়নি।";
 if(/^400/.test(m))return "The server rejected this request. Nothing was saved. • সার্ভার অনুরোধটি গ্রহণ করেনি। কিছু সংরক্ষণ হয়নি।";
 return "Could not reach the server. Nothing was saved, please try again. • সার্ভার পাওয়া যায়নি। কিছু সংরক্ষণ হয়নি, আবার চেষ্টা করুন।";}
function proBind(){
 $$("#proBody [data-go]").forEach(el=>{const act=()=>proGo(el.dataset.go,{course:el.dataset.c,module:el.dataset.m?+el.dataset.m:undefined,week:el.dataset.w?+el.dataset.w:undefined,lesson:el.dataset.l?+el.dataset.l:undefined});
  el.onclick=act;el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();act()}}});
}
function proUp(){if(PRO.view==="overview"){go("academy");return}
 const up={course:"overview",module:"course",week:"module",lesson:"week",quiz:"week",result:"week"};
 proGo(up[PRO.view]||"overview",{})}
function proGo(view,p){PRO.view=view;
 if(p.course)PRO.course=p.course; if(p.module)PRO.module=p.module; if(p.week)PRO.week=p.week; if(p.lesson)PRO.lesson=p.lesson;
 if(view==="overview"){PRO.course=null}
 proRender(false)}
async function proLoadModule(){PRO.data=await api("/api/pro/module?course="+encodeURIComponent(PRO.course)+"&module="+PRO.module)}
async function proRender(refresh){const body=$("#proBody");if(!body)return;body.innerHTML="<p class='mu'>⏳ Loading… • লোড হচ্ছে…</p>";
 try{
  if(refresh||!PRO.ov)PRO.ov=await api("/api/pro/overview");
  const inModule=["module","week","lesson","quiz","result"].includes(PRO.view);
  if(inModule&&(refresh||!PRO.data||PRO.data.course!==PRO.course||PRO.data.module!==PRO.module))await proLoadModule();
  if(PRO.view==="overview")proOverview();
  else if(PRO.view==="course")proCourse();
  else if(PRO.view==="module")proModule();
  else if(PRO.view==="week")proWeek();
  else if(PRO.view==="lesson")proLesson();
  else if(PRO.view==="quiz")proQuiz();
  else if(PRO.view==="result")proResult();
  else proOverview();
  proBind();
 }catch(e){body.innerHTML="<p class='mu'>"+esc(proErr(e))+"</p><button class='btn ghost sm' id='proRetry'>Retry • আবার চেষ্টা</button>";$("#proRetry").onclick=()=>proRender(true)}
}
function proOverview(){const ov=PRO.ov;
 $("#proBody").innerHTML="<p class='mu'>Three courses, four levels, twelve modules each. Each module has four weeks and unlocks only after the previous module is complete. • তিনটি কোর্স, প্রতিটিতে চার স্তর ও বারোটি মডিউল। আগের মডিউল শেষ হলে পরেরটি খুলবে।</p>"+
 ov.courses.map(c=>`<div class="card row" data-go="course" data-c="${esc(c.id)}" role="button" tabindex="0"><div><b>${esc(c.title)}</b><br><span class="mu">${c.modules_complete}/${c.modules_total} modules complete • ${c.modules_complete}/${c.modules_total} মডিউল সম্পন্ন</span></div><span>▶</span></div>`).join("");}
function proCourse(){const c=PRO.ov.courses.find(x=>x.id===PRO.course);if(!c){proGo("overview",{});return}
 let h=`<h2>${esc(c.title)}</h2><p class="mu">${c.modules_complete}/12 modules complete</p>`;
 h+=`<div class="card" id="adaptBox"><b>🎯 Your learning insights • আপনার শেখার অন্তর্দৃষ্টি</b><p class="mu" id="adaptMu">⏳ Analyzing your real progress and quiz history in this course…</p></div>`;
 [1,2,3,4].forEach(l=>{h+=`<h3>Level ${l} — ${PRO_LVL[l-1]}</h3>`;
  c.modules.filter(m=>m.level===l).forEach(m=>{let st,open;
   if(m.complete){st="✅ Complete • সম্পন্ন";open=true}
   else if(!m.available){st="🕒 Coming soon — lessons not published yet • শীঘ্রই আসছে";open=false}
   else if(!m.unlocked){st="🔒 Locked — finish the earlier modules first • আগের মডিউল শেষ করুন";open=false}
   else{st="▶ Open • শুরু করুন";open=true}
   const attr=open?`data-go="module" data-c="${esc(c.id)}" data-m="${m.no}" role="button" tabindex="0"`:`aria-disabled="true"`;
   h+=`<div class="card row" ${attr}><div><b>${m.no}. ${esc(m.title)}</b><br><span class="mu">${esc(m.objective)}</span><br><small>${st}</small></div></div>`})});
 $("#proBody").innerHTML=h;
 proLoadAdaptive(c.id)}
async function proLoadAdaptive(cid){
 const own=$("#adaptMu");
  try{const a=await api("/api/pro/adaptive?course="+encodeURIComponent(cid));
  const box=$("#adaptMu");if(!box||box!==own)return; // view may have changed while this was loading
  let h=`<b>${esc(a.recommendation.text)}</b>`;
  if(a.weak_skills&&a.weak_skills.length){h+=`<br><br><b>Needs revision • পুনরালোচনা দরকার:</b><ul>`+a.weak_skills.map(w=>`<li>Module ${w.module} (${esc(w.title)}) — ${w.mistake_count} recorded mistake(s)</li>`).join("")+`</ul>`}
     if(a.capstone&&a.capstone.length)h+=`<br>🏁 Capstone, to improve: ${esc(a.capstone.join(", "))}`;
   h+=`<div id="vpRec">${a.voice&&a.voice.recommendation?"🎙 "+esc(a.voice.recommendation):""}${a.voice&&a.voice.improved.length?"<br>✅ Improved in voice practice: "+esc(a.voice.improved.join(", ")):""}</div>`;if(a.insights&&a.insights.length){h+=`<br><small>`+a.insights.map(esc).join("<br>")+`</small>`}
  if(a.ready_for_next_module){h+=`<br><br>✅ Evidence shows you're ready for the next module.`}
  box.innerHTML=h;
  const rec=a.recommendation;
  if(rec&&rec.module){const btn=document.createElement("button");btn.className="btn sm";btn.style.marginTop="8px";
   btn.textContent=(rec.type==="revise"?"Revise this module • পুনরালোচনা করুন":"Go to current module • বর্তমান মডিউলে যান");
   btn.onclick=()=>proGo("module",{course:cid,module:rec.module});
   $("#adaptBox").appendChild(document.createElement("br"));$("#adaptBox").appendChild(btn)}
 }catch(e){const box=$("#adaptMu");if(box)box.textContent=proErr(e)}}
function proModule(){const d=PRO.data;
 let h=`<h2>Module ${d.module}: ${esc(d.title)}</h2><p>${esc(d.objective)}</p><p class="mu">Four weeks: Understand → Develop → Practice → Apply & Assess. Each week needs all lessons done and a quiz score of ${PRO.ov.pass_percent}% or more. • প্রতি সপ্তাহে সব পাঠ শেষ ও ${PRO.ov.pass_percent}% বা বেশি নম্বর দরকার।</p>`;
 d.weeks.forEach(w=>{const s=w.state;const st=s.complete?"✅ Complete • সম্পন্ন":(w.unlocked?"▶ Open • খোলা":"🔒 Locked — finish the previous week • আগের সপ্তাহ শেষ করুন");
  const attr=w.unlocked?`data-go="week" data-c="${esc(d.course)}" data-m="${d.module}" data-w="${w.week}" role="button" tabindex="0"`:`aria-disabled="true"`;
  h+=`<div class="card row" ${attr}><div><b>Week ${w.week} • ${esc(w.stage)} • ${PRO_STAGE_BN[w.stage]||""}</b><br><span class="mu">Lessons ${s.lessons_done}/${s.lessons_total} • Quiz ${s.quiz_best==null?"not taken":s.quiz_best+"%"}</span><br><small>${st}</small></div></div>`});
 h+=`<div class="card" id="mayaBox"><b>🧑‍🏫 Ask Coach Maya about this course • কোচ মায়াকে জিজ্ঞাসা করুন</b><p class="mu">Maya knows your real progress and recent quiz mistakes in this course only.</p><div class="row"><input id="mayaQ" placeholder="Ask about a lesson, mistake, or what to do next…" style="flex:1"><button class="btn sm" id="mayaAsk">Ask</button></div><div id="mayaA" class="mu" style="margin-top:8px"></div></div>`;
 $("#proBody").innerHTML=h;
 $("#mayaAsk").onclick=async()=>{const q=$("#mayaQ").value.trim();if(!q)return;const btn=$("#mayaAsk");btn.disabled=true;btn.textContent="…";$("#mayaA").textContent="";
  try{const r=await api("/api/ai/chat",{messages:[{role:"user",content:q}],academy_course:d.course});
   let out=esc(r.reply);if(r.bn)out+=`<br><span class="mu">${esc(r.bn)}</span>`;if(r.suggestion)out+=`<br><b>Next step • পরবর্তী ধাপ:</b> ${esc(r.suggestion)}`;
   $("#mayaA").innerHTML=out;$("#mayaQ").value=""}
  catch(e){$("#mayaA").textContent=proErr(e)}
  finally{btn.disabled=false;btn.textContent="Ask"}}}
function proWeek(){const d=PRO.data;const w=d.weeks.find(x=>x.week===PRO.week);if(!w){proGo("module",{});return}
 const s=w.state;const nextW=d.weeks.find(x=>x.week===w.week+1);
 let h=`<p class="mu">Week ${w.week} • ${esc(w.stage)} • ${PRO_STAGE_BN[w.stage]||""}</p><h2>Module ${d.module}: ${esc(d.title)}</h2><h3>Lessons</h3>`;
 h+=w.lessons.map(l=>`<div class="card row" data-go="lesson" data-c="${esc(d.course)}" data-m="${d.module}" data-w="${w.week}" data-l="${l.lesson}" role="button" tabindex="0"><div><b>${l.lesson}. ${esc(l.title)}</b><br><span class="mu">${esc(l.objective)}</span></div><span>${l.done?"✅":"▶"}</span></div>`).join("");
 if(s.lessons_done===s.lessons_total){
  h+=`<h3>Week quiz • সাপ্তাহিক কুইজ</h3><div class="card row" data-go="quiz" data-c="${esc(d.course)}" data-m="${d.module}" data-w="${w.week}" role="button" tabindex="0"><div><b>🧠 ${w.quiz.length} questions • pass ${PRO.ov.pass_percent}%</b><br><span class="mu">Attempts: ${s.quiz_attempts} • Best: ${s.quiz_best==null?"—":s.quiz_best+"%"}</span><br><small>${s.passed?"✅ Passed • উত্তীর্ণ (retake allowed)":"Not yet passed • এখনও উত্তীর্ণ নন"}</small></div></div>`;
 }else{h+=`<p class="mu">Finish all lessons to unlock the week quiz. • সব পাঠ শেষ করলে কুইজ খুলবে।</p>`}
 if(s.complete){
  h+=nextW?`<button class="btn" data-go="week" data-c="${esc(d.course)}" data-m="${d.module}" data-w="${nextW.week}">Next: Week ${nextW.week} • পরের সপ্তাহ ▶</button>`
   :`<div class="card"><b>🎉 Module ${d.module} complete • মডিউল সম্পন্ন</b><p class="mu">You passed all four weeks of this module. • আপনি এই মডিউলের চারটি সপ্তাহই উত্তীর্ণ হয়েছেন।</p></div>`;
 }
 $("#proBody").innerHTML=h}
function proLesson(){const d=PRO.data;const w=d.weeks.find(x=>x.week===PRO.week);const l=w&&w.lessons[PRO.lesson-1];if(!l){proGo("week",{});return}
 const n=w.lessons.length;
 let h=`<p class="mu">Week ${w.week} • ${esc(w.stage)} • Lesson ${l.lesson}/${n}</p><h2>${esc(l.title)}</h2>`;
 h+=`<div class="card"><b>🎯 Learning objective • শেখার লক্ষ্য</b><p>${esc(l.objective)}</p></div>`;
 h+=`<div class="card"><p>${esc(l.learn_en)}</p><p class="mu">${esc(l.learn_bn)}</p><button class="btn ghost sm" id="proListen">🔊 ${t("listen")}</button></div>`;
 if(l.examples&&l.examples.length)h+=l.examples.map(x=>`<div class="card"><b>${esc(x.en)}</b><br><span class="mu">${esc(x.bn)}</span></div>`).join("");
 if(l.vocab&&l.vocab.length)h+=`<div class="card"><b>📚 Professional vocabulary • শব্দভাণ্ডার</b>`+l.vocab.map(v=>`<p><b>${esc(v.word)}</b> — ${esc(v.bn)}<br><span class="mu">${esc(v.example)}</span></p>`).join("")+`</div>`;
 h+=`<div class="card"><b>✏️ Practice • অনুশীলন</b><p>${esc(l.practice)}</p><p class="mu">Practise this in your own words. It is not graded here. • নিজের মতো করে অনুশীলন করুন; এখানে নম্বর দেওয়া হয় না।</p></div>`;
 h+=`<div class="row"><button class="btn" id="proMark" ${l.done?"disabled":""}>${l.done?"✅ Completed • সম্পন্ন":"Mark lesson complete • সম্পন্ন করুন"}</button></div><p id="proMsg" class="mu"></p>`;
 h+=`<div class="row" style="margin-top:8px">${l.lesson>1?`<button class="btn ghost sm" data-go="lesson" data-c="${esc(d.course)}" data-m="${d.module}" data-w="${w.week}" data-l="${l.lesson-1}">◀ Previous</button>`:""}${l.lesson<n?`<button class="btn ghost sm" data-go="lesson" data-c="${esc(d.course)}" data-m="${d.module}" data-w="${w.week}" data-l="${l.lesson+1}">Next ▶</button>`:""}</div>`;
 $("#proBody").innerHTML=h;
 $("#proListen").onclick=()=>speakOnly(String(l.learn_en||""));
 if(!l.done)$("#proMark").onclick=async()=>{const b=$("#proMark");b.disabled=true;b.textContent="Saving… • সংরক্ষণ হচ্ছে";
  try{const r=await api("/api/pro/lesson",{course:d.course,module:d.module,week:w.week,lesson:l.lesson});
   toast(r.xp_awarded?"+"+r.xp_awarded+" XP":"Already completed • আগে থেকেই সম্পন্ন");
   await proRender(true)}
  catch(e){b.disabled=false;b.textContent="Mark lesson complete • সম্পন্ন করুন";$("#proMsg").textContent=proErr(e)}};
}
function proQuiz(){const d=PRO.data;const w=d.weeks.find(x=>x.week===PRO.week);if(!w){proGo("week",{});return}
 let h=`<p class="mu">Week ${w.week} • ${esc(w.stage)}</p><h2>Week ${w.week} quiz</h2><p class="mu">Answer every question, then submit. The pass mark is ${PRO.ov.pass_percent}%. Your best score is kept. • সব প্রশ্নের উত্তর দিন। পাস নম্বর ${PRO.ov.pass_percent}%।</p>`;
 h+=w.quiz.map((q,i)=>`<fieldset class="card"><legend><b>${i+1}. ${esc(q.q)}</b></legend>${q.options.map((o,j)=>`<label class="pro-opt"><input type="radio" name="pq${i}" value="${j}"> ${esc(o)}</label>`).join("")}</fieldset>`).join("");
 h+=`<p id="proMsg" class="mu"></p><div class="row"><button class="btn" id="proSubmit">Submit answers • উত্তর জমা দিন</button></div>`;
 $("#proBody").innerHTML=h;
 $("#proSubmit").onclick=async()=>{const answers=[];
  for(let i=0;i<w.quiz.length;i++){const c=document.querySelector(`input[name="pq${i}"]:checked`);if(!c){$("#proMsg").textContent="Please answer question "+(i+1)+" • প্রশ্ন "+(i+1)+" এর উত্তর দিন";return}answers.push(+c.value)}
  const b=$("#proSubmit");b.disabled=true;b.textContent="Checking… • যাচাই হচ্ছে";
  try{const r=await api("/api/pro/quiz",{course:d.course,module:d.module,week:w.week,answers});
   PRO.result={r:r,week:w.week,quiz:w.quiz};PRO.view="result";
   if(r.xp_awarded)toast("+"+r.xp_awarded+" XP");
   PRO.data=await api("/api/pro/module?course="+encodeURIComponent(d.course)+"&module="+d.module);
   PRO.ov=await api("/api/pro/overview");
   proResult()}
  catch(e){b.disabled=false;b.textContent="Submit answers • উত্তর জমা দিন";$("#proMsg").textContent=proErr(e)}};
}
function proResult(){const R=PRO.result;if(!R){proGo("week",{});return}
 const res=R.r.result;const st=R.r.state;
 let h=`<h2>Week ${R.week} quiz result</h2><div class="card"><b>${res.percent}% — ${res.passed?"✅ Passed • উত্তীর্ণ":"❌ Not yet • এখনও নয়"}</b><p class="mu">${res.correct}/${res.total} correct. Pass mark ${PRO.ov.pass_percent}%. ${R.r.xp_awarded?"+"+R.r.xp_awarded+" XP":""}</p></div>`;
 h+=res.details.map((d,i)=>`<div class="card"><b>${i+1}. ${d.correct?"✅ Correct":"❌ Not correct"}</b><p>${esc(R.quiz[i].q)}</p>${d.correct?"":`<p class="mu">Correct answer: ${esc(R.quiz[i].options[d.answer])}</p>`}<p class="mu">${esc(d.explain)}</p></div>`).join("");
 if(res.passed){h+=`<button class="btn" data-go="week" data-c="${esc(PRO.course)}" data-m="${PRO.module}" data-w="${R.week}">Continue • এগিয়ে যান ▶</button>`}
 else{h+=`<p class="mu">Review the lessons above, then try again. • পাঠগুলো আবার দেখে নতুন করে চেষ্টা করুন।</p><button class="btn" id="proRetryQ">Retry quiz • আবার দিন</button>`}
 $("#proBody").innerHTML=h;
 proBind();
 const rq=$("#proRetryQ");if(rq)rq.onclick=()=>{PRO.result=null;proGo("quiz",{week:R.week})};
}
async function renderPro(){$("#proBack").onclick=proUp;if(!PRO.view)PRO.view="overview";await proRender(false)}

function renderAcademy(){const pe=$("#proEntry");if(pe)pe.onclick=()=>{PRO.view="overview";go("pro")};acLv=acLv||(COURSES[S.cefr]?S.cefr:"A1");
 $("#acLevels").innerHTML=Object.keys(COURSES).map(l=>{const n=COURSES[l].filter((_,i)=>S.lessons[l+i]).length;return`<span class="chip ${l===acLv?"sel":""}" data-l="${l}">${l} <small>${n}/6</small></span>`}).join("");
 $$("#acLevels .chip").forEach(c=>c.onclick=()=>{acLv=c.dataset.l;$("#acLesson").innerHTML="";renderAcademy()});
 $("#acList").innerHTML=COURSES[acLv].map((tp,i)=>`<div class="card row" data-n="${i}"><div><b>${i+1}. ${esc(tp)}</b></div><span>${S.lessons[acLv+i]?"✅":"▶"}</span></div>`).join("");
 $$("#acList [data-n]").forEach(c=>c.onclick=()=>openLesson(acLv,+c.dataset.n))}
async function openLesson(l,i){const el=$("#acLesson"),k=l+i,tp=COURSES[l][i];el.innerHTML="<p class='mu'>⏳ AI...</p>";el.scrollIntoView();
 try{const r=await api("/api/ai/gen",{kind:"lesson",level:l,topic:tp});const ex=r.examples||[];
  el.innerHTML=`<div class="card"><h2>${esc(r.title||tp)}</h2><p>${esc(r.en)}</p><p class="mu">${esc(r.bn)}</p><button class="btn ghost sm" id="lsPlay">🔊 ${t("listen")}</button></div>`+ex.map(x=>`<div class="card"><b>${esc(x.en)}</b><br><span class="mu">${esc(x.bn)}</span></div>`).join("")+`<p class="mu">${esc(r.tip)}</p><div class="row"><button class="btn sm" id="lsQ">🧠 Quiz</button><button class="btn ghost sm" id="lsR">📖 Reading</button><button class="btn ghost sm" id="lsL">🎧 Listening</button></div><br><button class="btn" id="lsDone">${S.lessons[k]?"✅ Done":"Mark done • সম্পন্ন"}</button><div id="lsBox"></div>`;
  $("#lsPlay").onclick=()=>speakOnly(String(r.en||"")+" "+ex.map(x=>x.en).join(". "));
  $("#lsQ").onclick=()=>runQuiz("quiz",tp,"#lsBox");$("#lsR").onclick=()=>runQuiz("reading",tp,"#lsBox");$("#lsL").onclick=()=>runQuiz("listening",tp,"#lsBox");
  $("#lsDone").onclick=()=>{S.lessons[k]=true;save();logMin(3);toast(t("saved"));$("#lsDone").textContent="✅ Done";renderAcademy();sync()}}catch(e){el.innerHTML=""}}
// ---- Exams ----
const SPQ=["Tell me about yourself and your studies or work.","Describe a place you like to visit and why.","Talk about a person who has influenced you.","Describe a problem in your city and how to solve it.","Do you prefer studying alone or with others? Explain.","Describe a memorable day in your life."];
function renderExam(){$("#exHist").innerHTML=S.exams.slice(-6).reverse().map(x=>`<div class="card row"><span>${esc(x.k)}</span><b>${esc(x.s)}</b><span class="mu">${esc(x.d)}</span></div>`).join("")||"<p class='mu'>—</p>"}
const exT=()=>$("#exTopic").value.trim()||"daily life";
$("#exQuiz").onclick=()=>runQuiz("quiz",exT(),"#exBox");$("#exRead").onclick=()=>runQuiz("reading",exT(),"#exBox");$("#exListen").onclick=()=>runQuiz("listening",exT(),"#exBox");
$("#exWrite").onclick=async()=>{const el=$("#exBox");el.innerHTML="<p class='mu'>⏳ AI...</p>";
 try{const r=await api("/api/ai/gen",{kind:"task",level:S.cefr,topic:exT()});el.innerHTML=`<div class="card">${esc(r.task)}</div><textarea id="exWIn" rows="6"></textarea><br><br><button class="btn" id="exWGo">Submit • জমা দিন</button><div id="exWOut"></div>`;
  $("#exWGo").onclick=async()=>{const x=$("#exWIn").value.trim();if(!x)return;$("#exWOut").innerHTML="<p class='mu'>⏳ AI...</p>";try{const q=await api("/api/ai/gen",{kind:"writing",level:S.cefr,text:x});S.exams.push({k:"writing",s:q.score+"/100",d:today()});save();renderExam();logMin(2);$("#exWOut").innerHTML=writeHTML(q)}catch(e){$("#exWOut").innerHTML=""}}}catch(e){el.innerHTML=""}};
$("#exSpeak").onclick=()=>{const q=SPQ[Math.floor(Math.random()*SPQ.length)];$("#exBox").innerHTML=`<div class="card"><b>${esc(q)}</b></div><div class="wave" id="exWave"></div><button class="btn" id="exRec">🎙 ${t("tapStart")}</button><div id="exSOut"></div>`;wv("#exWave");let p=null,t0=0;
 $("#exRec").onclick=async()=>{if(!p){p=await record({auto:false,wave:"#exWave"});if(!p)return;t0=Date.now();$("#exRec").textContent="⏹ "+t("tapStop");return}
  const pp=p;p=null;if(pp.rec.state==="recording")pp.rec.stop();const x=await pp.done;stopMicTracks();$("#exRec").textContent="🎙 "+t("tapStart");$("#exSOut").innerHTML="<p class='mu'>⏳ AI...</p>";
  try{const tx=await transcribe(x.blob);if(!tx){$("#exSOut").innerHTML="…";return}const r=await api("/api/ai/gen",{kind:"speaking",level:S.cefr,transcript:tx,seconds:Math.max(1,(Date.now()-t0)/1000)});S.exams.push({k:"speaking",s:r.band||"-",d:today()});save();renderExam();logMin(2);
   $("#exSOut").innerHTML=`<div class="card"><b>${esc(r.band)}</b> <span class="mu">(estimate, transcript-based)</span><p>Fluency ${esc(r.fluency)} • Grammar ${esc(r.grammar)} • Vocabulary ${esc(r.vocabulary)} • Coherence ${esc(r.coherence)}</p><p>${esc(r.wpm)} wpm • ${esc(r.words)} words</p></div><div class="card"><p>${esc(r.feedback)}</p><p class="mu">${esc(r.bn)}</p></div>`}catch(e){$("#exSOut").innerHTML=""}}};
// ---- Learning Lab ----
const MODES=[["balanced","Balanced • সুষম"],["speaking","Speaking • স্পিকিং"],["grammar","Grammar • গ্রামার"],["vocab","Vocabulary • শব্দ"],["exam","Exam • পরীক্ষা"]];
const SPLIT={balanced:[["Speaking","coach",.3],["Vocabulary","vocab",.2],["Grammar","grammar",.2],["Listening","listen",.15],["Writing","write",.15]],speaking:[["Speaking","coach",.5],["Vocabulary","vocab",.15],["Listening","listen",.15],["Grammar","grammar",.1],["Writing","write",.1]],grammar:[["Grammar","grammar",.4],["Writing","write",.2],["Speaking","coach",.2],["Vocabulary","vocab",.1],["Listening","listen",.1]],vocab:[["Vocabulary","vocab",.4],["Reading","listen",.2],["Speaking","coach",.2],["Listening","listen",.1],["Writing","write",.1]],exam:[["Exam practice","exam",.4],["Writing","write",.2],["Listening","listen",.15],["Speaking","coach",.15],["Vocabulary","vocab",.1]]};
function renderLab(){
 $("#labModes").innerHTML=MODES.map(m=>`<span class="chip ${S.mode===m[0]?"sel":""}" data-m="${m[0]}">${m[1]}</span>`).join("");$$("#labModes .chip").forEach(c=>c.onclick=()=>{S.mode=c.dataset.m;save();renderLab()});
 $("#labPlan").innerHTML=SPLIT[S.mode].map(x=>`<div class="card row" data-go="${x[1]}"><b>${x[0]}</b><span>${Math.max(1,Math.round(S.mins*x[2]))} min ›</span></div>`).join("");$$("#labPlan [data-go]").forEach(c=>c.onclick=()=>go(c.dataset.go));
 const rm=S.roadmap;$("#rmBox").innerHTML=rm&&rm.weeks?rm.weeks.map((w,i)=>`<div class="card" data-w="${i}" style="${rm.done&&rm.done[i]?"opacity:.6":""}"><b>${rm.done&&rm.done[i]?"✅":"⬜"} Week ${esc(w.w||i+1)} — ${esc(w.focus)}</b><br>${(w.tasks||[]).map(x=>"• "+esc(x)).join("<br>")}</div>`).join(""):"<p class='mu'>—</p>";
 $$("#rmBox [data-w]").forEach(c=>c.onclick=()=>{rm.done=rm.done||{};rm.done[c.dataset.w]=!rm.done[c.dataset.w];save();renderLab()});
 $("#memToggle").textContent=S.memOn?"🧠 Memory: ON":"🧠 Memory: OFF";
 $("#memList").innerHTML=S.mem.map((x,i)=>`<div class="card row"><span>${esc(x)}</span><button class="btn danger sm" data-d="${i}" style="flex:0">✕</button></div>`).join("");$$("#memList [data-d]").forEach(b=>b.onclick=()=>{S.mem.splice(+b.dataset.d,1);save();renderLab();sync()})}
$("#rmGen").onclick=async()=>{$("#rmBox").innerHTML="<p class='mu'>⏳ AI...</p>";try{const r=await api("/api/ai/gen",{kind:"roadmap",level:S.cefr,goal:S.goal,mins:S.mins,mode:S.mode});if(!r.weeks||!r.weeks.length)throw 0;S.roadmap={weeks:r.weeks.slice(0,8),done:{}};save();renderLab();sync()}catch(e){renderLab()}};
$("#memToggle").onclick=()=>{S.memOn=!S.memOn;save();renderLab();sync()};
$("#memAdd").onclick=()=>{const v=$("#memIn").value.trim();if(!v)return;if(S.mem.length>=10)return toast("Max 10 notes");S.mem.push(v.slice(0,150));$("#memIn").value="";save();renderLab();sync()};
$("#memClear").onclick=()=>{S.mem=[];save();renderLab();sync()};
// ---- init ----
$("#langBtn").onclick=()=>openLang();$("#syncBtn").onclick=()=>sync().then(()=>toast("Synced"));
$("#inName").value=S.name||(TG&&TG.initDataUnsafe&&TG.initDataUnsafe.user?TG.initDataUnsafe.user.first_name:"");

// ================= v2: Studio (Voice • Picture • PDF) =================
let stTab="voice",stFile=null,stPic=null;
const PIC_Q={read:"Read all the text visible in this image exactly. Then give a simple English explanation and a short Bengali explanation.",describe:"Describe this image in simple English for a CEFR %L learner (5-6 sentences). Then give the same description in Bengali.",words:"List 8 useful English words for things you see in this image. For each: the word, IPA, Bengali meaning, and a short example sentence.",translate:"Translate any text in this image into Bengali, and explain difficult English words. If there is no text, describe the image in Bengali.",homework:"This may be an English homework or exercise. Solve it step by step, explain each answer in simple English and Bengali, and point out the grammar rule used.",speak:"Create a 60-second English speaking task based on this image: 3 guiding questions and a model answer at CEFR %L. Add Bengali tips."};
const FILE_Q={summary:"Summarize this text in simple English (6-8 lines) and give a short Bengali summary.",words:"Pick the 10 most useful or difficult English words from this text. Give meaning in simple English, Bengali meaning, and the sentence from the text.",quiz:"Make 5 multiple-choice questions (A-D) from this text with the answer key and a short Bengali explanation after each answer.",simplify:"Rewrite this text in much simpler English for a CEFR %L learner. Keep key facts.",bn:"Translate the main content of this text into clear Bengali.",grammar:"Find 5 useful grammar patterns in this text. Explain each in simple English and Bengali with the original sentence."};
function stBusy(el){$(el).innerHTML='<div class="card"><span class="spin">⏳</span> Maya is analyzing... • বিশ্লেষণ চলছে</div>'}
function stCard(title,txt){return `<div class="card"><b>${esc(title)}</b><div class="res">${esc(txt)}</div><div class="row" style="margin-top:10px"><button class="btn ghost sm" data-cp>⧉ Copy</button><button class="btn ghost sm" data-sy>🔊 Listen</button><button class="btn ghost sm" data-sv>💾 Save note</button></div></div>`}
function stBind(el,title,txt){$$(el+" [data-cp]").forEach(b=>b.onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(txt).then(()=>toast("Copied")));
 $$(el+" [data-sy]").forEach(b=>b.onclick=()=>speakOnly(txt.slice(0,800)));
 $$(el+" [data-sv]").forEach(b=>b.onclick=()=>{S.notes=S.notes||[];S.notes.unshift({t:title,x:txt.slice(0,1500),d:today()});S.notes=S.notes.slice(0,30);save();toast(t("saved"));sync()})}
function renderStudio(){$$("#stTabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===stTab));["voice","pic","pdf"].forEach(k=>$("#st-"+k).classList.toggle("hide",k!==stTab))}
$$("#stTabs button").forEach(b=>b.onclick=()=>{stTab=b.dataset.t;renderStudio()});
async function upload(file,q,extra){q=ql(q||"");const fd=new FormData();fd.append("file",file,file.name||"file");fd.append("q",q);if(extra)for(const k in extra)fd.append(k,extra[k]);return api("/api/ai/upload",fd)}
// --- Voice ---
async function analyzeVoice(blob,name){stBusy("#stVoiceOut");
 try{const r=await upload(blob,"",{analyze:"1"});if(!r.text){$("#stVoiceOut").innerHTML='<div class="card">কোনো কথা পাওয়া যায়নি। আবার চেষ্টা করুন। • No speech detected.</div>';return}
  const sec=r.duration||Math.max(5,r.text.split(/\s+/).length/2.2);
  const g=await api("/api/ai/gen",{kind:"speaking",level:S.cefr,transcript:r.text,seconds:sec});
  const fx=await api("/api/ai/grammar",{text:r.text.slice(0,500)});logMin(2);
  const m=(l,v)=>`<div>${l} <b>${esc(v)}</b></div><div class="meter"><i style="width:${Math.min(100,+v||0)}%"></i></div>`;
  $("#stVoiceOut").innerHTML=`<div class="card"><b>📝 Transcript</b><p class="res">${esc(r.text)}</p><button class="btn ghost sm" data-sy>🔊 Hear corrected</button></div>`+
  `<div class="card"><b>📊 ${esc(g.band||"-")} <span class="mu">(estimate)</span></b><br>${m("Fluency",g.fluency)}${m("Grammar",g.grammar)}${m("Vocabulary",g.vocabulary)}${m("Coherence",g.coherence)}<span class="pill">${esc(g.wpm)} wpm</span><span class="pill">${esc(g.words)} words</span></div>`+
  `<div class="card ok"><b>✅ Correct</b><p>${esc(fx.correct)}</p></div><div class="card nat"><b>💬 Natural</b><p>${esc(fx.natural)}</p></div><div class="card"><p>${esc(g.feedback)}</p><p class="mu">${esc(g.bn)}</p><p class="mu">${esc(fx.bn)}</p><p class="mu">Transcript-based estimate — মাইক্রো-উচ্চারণ নয়।</p></div>`;
  $$("#stVoiceOut [data-sy]").forEach(b=>b.onclick=()=>speakOnly(fx.correct))}catch(e){$("#stVoiceOut").innerHTML=""}}
let stP=null;
$("#stRec").onclick=async()=>{if(!stP){stP=await record({auto:false,wave:"#stWave"});if(!stP)return;$("#stRec").textContent="⏹ Stop & Analyze • থামান";$("#stRec").classList.add("gold");return}
 const p=stP;stP=null;if(p.rec.state==="recording")p.rec.stop();const x=await p.done;stopMicTracks();$("#stRec").textContent="🎙 Tap to Record • রেকর্ড শুরু";$("#stRec").classList.remove("gold");
 const ext=x.blob.type.includes("mp4")?"m4a":x.blob.type.includes("ogg")?"ogg":"webm";analyzeVoice(new File([x.blob],"rec."+ext,{type:x.blob.type}))};
$("#stAudioDrop").onclick=()=>$("#stAudioIn").click();$("#stAudioIn").onchange=e=>{const f=e.target.files[0];e.target.value="";if(f)analyzeVoice(f)};
// --- Picture ---
const pickPic=async f=>{if(!f)return;stPic=await shrink(f);stPic=new File([stPic],"photo.jpg",{type:"image/jpeg"});const u=URL.createObjectURL(stPic);$("#stPrev").src=u;$("#stPrev").classList.remove("hide");$("#stPicActs").classList.remove("hide");$("#stPicOut").innerHTML=""};
$("#stCam").onclick=()=>$("#stCamIn").click();$("#stGal").onclick=()=>$("#stGalIn").click();
$("#stCamIn").onchange=e=>{pickPic(e.target.files[0]);e.target.value=""};$("#stGalIn").onchange=e=>{pickPic(e.target.files[0]);e.target.value=""};
$$("[data-pa]").forEach(b=>b.onclick=async()=>{if(!stPic)return;stBusy("#stPicOut");try{const r=await upload(stPic,PIC_Q[b.dataset.pa].replace("%L",S.cefr));logMin(1);$("#stPicOut").innerHTML=stCard(b.textContent.trim(),r.reply);stBind("#stPicOut",b.textContent.trim(),r.reply)}catch(e){$("#stPicOut").innerHTML=""}});
// --- PDF / Text ---
$("#stPdfDrop").onclick=()=>$("#stPdfIn").click();
$("#stPdfIn").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;stFile=f;$("#stPdfName").textContent="📎 "+f.name+" ("+Math.round(f.size/1024)+" KB)";$("#stPdfActs").classList.remove("hide");$("#stAsk").classList.remove("hide");$("#stPdfOut").innerHTML=""};
async function askFile(q,title){if(!stFile)return;stBusy("#stPdfOut");try{const r=await upload(stFile,q);logMin(2);$("#stPdfOut").innerHTML=stCard(title,r.reply);stBind("#stPdfOut",title,r.reply)}catch(e){$("#stPdfOut").innerHTML=""}}
$$("[data-fa]").forEach(b=>b.onclick=()=>askFile(FILE_Q[b.dataset.fa].replace("%L",S.cefr),b.textContent.trim()));
$("#stQBtn").onclick=()=>{const q=$("#stQ").value.trim();if(q){$("#stQ").value="";askFile(q,"❓ "+q)}};$("#stQ").onkeydown=e=>e.key==="Enter"&&$("#stQBtn").click();
// ================= v2: Daily word, Saved notes =================
const DW=[["Persevere","/ˌpɜːsɪˈvɪər/","অধ্যবসায়ের সাথে চালিয়ে যাওয়া","Persevere even when English feels hard."],["Eloquent","/ˈeləkwənt/","বাকপটু","She gave an eloquent speech."],["Curious","/ˈkjʊəriəs/","কৌতূহলী","Stay curious and keep asking questions."],["Genuine","/ˈdʒenjuɪn/","আন্তরিক • খাঁটি","He gave me a genuine smile."],["Reliable","/rɪˈlaɪəbl/","নির্ভরযোগ্য","A reliable friend never leaves you."],["Ambition","/æmˈbɪʃn/","উচ্চাকাঙ্ক্ষা","Her ambition is to become a doctor."],["Grateful","/ˈɡreɪtfl/","কৃতজ্ঞ","I am grateful for your help."]];
function dailyWord(){const w=DW[Math.floor(Date.now()/864e5)%DW.length];$("#dailyWord").innerHTML=`<small class="mu">🌟 Word of the Day • আজকের শব্দ</small><h2 style="margin:4px 0">${w[0]} <small class="mu">${w[1]}</small></h2><div>${w[2]}</div><p class="mu">${w[3]}</p><div class="row" style="margin-top:8px"><button class="btn ghost sm" id="dwSay">🔊</button><button class="btn ghost sm" id="dwAdd">＋ Vocab</button></div>`;
 $("#dwSay").onclick=()=>speakOnly(w[0]+". "+w[3]);$("#dwAdd").onclick=()=>{if(!deck().some(c=>c.w===w[0])){S.vocab.push({w:w[0],ph:w[1],bn:w[2],ex:w[3],due:0,iv:0});save();sync()}toast(t("saved"))}}

// ================= v3: Tools (Shadowing • Translate • Dictionary • Notebook • Backup) =================
let tlTab="shadow";S.notes=S.notes||[];
function renderTools(){$$("#tlTabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===tlTab));["shadow","trans","dict","book","backup"].forEach(k=>$("#tl-"+k).classList.toggle("hide",k!==tlTab));if(tlTab==="book")renderBook();if(tlTab==="shadow"&&!shS.length)shLoad()}
$$("#tlTabs button").forEach(b=>b.onclick=()=>{tlTab=b.dataset.t;renderTools()});
// --- Shadowing ---
let shS=[],shI=0,shP=null;wv("#shWave");
const SH_FALL=["I would like to improve my English every day.","Could you please speak a little more slowly?","She usually goes to work by bus.","We are planning to travel next month.","Practice makes you more confident."];
async function shLoad(){try{const r=await api("/api/ai/gen",{kind:"sentences",level:S.cefr,topic:$("#shTopic").value.trim()||"daily life"});shS=(r.s||[]).filter(x=>typeof x==="string"&&x.length>5)}catch(e){}if(!shS.length)shS=SH_FALL.slice();shI=0;shShow()}
function shShow(){$("#shSent").textContent=shS[shI];$("#shOut").innerHTML=`<p class="mu" style="text-align:center">${shI+1} / ${shS.length}</p>`}
const norm=s=>s.toLowerCase().replace(/[^a-z0-9' ]/g," ").split(/\s+/).filter(Boolean);
function shScore(target,said){const a=norm(target),b=norm(said),n=a.length,m=b.length,L=Array.from({length:n+1},()=>Array(m+1).fill(0));
 for(let i=1;i<=n;i++)for(let k=1;k<=m;k++)L[i][k]=a[i-1]===b[k-1]?L[i-1][k-1]+1:Math.max(L[i-1][k],L[i][k-1]);
 const hit=new Set();let i=n,k=m;while(i>0&&k>0){if(a[i-1]===b[k-1]){hit.add(i-1);i--;k--}else if(L[i-1][k]>=L[i][k-1])i--;else k--}
 return{pct:n?Math.round(L[n][m]/n*100):0,html:a.map((w,x)=>hit.has(x)?`<span style="color:#34D399">${esc(w)}</span>`:`<span class="bad">${esc(w)}</span>`).join(" ")}}
$("#shNew").onclick=shLoad;$("#shListen").onclick=()=>speakOnly(shS[shI]);
$("#shSlow").onclick=async()=>{const o=V.speed;V.speed=.7;try{await speakOnly(shS[shI])}finally{V.speed=o}};
$("#shRec").onclick=async()=>{if(!shP){shP=await record({auto:false,wave:"#shWave"});if(!shP)return;$("#shRec").textContent="⏹ Stop";return}
 const p=shP;shP=null;if(p.rec.state==="recording")p.rec.stop();const x=await p.done;stopMicTracks();$("#shRec").textContent="🎙 Speak";$("#shOut").innerHTML="<p class='mu'>⏳ …</p>";
 try{const tx=await transcribe(x.blob);if(!tx){$("#shOut").innerHTML="<p class='mu'>কিছু শোনা যায়নি। আবার চেষ্টা করুন।</p>";return}
  const r=shScore(shS[shI],tx);logMin(1);const last=shI>=shS.length-1;
  $("#shOut").innerHTML=`<div class="card"><b>Match ${r.pct}%</b> <span class="mu">(transcript-based)</span><div class="meter"><i style="width:${r.pct}%"></i></div><p>${r.html}</p><p class="mu">You said: ${esc(tx)}</p><p class="mu">লাল শব্দগুলো আবার অনুশীলন করুন।</p></div><div class="row"><button class="btn ghost" id="shAgain">↺ Again</button><button class="btn" id="shNext">${last?"✨ New set":"Next ›"}</button></div>`;
  $("#shAgain").onclick=shShow;$("#shNext").onclick=()=>last?shLoad():(shI++,shShow())}catch(e){$("#shOut").innerHTML=""}};
// --- Translator ---
let trD="en2nl";const trLbl=()=>{$("#trDir").textContent=trD==="en2nl"?"English → "+lname():lname()+" → English"};
$("#trDir").onclick=()=>{trD=trD==="en2nl"?"nl2en":"en2nl";trLbl()};
$("#trGo").onclick=async()=>{const x=$("#trIn").value.trim();if(!x)return;$("#trOut").innerHTML="<p class='mu'>⏳ AI...</p>";
 try{const r=await api("/api/ai/gen",{kind:"translate",dir:trD,text:x});$("#trOut").innerHTML=`<div class="card ok"><p class="res">${esc(r.out)}</p><button class="btn ghost sm" id="trSay">🔊</button> <button class="btn ghost sm" id="trCp">⧉</button></div><div class="card nat"><b>Alternative</b><p>${esc(r.alt)}</p></div><p class="mu">${esc(r.note)}</p>`;
  $("#trSay").onclick=()=>speakOnly(trD==="en2nl"?x:r.out);$("#trCp").onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(r.out).then(()=>toast("Copied"))}catch(e){$("#trOut").innerHTML=""}};
// --- Dictionary ---
async function lookup(){const w=$("#dcIn").value.trim();if(!w)return;$("#dcOut").innerHTML="<p class='mu'>⏳ AI...</p>";
 try{const r=await api("/api/ai/gen",{kind:"define",level:S.cefr,word:w});$("#dcOut").innerHTML=`<div class="card"><h2>${esc(r.w||w)} <small class="mu">${esc(r.ph)} • ${esc(r.pos)}</small></h2><h2 style="color:#22D3EE">${esc(r.bn)}</h2><p>${esc(r.def)}</p>${(r.ex||[]).map(e=>`<p class="mu">• ${esc(e)}</p>`).join("")}<p>${(r.syn||[]).map(s=>`<span class="pill">${esc(s)}</span>`).join("")}</p><div class="row"><button class="btn ghost sm" id="dcSay">🔊</button><button class="btn sm" id="dcAdd">＋ Vocab</button></div></div>`;
  $("#dcSay").onclick=()=>speakOnly((r.w||w)+". "+((r.ex||[])[0]||""));
  $("#dcAdd").onclick=()=>{const k=String(r.w||w);if(!deck().some(c=>c.w.toLowerCase()===k.toLowerCase())){S.vocab.push({w:k,ph:r.ph||"",bn:r.bn||"",ex:(r.ex||[])[0]||"",due:0,iv:0});save();sync()}toast(t("saved"))}}catch(e){$("#dcOut").innerHTML=""}}
$("#dcGo").onclick=lookup;$("#dcIn").onkeydown=e=>e.key==="Enter"&&lookup();
// --- Notebook ---
function renderBook(){const M=S.mistakes.slice(-30).reverse();
 $("#bkMist").innerHTML=M.length?M.map((m,i)=>`<div class="card"><p class="bad">${esc(m.o)}</p>${m.c?`<p style="color:#34D399">✓ ${esc(m.c)}</p>`:""}<p class="mu">${esc(m.bn)}</p><div class="row">${m.c?`<button class="btn ghost sm" data-ms="${i}">🔊</button>`:""}<button class="btn danger sm" data-md="${i}">✕</button></div></div>`).join("")+`<button class="btn ghost sm" id="mClr">Clear all • সব মুছুন</button>`:"<p class='mu'>এখনো কোনো ভুল সেভ হয়নি। Grammar বা Coach থেকে হবে।</p>";
 $$("#bkMist [data-ms]").forEach(b=>b.onclick=()=>speakOnly(M[+b.dataset.ms].c));
 $$("#bkMist [data-md]").forEach(b=>b.onclick=()=>{const m=M[+b.dataset.md];S.mistakes.splice(S.mistakes.indexOf(m),1);save();renderBook();sync()});
 if($("#mClr"))$("#mClr").onclick=()=>{S.mistakes=[];save();renderBook();sync()};
 $("#bkNotes").innerHTML=S.notes.length?S.notes.map((n,i)=>`<div class="card"><b>${esc(n.t)}</b> <small class="mu">${esc(n.d)}</small><div class="res">${esc(n.x)}</div><div class="row" style="margin-top:8px"><button class="btn ghost sm" data-ns="${i}">🔊</button><button class="btn danger sm" data-nd="${i}">✕</button></div></div>`).join(""):"<p class='mu'>Studio-র Save note দিয়ে নোট রাখুন।</p>";
 $$("#bkNotes [data-ns]").forEach(b=>b.onclick=()=>speakOnly(S.notes[+b.dataset.ns].x.slice(0,800)));
 $$("#bkNotes [data-nd]").forEach(b=>b.onclick=()=>{S.notes.splice(+b.dataset.nd,1);save();renderBook();sync()})}
// --- Backup ---
$("#bkCopy").onclick=()=>{const s=JSON.stringify({v:3,S});$("#bkText").value=s;navigator.clipboard?navigator.clipboard.writeText(s).then(()=>toast("Copied"),()=>toast("Select & copy manually")):toast("Select & copy manually")};
$("#bkRestore").onclick=()=>{try{const o=JSON.parse($("#bkText").value.trim());if(!o||!o.S||typeof o.S!=="object")throw 0;Object.assign(S,o.S);save();i18n();toast("Restored ✓");go("home");sync()}catch(e){toast("Invalid backup • ব্যাকআপ সঠিক নয়")}};

// ================= v4: Languages (18) =================
const LANGS=[["bn","বাংলা","🇧🇩"],["en","English","🇬🇧"],["hi","हिन्दी","🇮🇳"],["ur","اردو","🇵🇰"],["ar","العربية","🇸🇦"],["es","Español","🇪🇸"],["fr","Français","🇫🇷"],["de","Deutsch","🇩🇪"],["pt","Português","🇧🇷"],["ru","Русский","🇷🇺"],["tr","Türkçe","🇹🇷"],["id","Bahasa Indonesia","🇮🇩"],["ms","Bahasa Melayu","🇲🇾"],["zh","中文","🇨🇳"],["ja","日本語","🇯🇵"],["ko","한국어","🇰🇷"],["ta","தமிழ்","🇮🇳"],["ne","नेपाली","🇳🇵"]];
const NLNAME={bn:"Bengali",en:"English",hi:"Hindi",ur:"Urdu",ar:"Arabic",es:"Spanish",fr:"French",de:"German",pt:"Portuguese",ru:"Russian",tr:"Turkish",id:"Indonesian",ms:"Malay",zh:"Chinese",ja:"Japanese",ko:"Korean",ta:"Tamil",ne:"Nepali"};
const lname=()=>(LANGS.find(x=>x[0]===S.lang)||LANGS[0])[1];
const ql=q=>String(q).replace(/Bengali/g,NLNAME[S.lang]||"Bengali");
const UI_KEYS=["home","coach","studio","grammar","vocab","role","pitch","listen","write","academy","exam","lab","tools","prog","path","skills","start","cont","talk","plan","quick","cefr","listening","thinking","speaking","idle","stop","clear","report","check","saved","finish","learn","learnbn","tag"];
const UI={
hi:["होम","कोच","स्टूडियो","ग्रामर","शब्द","रोलप्ले","पिच","सुनना","लिखना","अकादमी","परीक्षा","लैब","टूल्स","प्रगति","पाथ","स्किल्स","शुरू करें","आगे बढ़ें","माया से बात करें","आज की योजना","त्वरित कार्य","CEFR स्तर","सुन रही हूँ...","माया सोच रही है...","माया बोल रही है (माइक बंद)","तैयार","रोकें","चैट साफ़ करें","स्पीकिंग रिपोर्ट","व्याकरण जाँचें","सहेजा गया","खत्म करें और रिपोर्ट लें","स्मार्ट तरीके से अंग्रेज़ी सीखें","कोच माया के साथ","आपकी निजी AI अंग्रेज़ी अकादमी"],
ur:["ہوم","کوچ","اسٹوڈیو","گرامر","الفاظ","رول پلے","پچ","سننا","لکھنا","اکیڈمی","امتحان","لیب","ٹولز","پیش رفت","پاتھ","اسکلز","شروع کریں","آگے بڑھیں","مایا سے بات کریں","آج کا منصوبہ","فوری اعمال","CEFR سطح","سن رہی ہوں...","مایا سوچ رہی ہے...","مایا بول رہی ہے (مائیک بند)","تیار","روکیں","چیٹ صاف کریں","اسپیکنگ رپورٹ","گرامر چیک کریں","محفوظ ہو گیا","ختم کریں اور رپورٹ لیں","ذہانت سے انگریزی سیکھیں","کوچ مایا کے ساتھ","آپ کی ذاتی AI انگلش اکیڈمی"],
ar:["الرئيسية","المدرّب","الاستوديو","القواعد","المفردات","لعب أدوار","عرض","استماع","كتابة","الأكاديمية","اختبار","المعمل","أدوات","التقدم","المسار","مهارات","ابدأ","متابعة","تحدّث مع مايا","خطة اليوم","إجراءات سريعة","مستوى CEFR","أستمع...","مايا تفكّر...","مايا تتحدث (الميكروفون مغلق)","جاهز","إيقاف","مسح المحادثة","تقرير المحادثة","تحقق من القواعد","تم الحفظ","إنهاء والحصول على التقرير","تعلّم الإنجليزية بذكاء","مع المدرّبة مايا","أكاديميتك الشخصية للإنجليزية بالذكاء الاصطناعي"],
es:["Inicio","Coach","Estudio","Gramática","Vocab","Roleplay","Pitch","Escucha","Escritura","Academia","Examen","Lab","Herramientas","Progreso","Ruta","Habilidades","Empezar","Continuar","Habla con Maya","Plan de hoy","Acciones rápidas","Nivel CEFR","Escuchando...","Maya está pensando...","Maya está hablando (micro apagado)","Listo","Detener","Borrar chat","Informe de habla","Revisar gramática","Guardado","Terminar y ver informe","Aprende inglés de forma inteligente","con la coach Maya","Tu academia personal de inglés con IA"],
fr:["Accueil","Coach","Studio","Grammaire","Vocab","Jeu de rôle","Pitch","Écoute","Écriture","Académie","Examen","Labo","Outils","Progrès","Parcours","Compétences","Commencer","Continuer","Parler à Maya","Plan du jour","Actions rapides","Niveau CEFR","J'écoute...","Maya réfléchit...","Maya parle (micro coupé)","Prêt","Arrêter","Effacer le chat","Bilan oral","Vérifier la grammaire","Enregistré","Terminer et voir le bilan","Apprenez l'anglais intelligemment","avec la coach Maya","Votre académie d'anglais personnelle avec l'IA"],
de:["Start","Coach","Studio","Grammatik","Vokabeln","Rollenspiel","Pitch","Hören","Schreiben","Akademie","Prüfung","Labor","Tools","Fortschritt","Pfad","Fähigkeiten","Los geht's","Weiter","Mit Maya sprechen","Heutiger Plan","Schnellaktionen","CEFR-Niveau","Ich höre zu...","Maya denkt nach...","Maya spricht (Mikro aus)","Bereit","Stopp","Chat leeren","Sprechbericht","Grammatik prüfen","Gespeichert","Beenden und Bericht holen","Englisch lernen – smart","mit Coach Maya","Deine persönliche KI-Englischakademie"],
pt:["Início","Coach","Estúdio","Gramática","Vocab","Roleplay","Pitch","Escuta","Escrita","Academia","Exame","Lab","Ferramentas","Progresso","Trilha","Habilidades","Começar","Continuar","Fale com a Maya","Plano de hoje","Ações rápidas","Nível CEFR","Ouvindo...","Maya está pensando...","Maya está falando (microfone off)","Pronto","Parar","Limpar chat","Relatório de fala","Verificar gramática","Salvo","Encerrar e ver relatório","Aprenda inglês de forma inteligente","com a coach Maya","Sua academia pessoal de inglês com IA"],
ru:["Главная","Коуч","Студия","Грамматика","Слова","Ролевая игра","Питч","Аудирование","Письмо","Академия","Экзамен","Лаборатория","Инструменты","Прогресс","Путь","Навыки","Начать","Продолжить","Поговорить с Майей","План на сегодня","Быстрые действия","Уровень CEFR","Слушаю...","Майя думает...","Майя говорит (микрофон выкл.)","Готово","Стоп","Очистить чат","Отчёт по речи","Проверить грамматику","Сохранено","Завершить и получить отчёт","Учите английский умно","с коучем Майей","Ваша личная AI-академия английского"],
tr:["Ana Sayfa","Koç","Stüdyo","Dilbilgisi","Kelime","Rol Yapma","Sunum","Dinleme","Yazma","Akademi","Sınav","Lab","Araçlar","İlerleme","Yol","Beceriler","Başla","Devam","Maya ile konuş","Bugünün planı","Hızlı işlemler","CEFR Seviyesi","Dinliyorum...","Maya düşünüyor...","Maya konuşuyor (mikrofon kapalı)","Hazır","Durdur","Sohbeti temizle","Konuşma raporu","Dilbilgisini kontrol et","Kaydedildi","Bitir ve rapor al","İngilizceyi akıllıca öğren","Koç Maya ile","Kişisel yapay zekâ İngilizce akademin"],
id:["Beranda","Pelatih","Studio","Tata Bahasa","Kosakata","Role Play","Pitch","Menyimak","Menulis","Akademi","Ujian","Lab","Alat","Kemajuan","Jalur","Keterampilan","Mulai","Lanjut","Bicara dengan Maya","Rencana hari ini","Aksi cepat","Level CEFR","Mendengarkan...","Maya sedang berpikir...","Maya sedang bicara (mikrofon mati)","Siap","Berhenti","Hapus chat","Laporan berbicara","Periksa tata bahasa","Tersimpan","Selesai & lihat laporan","Belajar Inggris dengan cerdas","bersama Pelatih Maya","Akademi Inggris AI pribadimu"],
ms:["Laman Utama","Jurulatih","Studio","Tatabahasa","Kosa Kata","Main Peranan","Pitch","Mendengar","Menulis","Akademi","Peperiksaan","Makmal","Alat","Kemajuan","Laluan","Kemahiran","Mula","Teruskan","Bercakap dengan Maya","Pelan hari ini","Tindakan pantas","Tahap CEFR","Sedang mendengar...","Maya sedang berfikir...","Maya sedang bercakap (mikrofon mati)","Sedia","Henti","Padam sembang","Laporan pertuturan","Semak tatabahasa","Disimpan","Tamat & lihat laporan","Belajar Bahasa Inggeris dengan bijak","bersama Jurulatih Maya","Akademi Inggeris AI peribadi anda"],
zh:["首页","教练","工作室","语法","词汇","角色扮演","演讲","听力","写作","学院","考试","实验室","工具","进度","路径","技能","开始","继续","和Maya聊天","今日计划","快捷操作","CEFR等级","正在聆听...","Maya在思考...","Maya正在说话（麦克风已关）","就绪","停止","清除聊天","口语报告","检查语法","已保存","结束并获取报告","聪明地学英语","与教练Maya一起","你的个人AI英语学院"],
ja:["ホーム","コーチ","スタジオ","文法","単語","ロールプレイ","ピッチ","リスニング","ライティング","アカデミー","試験","ラボ","ツール","進捗","パス","スキル","始める","続ける","Mayaと話す","今日のプラン","クイック操作","CEFRレベル","聞いています...","Mayaが考え中...","Mayaが話しています（マイクオフ）","準備OK","停止","チャットを消去","スピーキングレポート","文法チェック","保存しました","終了してレポートを見る","賢く英語を学ぼう","コーチMayaと一緒に","あなた専用のAI英語アカデミー"],
ko:["홈","코치","스튜디오","문법","단어","롤플레이","피치","듣기","쓰기","아카데미","시험","랩","도구","진행","경로","스킬","시작하기","계속","마야와 대화","오늘의 계획","빠른 실행","CEFR 레벨","듣고 있어요...","마야가 생각 중...","마야가 말하는 중 (마이크 꺼짐)","준비됨","중지","채팅 지우기","스피킹 리포트","문법 검사","저장됨","종료하고 리포트 받기","스마트하게 영어 배우기","코치 마야와 함께","나만의 AI 영어 아카데미"],
ta:["முகப்பு","பயிற்சியாளர்","ஸ்டுடியோ","இலக்கணம்","சொற்கள்","பாத்திர நடிப்பு","பிட்ச்","கேட்டல்","எழுதுதல்","அகாடமி","தேர்வு","ஆய்வகம்","கருவிகள்","முன்னேற்றம்","பாதை","திறன்கள்","தொடங்கு","தொடரவும்","மாயாவுடன் பேசுங்கள்","இன்றைய திட்டம்","விரைவு செயல்கள்","CEFR நிலை","கேட்கிறேன்...","மாயா யோசிக்கிறார்...","மாயா பேசுகிறார் (மைக் அணைப்பு)","தயார்","நிறுத்து","அரட்டையை அழி","பேச்சு அறிக்கை","இலக்கணம் சரிபார்","சேமிக்கப்பட்டது","முடித்து அறிக்கை பெறுங்கள்","புத்திசாலித்தனமாக ஆங்கிலம் கற்கவும்","பயிற்சியாளர் மாயாவுடன்","உங்கள் தனிப்பட்ட AI ஆங்கில அகாடமி"],
ne:["गृहपृष्ठ","कोच","स्टुडियो","व्याकरण","शब्द","रोलप्ले","पिच","सुनाइ","लेखन","एकेडेमी","परीक्षा","ल्याब","टुल्स","प्रगति","पथ","सीपहरू","सुरु गर्नुहोस्","अगाडि बढ्नुहोस्","मायासँग कुरा गर्नुहोस्","आजको योजना","छिटो कार्य","CEFR स्तर","सुन्दैछु...","माया सोच्दै छिन्...","माया बोल्दै छिन् (माइक बन्द)","तयार","रोक्नुहोस्","च्याट खाली गर्नुहोस्","बोलाइ रिपोर्ट","व्याकरण जाँच","सुरक्षित भयो","समाप्त गरी रिपोर्ट लिनुहोस्","स्मार्ट तरिकाले अंग्रेजी सिक्नुहोस्","कोच मायासँग","तपाईंको निजी AI अंग्रेजी एकेडेमी"]};
Object.assign(T,{path:["Path","পাথ"],skills:["Skills","স্কিল"],callHint:["Speak naturally. Maya waits until you finish.","স্বাভাবিকভাবে বলুন। মায়া আপনার কথা শেষ হওয়া পর্যন্ত অপেক্ষা করবে।"]});
// Bengali fixed text is removed automatically for the other 16 languages (no mixed-language screens)
const BNRE=/[\u0980-\u09FF]/,LATRE=/[A-Za-z]/;
function stripBn(s){if(!BNRE.test(s))return s;if(s.includes(" • "))return s.split(" • ").filter(x=>!BNRE.test(x)).join(" • ");if(!LATRE.test(s))return s.replace(/[\u0980-\u09FF]+[\u0980-\u09FF\s,।?!‘’'-]*/g,"");return s}
function cleanTree(){if(S.lang==="bn"||S.lang==="en")return;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const a=[];while((n=w.nextNode()))a.push(n);
 a.forEach(n=>{const v=n.nodeValue;if(BNRE.test(v)&&!(n.parentElement&&n.parentElement.closest("#pName,#chatbox,.res,#hHi,#cuAI,#cuMe,.bub,#memList"))){const s=stripBn(v);if(s!==v)n.nodeValue=s}});
 $$("[placeholder]").forEach(e=>{const p=e.getAttribute("placeholder");if(BNRE.test(p)){const s=stripBn(p).trim();if(s!==p)e.setAttribute("placeholder",s||"…")}})}
let _ct=0;new MutationObserver(()=>{clearTimeout(_ct);_ct=setTimeout(cleanTree,60)}).observe(document.body,{childList:true,subtree:true,characterData:true});
function openLang(){$("#langList").innerHTML=LANGS.map(l=>`<div class="lang-i ${l[0]===S.lang?"sel":""}" data-c="${l[0]}"><span style="font-size:22px">${l[2]}</span><b>${l[1]}</b>${l[0]===S.lang?"✓":""}</div>`).join("");
 $$("#langList .lang-i").forEach(e=>e.onclick=()=>setLang(e.dataset.c));$("#langModal").classList.remove("hide")}
function setLang(c){if(c===S.lang){$("#langModal").classList.add("hide");return}S.lang=S.ulang=c;save();setTimeout(()=>location.reload(),150)}
$("#langX").onclick=()=>$("#langModal").classList.add("hide");$("#langModal").onclick=e=>{if(e.target.id==="langModal")e.target.classList.add("hide")};

// ================= v4: Live Call Pro =================
let CU=null;
const HALL=/^(thank you\.?|thanks\.?( for watching\.?)?|bye\.?|you\.?|okay\.?|ok\.?|hmm+\.?|uh+\.?|um+\.?|\.+)$/i;
const junk=x=>{const s=String(x).trim();return HALL.test(s)||/amara\.org|subtitles by|www\./i.test(s)||s.length<2};
const lastAI=()=>{for(let i=msgs.length-1;i>=0;i--)if(msgs[i].role==="assistant")return msgs[i].content;return"Hello!"};
function capt(role,text){if(!V.call||!CU)return;(role==="user"?$("#cuMe"):$("#cuAI")).textContent=text}
async function startCall(){
 if(V.call)return;try{await getMic()}catch(e){return toast(t("micErr"))}
 V.call=true;V.busy=false;CU={t0:Date.now(),turns:0,mute:false,help:false,repeat:false,open:true,iv:0};
 $("#callUI").classList.remove("hide");$("#cuAI").textContent="";$("#cuMe").textContent="";$("#cuHint").textContent=t("callHint");$("#cuMute").classList.remove("on");$("#cuTime").textContent="00:00";
 $("#callBtn").textContent=t("callOff");CU.iv=setInterval(()=>{if(CU)$("#cuTime").textContent=fmt(Math.floor((Date.now()-CU.t0)/1000))},1000);
 const g=MSN&&MS_OPEN[MSN]?MS_OPEN[MSN]:msgs.length?`Welcome back${S.name?", "+S.name:""}! Let's keep going. What would you like to talk about?`:`Hello${S.name?" "+S.name:""}! I'm Maya, your English teacher. I'm really happy to talk with you. How are you feeling today?`;
 msgs.push({role:"assistant",content:g});bubble("assistant",g);await speak(g)}
$("#callBtn").onclick=()=>V.call?endCall():startCall();
$("#cuEnd").onclick=()=>endCall();
$("#cuMute").onclick=e=>{if(!CU)return;CU.mute=!CU.mute;e.currentTarget.classList.toggle("on",CU.mute);if(CU.mute&&V.rec&&V.rec.state==="recording")V.rec.stop();if(!CU.mute&&!V.busy)listenLoop()};
$("#cuHelp").onclick=()=>{if(!CU)return;if(V.busy)return toast("…");CU.help=true;if(V.rec&&V.rec.state==="recording")V.rec.stop()};
$("#cuRepeat").onclick=()=>{if(!CU)return;if(V.busy)return toast("…");CU.repeat=true;if(V.rec&&V.rec.state==="recording")V.rec.stop()};
$("#cuSlow").onclick=e=>{V.speed=V.speed<1?1:.8;e.currentTarget.classList.toggle("on",V.speed<1);if(V.audio)V.audio.playbackRate=V.speed};
$("#cuCap").onclick=()=>{$("#cuAI").classList.toggle("hide");$("#cuMe").classList.toggle("hide")};
$("#orb").onclick=()=>{if(V.busy&&V.call){V.stopFlag=true;if(V.audio){V.audio.pause();V.audio.dispatchEvent(new Event("ended"))}}};
async function callClose(){if(!CU||!CU.open)return;const c=CU;const mm=MSN;MSN="";c.open=false;clearInterval(c.iv);$("#callUI").classList.add("hide");CU=null;
 const mins=Math.max(1,Math.round((Date.now()-c.t0)/60000));if(c.turns<2)return;S.calls=(S.calls||0)+1;save();logMin(mins);
 const tr=msgs.slice(-24).map(m=>(m.role==="user"?"Student: ":"Maya: ")+m.content).join("\n"),box=$("#callRepBox");
 $("#callRep").classList.remove("hide");box.innerHTML='<p class="mu"><span class="spin">⏳</span> Maya is preparing your call report... </p>';
 try{const r=await api("/api/ai/gen",{kind:"callsum",level:S.cefr,transcript:tr,minutes:mins,mission:mm});if(mm)msRecord(mm,+r.score);const fx=(r.fixes||[]).filter(f=>f&&f.better),ws=(r.words||[]).filter(w=>w&&w.w);
  box.innerHTML=`<div class="row" style="margin-bottom:8px"><b>📞 Call Report • ${fmt(mins*60)}</b><button class="btn ghost sm" id="crX" style="flex:0">✕</button></div><div class="card"><h1>${esc(r.score)}<small class="mu">/100</small></h1><div class="meter"><i style="width:${Math.min(100,+r.score||0)}%"></i></div><p>${esc(r.summary)}</p><p class="mu">Practice estimate • transcript-based</p></div>`+
  ((r.strengths||[]).length?`<div class="card ok"><b>💪 Strengths</b>${r.strengths.map(x=>`<p>• ${esc(x)}</p>`).join("")}</div>`:"")+
  (fx.length?`<div class="card"><b>✏️ Fix these</b>${fx.map((f,i)=>`<p class="bad">${esc(f.said)}</p><p style="color:#34D399">✓ ${esc(f.better)} <button class="btn ghost sm" data-fs="${i}">🔊</button></p>`).join("")}</div>`:"")+
  (ws.length?`<div class="card"><b>📚 New words</b>${ws.map(w=>`<span class="pill">${esc(w.w)} — ${esc(w.bn)}</span>`).join("")}</div>`:"")+
  `<div class="card nat"><b>🎯 Next</b><p>${esc(r.next)}</p><p class="mu">${esc(r.bn)}</p></div><div class="row"><button class="btn" id="crSave">💾 Save to notebook & vocab</button><button class="btn ghost" id="crClose">Close</button></div>`;
  $$("#callRepBox [data-fs]").forEach(b=>b.onclick=()=>speakOnly(fx[+b.dataset.fs].better));
  const close=()=>$("#callRep").classList.add("hide");$("#crX").onclick=close;$("#crClose").onclick=close;
  $("#crSave").onclick=()=>{fx.forEach(f=>S.mistakes.push({o:f.said,c:f.better,bn:""}));ws.forEach(w=>{if(!deck().some(c=>c.w.toLowerCase()===String(w.w).toLowerCase()))S.vocab.push({w:String(w.w),ph:"",bn:String(w.bn||""),ex:"",due:0,iv:0})});save();sync();toast(t("saved"));close()}}catch(e){$("#callRep").classList.add("hide")}}
$("#callRep").onclick=e=>{if(e.target.id==="callRep")e.target.classList.add("hide")};

// ================= v4: Serial Learning Path =================
S.path=S.path||{};S.calls=S.calls||0;S.sp=S.sp||{ok:0,n:0};
const UNITS=[];Object.keys(COURSES).forEach(l=>COURSES[l].forEach((tp,i)=>UNITS.push({k:l+"-"+i,l,i,tp})));
const STEPS=["l","q","s","w"],pst=u=>S.path[u.k]||{},pdone=u=>STEPS.every(k=>pst(u)[k]);
const punlock=ix=>ix===0||LV.indexOf(UNITS[ix].l)<LV.indexOf(S.cefr)||pdone(UNITS[ix-1]);
let pthL=null,pthU=null;
function renderPath(){pthL=pthL||S.cefr;const dn=UNITS.filter(pdone).length,pc=Math.round(dn/UNITS.length*100);$("#pthPct").textContent=pc+"%";$("#pthCnt").textContent=dn+" / "+UNITS.length+" units";$("#pthBar").style.width=pc+"%";
 $("#pthLv").innerHTML=LV.map(l=>`<span class="chip ${l===pthL?"sel":""}" data-l="${l}">${l} <small>${UNITS.filter(u=>u.l===l&&pdone(u)).length}/6</small></span>`).join("");$$("#pthLv .chip").forEach(c=>c.onclick=()=>{pthL=c.dataset.l;renderPath()});
 $("#pthList").innerHTML=UNITS.map((u,ix)=>({u,ix})).filter(x=>x.u.l===pthL).map(({u,ix})=>{const lk=!punlock(ix),d=pdone(u);return`<div class="card unit ${lk?"lock":""}" data-ix="${ix}"><div style="flex:1"><b>${u.i+1}. ${esc(u.tp)}</b><div class="dots">${STEPS.map(k=>`<i class="${pst(u)[k]?"d":""}"></i>`).join("")}</div></div><span style="font-size:22px">${d?"✅":lk?"🔒":"▶"}</span></div>`}).join("");
 $$("#pthList [data-ix]").forEach(c=>c.onclick=()=>{const ix=+c.dataset.ix;if(!punlock(ix))return toast(S.lang==="bn"?"আগের ইউনিট শেষ করুন 🔒":"Finish the previous unit first 🔒");openUnit(UNITS[ix])})}
function pmark(u,k){S.path[u.k]=Object.assign({},pst(u),{[k]:1});save();sync();const b=$("#pthBox [data-st='"+k+"']");if(b)b.textContent="✅ "+b.dataset.lb;renderPath();if(pdone(u))toast("🎉 Unit complete!")}
function openUnit(u){pthU=u;const LB={l:"📘 Lesson",q:"🧠 Quiz",s:"🎙 Speak",w:"✍️ Write"};
 $("#pthBox").innerHTML=`<div class="card"><h2>${esc(u.l)} • ${esc(u.tp)}</h2><div class="stepb">${STEPS.map(k=>`<button class="btn ${pst(u)[k]?"":"ghost"}" data-st="${k}" data-lb="${LB[k]}">${pst(u)[k]?"✅ ":""}${LB[k]}</button>`).join("")}</div></div><div id="pthStep"></div>`;
 $$("#pthBox [data-st]").forEach(b=>b.onclick=()=>runStep(u,b.dataset.st));$("#pthBox").scrollIntoView({behavior:"smooth"})}
async function runStep(u,k){const el=$("#pthStep");el.innerHTML="<p class='mu'>⏳ AI...</p>";
 if(k==="l"){try{const r=await api("/api/ai/gen",{kind:"lesson",level:u.l,topic:u.tp});const ex=r.examples||[];
   el.innerHTML=`<div class="card"><h2>${esc(r.title||u.tp)}</h2><p>${esc(r.en)}</p><p class="mu">${esc(r.bn)}</p><button class="btn ghost sm" id="psPlay">🔊 ${t("listen")}</button></div>`+ex.map(x=>`<div class="card"><b>${esc(x.en)}</b><br><span class="mu">${esc(x.bn)}</span></div>`).join("")+`<p class="mu">${esc(r.tip)}</p><button class="btn" id="psOk">✅ I understood • বুঝেছি</button>`;
   $("#psPlay").onclick=()=>speakOnly(String(r.en||"")+" "+ex.map(x=>x.en).join(". "));$("#psOk").onclick=()=>{logMin(3);pmark(u,"l")}}catch(e){el.innerHTML=""}return}
 if(k==="q"){runQuiz("quiz",u.tp,"#pthStep",r=>{if(r.score>=3)pmark(u,"q");else toast("Need 3+ correct to pass • আবার চেষ্টা করুন")});return}
 if(k==="s"){let q="Tell me about: "+u.tp;try{q=(await api("/api/ai/gen",{kind:"speakq",level:u.l,topic:u.tp})).q||q}catch(e){}
  el.innerHTML=`<div class="card"><b>${esc(q)}</b><p class="mu">8+ words • ৮+ শব্দ</p></div><div class="wave" id="pthWave"></div><button class="btn" id="pthRec">🎙 Record</button><div id="pthRes"></div>`;wv("#pthWave");let p=null,t0=0;
  $("#pthRec").onclick=async()=>{if(!p){p=await record({auto:false,wave:"#pthWave"});if(!p)return;t0=Date.now();$("#pthRec").textContent="⏹ Stop";return}
   const pp=p;p=null;if(pp.rec.state==="recording")pp.rec.stop();const x=await pp.done;stopMicTracks();$("#pthRec").textContent="🎙 Record";$("#pthRes").innerHTML="<p class='mu'>⏳</p>";
   try{const tx=await transcribe(x.blob);if(!tx){$("#pthRes").innerHTML="<p class='mu'>…</p>";return}const g=await api("/api/ai/gen",{kind:"speaking",level:u.l,transcript:tx,seconds:Math.max(1,(Date.now()-t0)/1000)});logMin(2);
    $("#pthRes").innerHTML=`<div class="card"><b>${esc(g.band)}</b> <span class="mu">(estimate)</span><p>Fluency ${esc(g.fluency)} • Grammar ${esc(g.grammar)} • Vocab ${esc(g.vocabulary)}</p><p>${esc(g.feedback)}</p><p class="mu">${esc(g.bn)}</p></div>`;
    if(tx.split(/\s+/).length>=8)pmark(u,"s");else toast("Say a bit more (8+ words)")}catch(e){$("#pthRes").innerHTML=""}};return}
 if(k==="w"){let tk="Write 3-4 sentences about: "+u.tp;try{tk=(await api("/api/ai/gen",{kind:"task",level:u.l,topic:u.tp})).task||tk}catch(e){}
  el.innerHTML=`<div class="card">${esc(tk)}</div><textarea id="pwIn" rows="5"></textarea><br><br><button class="btn" id="pwGo">Check • যাচাই</button><div id="pwOut"></div>`;
  $("#pwGo").onclick=async()=>{const x=$("#pwIn").value.trim();if(x.split(/\s+/).length<8)return toast("Write 8+ words");$("#pwOut").innerHTML="<p class='mu'>⏳ AI...</p>";try{const r=await api("/api/ai/gen",{kind:"writing",level:u.l,text:x});logMin(2);$("#pwOut").innerHTML=writeHTML(r);if((+r.score||0)>=40)pmark(u,"w");else toast("Score 40+ needed • আরেকটু চেষ্টা")}catch(e){$("#pwOut").innerHTML=""}}}}

// ================= v4: Skills =================
let skTab="idiom",idCat="idioms",phSit="Airport",wrTyp="email",spW=null;
const IDC=[["idioms","Idioms"],["phrasal verbs","Phrasal verbs"],["collocations","Collocations"]],PHS=["Airport","Hotel","Restaurant","Hospital","Bank","Shopping","Taxi","Job interview","Phone call","Emergency"],WRT=[["email","Email"],["message","Message"],["CV summary","CV summary"],["essay introduction","Essay intro"],["complaint letter","Complaint"],["thank-you note","Thank-you"]];
const TW=["She sells seashells by the seashore.","Peter Piper picked a peck of pickled peppers.","How much wood would a woodchuck chuck?","Red lorry, yellow lorry.","Three free throws.","I thought a thought, but the thought I thought was not the thought I thought I thought.","Fresh fried fish, fish fresh fried.","Unique New York."];
const ERR=[["I am agree.","I agree.","'Agree' is a verb — no 'am'."],["He don't like tea.","He doesn't like tea.","He/she/it + doesn't."],["I am boring.","I am bored.","-ed = how you feel, -ing = what causes it."],["She is more taller.","She is taller.","Never 'more' + -er."],["I have 20 years old.","I am 20 years old.","Age uses 'be', not 'have'."],["Discuss about it.","Discuss it.","'Discuss' needs no preposition."],["Informations / advices","Information / advice","Uncountable nouns."],["I went to home.","I went home.","'Home' needs no 'to'."],["He is married with her.","He is married to her.","married TO."],["Open the light.","Turn on the light.","Lights are turned on/off."],["Cousin brother","cousin","'Cousin' already covers it."],["I will prepone the meeting.","I will bring the meeting forward.","'Prepone' is not standard English."]];
function skRow(el,items,cur,cb){$(el).innerHTML=items.map(i=>`<span class="chip ${i[0]===cur?"sel":""}" data-v="${esc(i[0])}">${esc(i[1])}</span>`).join("");$$(el+" .chip").forEach(c=>c.onclick=()=>cb(c.dataset.v))}
function renderSkills(){$$("#skTabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===skTab));["idiom","phrase","writer","spell","twist","err"].forEach(k=>$("#sk-"+k).classList.toggle("hide",k!==skTab));
 skRow("#idCat",IDC,idCat,v=>{idCat=v;renderSkills()});skRow("#phChips",PHS.map(x=>[x,x]),phSit,v=>{phSit=v;renderSkills();phGo()});skRow("#wrType",WRT,wrTyp,v=>{wrTyp=v;renderSkills()});
 $("#twList").innerHTML=TW.map((x,i)=>`<div class="card row" data-tw="${i}"><span>${esc(x)}</span><span>🎙</span></div>`).join("");$$("#twList [data-tw]").forEach(c=>c.onclick=()=>{shS=[TW[+c.dataset.tw]];shI=0;tlTab="shadow";go("tools");shShow()});
 $("#erList").innerHTML=ERR.map(e=>`<div class="card"><p class="bad">${esc(e[0])}</p><p style="color:#34D399">✓ ${esc(e[1])}</p><p class="mu">${esc(e[2])}</p><button class="btn ghost sm" data-es="${esc(e[1])}">🔊</button></div>`).join("");$$("#erList [data-es]").forEach(b=>b.onclick=()=>speakOnly(b.dataset.es));
 if(skTab==="spell"&&!spW)spPick()}
$$("#skTabs button").forEach(b=>b.onclick=()=>{skTab=b.dataset.t;renderSkills();if(skTab==="phrase"&&!$("#phOut").innerHTML)phGo()});
$("#idGo").onclick=async()=>{$("#idOut").innerHTML="<p class='mu'>⏳ AI...</p>";try{const r=await api("/api/ai/gen",{kind:"idioms",level:S.cefr,cat:idCat,topic:$("#idTopic").value.trim()||"daily life"});const it=(r.items||[]).filter(x=>x&&x.p);
 $("#idOut").innerHTML=it.map((x,i)=>`<div class="card"><b>${esc(x.p)}</b><p>${esc(x.def)}</p><p style="color:#22D3EE">${esc(x.bn)}</p><p class="mu">“${esc(x.ex)}”</p><div class="row"><button class="btn ghost sm" data-is="${i}">🔊</button><button class="btn sm" data-ia="${i}">＋ Vocab</button></div></div>`).join("")||"<p class='mu'>—</p>";
 $$("#idOut [data-is]").forEach(b=>b.onclick=()=>speakOnly(it[+b.dataset.is].p+". "+it[+b.dataset.is].ex));
 $$("#idOut [data-ia]").forEach(b=>b.onclick=()=>{const x=it[+b.dataset.ia];if(!deck().some(c=>c.w.toLowerCase()===x.p.toLowerCase())){S.vocab.push({w:x.p,ph:"",bn:x.bn||"",ex:x.ex||"",due:0,iv:0});save();sync()}toast(t("saved"))})}catch(e){$("#idOut").innerHTML=""}};
async function phGo(){$("#phOut").innerHTML="<p class='mu'>⏳ AI...</p>";try{const r=await api("/api/ai/gen",{kind:"phrasebook",level:S.cefr,topic:phSit});const it=(r.items||[]).filter(x=>x&&x.en);
 $("#phOut").innerHTML=it.map((x,i)=>`<div class="card row"><div><b>${esc(x.en)}</b><br><span class="mu">${esc(x.bn)}</span></div><button class="btn ghost sm" data-ps="${i}" style="flex:0">🔊</button></div>`).join("");$$("#phOut [data-ps]").forEach(b=>b.onclick=()=>speakOnly(it[+b.dataset.ps].en))}catch(e){$("#phOut").innerHTML=""}}
$("#wrGo").onclick=async()=>{const x=$("#wrIn").value.trim();if(!x)return;$("#wrOut").innerHTML="<p class='mu'>⏳ AI...</p>";try{const r=await api("/api/ai/gen",{kind:"email",type:wrTyp,level:S.cefr,text:x});logMin(1);
 $("#wrOut").innerHTML=`<div class="card ok"><div class="res">${esc(r.out)}</div><div class="row" style="margin-top:8px"><button class="btn ghost sm" id="wrCp">⧉ Copy</button><button class="btn ghost sm" id="wrSy">🔊</button></div></div><p class="mu">${esc(r.tips)}</p>`;
 $("#wrCp").onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(r.out).then(()=>toast("Copied"));$("#wrSy").onclick=()=>speakOnly(String(r.out).slice(0,800))}catch(e){$("#wrOut").innerHTML=""}};
function spPick(){const d=deck().filter(c=>/^[A-Za-z]{3,14}$/.test(c.w));const c=d[Math.floor(Math.random()*d.length)];if(!c)return;spW=c;$("#spOut").innerHTML="";$("#spIn").value="";speakOnly(c.w)}
$("#spPlay").onclick=()=>{if(!spW)spPick();else speakOnly(spW.w)};$("#spNext").onclick=spPick;
$("#spCheck").onclick=()=>{if(!spW)return spPick();const v=$("#spIn").value.trim().toLowerCase();if(!v)return;const ok=v===spW.w.toLowerCase();S.sp.n++;if(ok)S.sp.ok++;save();
 $("#spOut").innerHTML=`<div class="card ${ok?"ok":""}"><b>${ok?"✅ Correct!":"✗ "+esc(v)}</b><p>${esc(spW.w)} <span class="mu">${esc(spW.ph||"")}</span></p><p class="mu">${esc(spW.bn||"")}</p><p class="mu">Score ${S.sp.ok}/${S.sp.n}</p></div>`;if(ok&&S.sp.ok%5===0)logMin(1)};
$("#spIn").onkeydown=e=>e.key==="Enter"&&$("#spCheck").click();

// ================= v4: Badges =================
function badges(){const st=U.streak||0,les=Object.keys(S.lessons||{}).length,un=UNITS.filter(pdone).length;
 return[["🔥 3-Day Streak",st>=3],["🔥 7-Day Streak",st>=7],["🎙 First Session",S.hist.length>0],["💬 100 Sessions",S.hist.length>=100],["📚 20 Words",S.vocab.length>=20],["📞 First Live Call",(S.calls||0)>=1],["📞 10 Calls",(S.calls||0)>=10],["🗺 First Unit",un>=1],["🗺 6 Units",un>=6],["🎓 5 Lessons",les>=5],["📋 First Exam",S.exams.length>=1],["🏆 5 Exams",S.exams.length>=5],["📒 10 Mistakes Reviewed",S.mistakes.length>=10],["🔠 Spelling x10",(S.sp&&S.sp.ok||0)>=10],["🌍 Multilingual",S.lang!=="bn"&&S.lang!=="en"]]}

// ================= v4: wiring =================
NAV.length=0;[["home","🏠","home"],["path","🗺","path"],["coach","🎙️","coach"],["studio","🎛️","studio"],["grammar","✍️","grammar"],["vocab","📚","vocab"],["skills","🧩","skills"],["role","🎭","role"],["pitch","⏱","pitch"],["listen","🎧","listen"],["write","📝","write"],["academy","🎓","academy"],["exam","📋","exam"],["lab","🧪","lab"],["tools","🧰","tools"],["prog","📊","prog"]].forEach(x=>NAV.push(x));
Object.assign(SCR,{path:"s-path",skills:"s-skills"});
QUICK.push(["🗺","Path","path"],["🧩","Skills","skills"]);
trLbl();
window.addEventListener("online",()=>toast(S.lang==="bn"?"অনলাইন ✓":"Back online ✓"));
window.addEventListener("offline",()=>toast(S.lang==="bn"?"ইন্টারনেট নেই":"You are offline"));
window.addEventListener("unhandledrejection",e=>e.preventDefault());

// ================= v5: Accent Doctor + Mission Mode =================
S.acc=S.acc||{};S.ms=S.ms||{};let MSN="";
Object.assign(T,{mission:["Mission","মিশন"],accent:["Accent","অ্যাকসেন্ট"]});
NAV.push(["mission","🎯","mission"],["accent","🗣️","accent"]);
Object.assign(SCR,{mission:"s-mission",accent:"s-accent"});
QUICK.push(["🎯","Mission","mission"],["🗣","Accent","accent"]);
["mission","accent"].forEach(k=>{if(!$("#s-"+k)){const d=document.createElement("div");d.className="scr";d.id="s-"+k;document.body.appendChild(d)}});

// ---- Accent Doctor (transcript-based minimal-pair drills) ----
const ACC=[
["v_b","V ↔ B","ভ/ব",[["very","berry"],["vest","best"],["van","ban"],["vote","boat"],["vowel","bowel"]],"V: নিচের ঠোঁট উপরের দাঁতে হালকা ছুঁয়ে বাতাস ছাড়ুন, কম্পন হবে। B: দুই ঠোঁট বন্ধ করে ফাটিয়ে ছাড়ুন। “ভ”-এর মতো ঠোঁট ফোলাবেন না।"],
["w_v","W ↔ V","ওয়/ভ",[["west","vest"],["wine","vine"],["worse","verse"],["wet","vet"],["wail","veil"]],"W: দুই ঠোঁট গোল করে “উ”-র মতো শুরু করুন, দাঁত লাগবে না। V: দাঁত-ঠোঁট ছুঁতে হবে।"],
["th_t","TH ↔ T","থ/ট",[["three","tree"],["thank","tank"],["thin","tin"],["thick","tick"],["path","pat"]],"TH (think): জিভের ডগা উপরের-নিচের দাঁতের মাঝে হালকা রেখে বাতাস ছাড়ুন। জিভ দাঁতের গোড়ায় ঠেকালে “ট/ত” হয়ে যায়।"],
["th_d","TH ↔ D","দ/ড",[["they","day"],["than","dan"],["then","den"],["though","dough"]],"TH (they): জিভ দাঁতের মাঝে রেখে গলায় কম্পন দিন। জিভ ঠেকিয়ে “দ/ড” করবেন না।"],
["s_sh","S ↔ SH","স/শ",[["sip","ship"],["see","she"],["sock","shock"],["seat","sheet"],["sell","shell"]],"S: দাঁত প্রায় বন্ধ, জিভ সামনে, ফুস শব্দ। SH: ঠোঁট একটু গোল, জিভ পিছনে, ভারী ও টানা শব্দ।"],
["vow_i","Short I ↔ Long EE","ই/ঈ",[["ship","sheep"],["sit","seat"],["live","leave"],["fill","feel"],["bit","beat"]],"ship (ছোট, শিথিল “ই”) আর sheep (লম্বা, টানা “ঈ”)। লম্বা স্বরে ঠোঁট টেনে সময় দিন।"],
["vow_u","Short U ↔ Long OO","উ/ঊ",[["full","fool"],["pull","pool"],["soot","suit"],["look","luke"]],"full (ছোট “উ”) আর fool (লম্বা “ঊ”)। লম্বা স্বরে ঠোঁট গোল করে টানুন।"],
["f_p","F ↔ P","ফ/প",[["fan","pan"],["fast","past"],["fine","pine"],["fall","paul"],["fear","peer"]],"F: নিচের ঠোঁট উপরের দাঁতে ছুঁয়ে বাতাস ছাড়ুন। P: দুই ঠোঁট মিলিয়ে ফাটান। “ফ”-এর মতো ঠোঁট ফোলাবেন না।"],
["a_o","A ↔ O ↔ U","অ্যা/অ/আ",[["hat","hot"],["cat","cut"],["bag","bug"],["bad","bud"]],"a (cat) = অ্যা, মুখ চওড়া। o (hot) = অ, মুখ গোল। u (cut) = ছোট আ, মুখ শিথিল।"]];
const CLUS=["school","speak","station","small","study","sport"];
let accSel="v_b",accCur=null,accP=null,accN=0;
const accPair=id=>ACC.find(x=>x[0]===id)||ACC[0];
function accStop(){if(accP){try{accP.rec.onstop=null;if(accP.rec.state==="recording")accP.rec.stop()}catch(e){}accP=null;stopMicTracks()}}
function accStat(){return Object.entries(S.acc).map(([id,v])=>({id,ok:v.ok||0,bad:v.bad||0,c:v.c||{}})).filter(x=>x.ok+x.bad>=2&&x.bad>0).sort((a,b)=>b.bad/(b.ok+b.bad)-a.bad/(a.ok+a.bad)||b.bad-a.bad).slice(0,5)}
function renderAccent(){accStop();const el=$("#s-accent"),wk=accStat();
 el.innerHTML=`<h1>🗣️ Accent Doctor</h1><p class="mu">বাংলাভাষীদের পরিচিত উচ্চারণ ভুল ধরুন • Fix common Bengali-speaker sound mix-ups</p>`+
 `<div class="card"><b>🎯 Your top weak sounds • আপনার দুর্বল সাউন্ড</b>`+(wk.length?wk.map(x=>{const p=accPair(x.id),tc=Object.entries(x.c).sort((a,b)=>b[1]-a[1])[0];
  return`<div class="row" style="margin-top:8px"><div><b>${esc(p[1])}</b> <span class="mu">${x.bad}/${x.ok+x.bad} wrong</span>${tc?`<br><span class="mu">${esc(tc[0].split("→")[0])} → heard “${esc(tc[0].split("→")[1])}”</span>`:""}</div><button class="btn ghost sm" data-ad="${esc(x.id)}" style="flex:0">Drill</button></div>`}).join(""):`<p class="mu">ড্রিল করুন, দুর্বল সাউন্ড এখানে দেখা যাবে • Do a few drills to see your weak sounds.</p>`)+`</div>`+
 `<div class="card"><b>Pick a sound • সাউন্ড বাছুন</b><div id="accChips"></div></div><div id="accDrill"></div>`+
 `<div class="card"><b>sk / sp / st শব্দের শুরু • Initial clusters</b><p class="mu">s-এর আগে “ই/এ” যোগ করবেন না: school = স্কুল (ইসকুল নয়)। • Don't add a vowel before s.</p><div>${CLUS.map(w=>`<button class="btn ghost sm" data-cl="${w}">🔊 ${w}</button>`).join(" ")}</div></div>`+
 `<p class="mu">Transcript-based: Maya checks which word Whisper heard. It is not phoneme-level scoring. • ট্রান্সক্রিপ্ট-ভিত্তিক অনুমান।</p>`;
 skRow("#accChips",ACC.map(x=>[x[0],x[1]]),accSel,v=>{accSel=v;accCur=null;renderAccent()});
 $$("#s-accent [data-ad]").forEach(b=>b.onclick=()=>{accSel=b.dataset.ad;accCur=null;renderAccent();$("#accDrill").scrollIntoView()});
 $$("#s-accent [data-cl]").forEach(b=>b.onclick=()=>speakOnly(b.dataset.cl));
 accDraw()}
function accPick(){const p=accPair(accSel),w=p[3][Math.floor(Math.random()*p[3].length)],s=Math.round(Math.random());accCur={id:p[0],t:w[s],o:w[1-s]}}
function accDraw(){accStop();if(!accCur||accCur.id!==accSel)accPick();const p=accPair(accSel),c=accCur;
 $("#accDrill").innerHTML=`<div class="card"><b>${esc(p[1])} • ${esc(p[2])}</b><p>${esc(p[4])}</p></div><div class="card" style="text-align:center"><p class="mu">Read aloud • জোরে বলুন</p><h1>I said “${esc(c.t)}”.</h1><div class="wave" id="accWave"></div><div class="row"><button class="btn ghost" id="accHear">🔊 Listen</button><button class="btn" id="accRec">🎙 Record</button></div><br><button class="btn ghost sm" id="accNext">Next word ›</button><div id="accRes"></div></div>`;
 wv("#accWave");$("#accHear").onclick=()=>speakOnly(c.t);$("#accRec").onclick=accRec;$("#accNext").onclick=()=>{accPick();accDraw()}}
async function accRec(){const b=$("#accRec");if(!accP){accP=await record({auto:false,wave:"#accWave"});if(!accP)return;b.textContent="⏹ Stop";return}
 const p=accP;accP=null;if(p.rec.state==="recording")p.rec.stop();const x=await p.done;stopMicTracks();b.textContent="🎙 Record";
 if(x.blob.size<1500){$("#accRes").innerHTML="<p class='mu'>স্পষ্ট শোনা যায়নি, আবার বলুন • Too short, try again.</p>";return}
 $("#accRes").innerHTML="<p class='mu'>⏳</p>";
 try{const tx=await transcribe(x.blob);if(!tx||junk(tx)){$("#accRes").innerHTML="<p class='mu'>কিছু শোনা যায়নি • Nothing heard, try again.</p>";return}accEval(tx)}catch(e){$("#accRes").innerHTML=""}}
function accEval(tx){const c=accCur,tk=norm(tx),hT=tk.includes(c.t),hO=tk.includes(c.o),a=S.acc[c.id]=S.acc[c.id]||{ok:0,bad:0,c:{}};let h;
 if(hT){a.ok++;h=`<div class="card ok"><b>✅ Clear! সঠিক</b><p>Maya heard “${esc(c.t)}”.</p></div>`}
 else if(hO){a.bad++;const k=c.t+"→"+c.o;a.c[k]=(a.c[k]||0)+1;h=`<div class="card"><b>⚠ Maya heard “${esc(c.o)}” instead of “${esc(c.t)}”</b><p class="mu">টিপ উপরে দেখুন, ধীরে বলে আবার চেষ্টা করুন।</p></div>`}
 else h=`<div class="card"><b>🤔 Not clear</b><p class="mu">Maya heard: ${esc(tx)}</p><p class="mu">আবার চেষ্টা করুন। (এটা গণনায় ধরা হয়নি)</p></div>`;
 save();if(hT||hO){accN++;if(accN%5===0){logMin(1);sync()}}$("#accRes").innerHTML=h}

// ---- Mission Mode (reuses Live Call + call report) ----
const MSNS=[["visa_us","🇺🇸","F-1 Student Visa (USA)","ইউএসএ স্টুডেন্ট ভিসা ইন্টারভিউ","B1"],["visa_uk","🇬🇧","UK Student Visa","ইউকে স্টুডেন্ট ভিসা ইন্টারভিউ","B1"],["visa_ca","🇨🇦","Canada Study Permit","কানাডা স্টাডি পারমিট ইন্টারভিউ","B1"],["visa_au","🇦🇺","Australia Student Visa (GTE)","অস্ট্রেলিয়া স্টুডেন্ট ভিসা ইন্টারভিউ","B1"],
["ielts1","🎓","IELTS Speaking Part 1","আইইএলটিএস পার্ট ১","A2"],["ielts2","🎓","IELTS Part 2 (Cue Card)","আইইএলটিএস পার্ট ২","B1"],["ielts3","🎓","IELTS Part 3 (Discussion)","আইইএলটিএস পার্ট ৩","B2"],
["job_abroad","💼","Job Interview Abroad","বিদেশে চাকরির ইন্টারভিউ","B1"],["workplace","🏢","Workplace Conversation","কাজের জায়গার কথোপকথন","A2"],["bank","🏦","At the Bank","ব্যাংকে","A1"],["hospital","🏥","At the Hospital","হাসপাতালে","A1"],["airport","✈️","At the Airport","এয়ারপোর্টে","A1"]];
const MS_OPEN={visa_us:"Good morning. Please step forward. Which university will you attend, and what will you study?",visa_uk:"Good morning. Please take a seat. Tell me which course you have chosen and why you chose this university.",visa_ca:"Hello. Please come in. What program will you study in Canada, and why Canada?",visa_au:"Good morning. Please tell me about the course you plan to study in Australia and why you chose it.",
ielts1:"Good morning. My name is Maya and I will be your examiner. Can you tell me your full name, please?",ielts2:"Now I am going to give you a topic. Describe a person who has helped you a lot. You should say who this person is, how you know them, what they did, and explain why it was important. You have one to two minutes. Please begin when you are ready.",ielts3:"Let's talk about education. Why do you think some people choose to study abroad?",
job_abroad:"Thank you for coming in. Please start by telling me a little about yourself and your work experience.",workplace:"Good morning! Quick check-in before we start. What are you working on today?",bank:"Good afternoon. Welcome to the bank. How can I help you today?",hospital:"Good morning. Welcome to the clinic. What brings you in today?",airport:"Good morning. Welcome to the check-in desk. May I see your passport and ticket, please?"};
function msRecord(id,sc){const h=S.ms[id]||{};S.ms[id]={n:(h.n||0)+1,best:Math.max(h.best||0,Math.round(sc)||0)};save();sync()}
function renderMission(){$("#s-mission").innerHTML=`<div class="card hero"><h1>🎯 Mission Mode</h1><p>Maya plays the real interviewer and pushes you. You get a report at the end. • মায়া আসল ইন্টারভিউয়ারের মতো চাপ দেবে, শেষে রিপোর্ট পাবেন।</p></div><p class="mu">⚠ Practice only: not real visa or exam advice, no guarantee. • শুধু অনুশীলন, আসল ভিসা/পরীক্ষার ফলের নিশ্চয়তা নয়।</p><div id="msList"></div>`;
 $("#msList").innerHTML=MSNS.map(m=>{const h=S.ms[m[0]]||{};return`<div class="card row" data-m="${m[0]}"><div style="flex:0 0 auto;font-size:26px">${m[1]}</div><div><b>${esc(m[2])}</b><br><span class="mu">${esc(m[3])} • ${m[4]}+${h.n?` • ${h.n}× • best ${h.best}/100`:""}</span></div><span style="flex:0">🎙</span></div>`}).join("");
 $$("#msList [data-m]").forEach(c=>c.onclick=()=>startMission(c.dataset.m))}
async function startMission(id){if(V.call||V.busy)return toast("…");MSN=id;msgs=[];lines=[];$("#chatbox").innerHTML="";$("#repBox").classList.add("hide");go("coach");await startCall();if(!V.call)MSN=""}

// ---- start (kept last so every module is initialised) ----
i18n();cleanTree();go(S.done?"home":"onb");if(S.done)sync();
