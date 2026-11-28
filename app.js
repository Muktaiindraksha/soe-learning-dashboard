// ===== SOE Learning Dashboard app =====
const KEY="soe_learning_dashboard_v1";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const daySeed=()=>today().split("-").reduce((a,b)=>a*31+ +b,7);

const DEFAULT=()=>({name:"",team:"SOE Batch 10",xp:0,days:{},done:{},best:{},tasks:{},visits:Array.from({length:5},()=>({})),visitAward:[],
 subs:{},skills:{},skillLog:[],blogs:[],words:{},habit:{area:"",days:Array(30).fill(false)},canvas:{},designs:[],
 eng:{sent:0,speak:0,gram:0,writes:[]},perfect:0,badges:{},dark:false,sound:true});
let S;
try{S=Object.assign(DEFAULT(),JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){S=DEFAULT()}
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const RT={}; // runtime game states

// ---------- sound ----------
let AC;
function beep(type){
 if(!S.sound)return;
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  const seq={ok:[523,784],no:[300,220],up:[523,659,784,1046],tap:[660]}[type]||[440];
  seq.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.value=f;
   o.connect(g);g.connect(AC.destination);const t=AC.currentTime+i*.09;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.start(t);o.stop(t+.2)});
 }catch(e){}
}
function speak(text){
 if(!("speechSynthesis" in window)){toast("Sorry, voice is not supported in this browser");return}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="en-IN";u.rate=.85;speechSynthesis.speak(u);
}

// ---------- toast & confetti ----------
let tT;
function toast(m){const t=$("#toast");t.innerHTML=m;t.classList.add("show");clearTimeout(tT);tT=setTimeout(()=>t.classList.remove("show"),2600)}
function confetti(){
 const c=$("#confetti"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;
 const cols=["#7c3aed","#ec4899","#10b981","#f59e0b","#3b82f6","#ef4444"];
 const P=Array.from({length:140},()=>({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*16,vy:Math.random()*-16-4,s:Math.random()*8+4,c:pick(cols),r:Math.random()*6}));
 let f=0;(function loop(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.45;p.r+=.1;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()});
  if(++f<110)requestAnimationFrame(loop);else x.clearRect(0,0,c.width,c.height)})();
}
function modal(html){const d=document.createElement("div");d.className="modal-bg";d.innerHTML=`<div class="modal">${html}</div>`;d.onclick=e=>{if(e.target===d)d.remove()};document.body.appendChild(d);return d}
function closeModal(){document.querySelectorAll(".modal-bg").forEach(m=>m.remove())}

// ---------- XP / levels / streak / badges ----------
const levelOf=xp=>{let l=0;LEVELS.forEach((L,i)=>{if(xp>=L.xp)l=i});return l};
function award(xp,msg){
 const before=levelOf(S.xp);S.xp+=xp;S.days[today()]=(S.days[today()]||0)+xp;save();
 toast(`+${xp} XP ⭐ ${msg||""}`);beep("ok");
 const after=levelOf(S.xp);
 if(after>before){setTimeout(()=>{confetti();beep("up");modal(`<div style="text-align:center"><div style="font-size:70px" class="bounce">${LEVELS[after].e}</div><h2>Level up!</h2><p>You are now a <b>${LEVELS[after].name}</b>. Keep growing! 🌟</p><button class="btn" onclick="closeModal()">Yay! Continue</button></div>`)},600)}
 checkBadges();renderSide();
}
function streak(){
 let n=0;const d=new Date();if(!S.days[today()])d.setDate(d.getDate()-1);
 while(true){const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");if(S.days[k]){n++;d.setDate(d.getDate()-1)}else break}
 return n;
}
const allMissions=()=>PROJECTS.flatMap(p=>p.missions.map(m=>({...m,pid:p.id})));
const projPct=p=>Math.round(p.missions.filter(m=>S.done[m.id]).length/p.missions.length*100);
const spaceDone=v=>SPACE_FIELDS.every(f=>(v[f.k]||"").trim().length>0);
const BADGES=[
 {k:"first",e:"👣",n:"First Step",d:"Finish your first mission",t:()=>Object.keys(S.done).length>=1},
 {k:"five",e:"🖐️",n:"High Five",d:"Finish 5 missions",t:()=>Object.keys(S.done).length>=5},
 {k:"streak3",e:"🔥",n:"On Fire",d:"3-day learning streak",t:()=>streak()>=3},
 {k:"streak7",e:"☄️",n:"Unstoppable",d:"7-day learning streak",t:()=>streak()>=7},
 {k:"perfect",e:"💯",n:"Quiz Star",d:"Get 100% in any quiz",t:()=>S.perfect>=1},
 {k:"explorer",e:"🧭",n:"Explorer",d:"Complete all 5 space reports",t:()=>S.visits.filter(spaceDone).length>=5},
 {k:"words",e:"📚",n:"Word Wizard",d:"Learn 10 new words",t:()=>Object.keys(S.words).length>=10},
 {k:"speaker",e:"🎙️",n:"Brave Speaker",d:"5 speaking practices",t:()=>S.eng.speak>=5},
 {k:"builder",e:"🧱",n:"Sentence Builder",d:"Build 10 correct sentences",t:()=>S.eng.sent>=10},
 {k:"blog1",e:"✍️",n:"Storyteller",d:"Write your first reflection",t:()=>S.blogs.length>=1},
 {k:"blog5",e:"📰",n:"Blogger",d:"Write 5 reflections",t:()=>S.blogs.length>=5},
 {k:"skills",e:"🏅",n:"Skill Climber",d:"Log 5 skill evidences",t:()=>S.skillLog.length>=5},
 {k:"allproj",e:"🗺️",n:"Journey Starter",d:"Start all 6 projects",t:()=>PROJECTS.every(p=>p.missions.some(m=>S.done[m.id]))},
 {k:"champion",e:"🏆",n:"Project Champion",d:"Finish one full project",t:()=>PROJECTS.some(p=>projPct(p)===100)},
 {k:"xp1000",e:"💎",n:"1000 XP Club",d:"Earn 1000 XP",t:()=>S.xp>=1000}
];
function checkBadges(){
 BADGES.forEach(b=>{if(!S.badges[b.k]&&b.t()){S.badges[b.k]=today();save();
  setTimeout(()=>{confetti();beep("up");modal(`<div style="text-align:center"><div style="font-size:70px" class="bounce">${b.e}</div><h2>New badge: ${b.n}!</h2><p class="muted">${b.d}</p><button class="btn" onclick="closeModal()">Awesome!</button></div>`)},900)}});
}
function completeMission(id,xp,label){
 if(!S.done[id]){S.done[id]=today();save();award(xp,label||"Mission complete!");confetti()}
 else award(5,"Practice bonus");
}

// ---------- router ----------
const NAV=[["home","🏠","Home"],["projects","🗺️","My Projects"],["skills","🏅","Skill Builder"],["english","🗣️","English Lab"],["blog","✍️","Reflection Blog"],["badges","🏆","Badges & Profile"]];
function go(h){location.hash=h}
window.addEventListener("hashchange",()=>{render();window.scrollTo(0,0)});
function route(){const h=location.hash.slice(1)||"home";return h.split("/")}

function renderSide(){
 const r=route()[0],L=levelOf(S.xp);
 $("#side").innerHTML=`
 <div class="brand"><div class="logo">🌱</div><div><b>SOE Learning Dashboard</b><small>Created by ${esc(S.team||"SOE Team")}</small></div></div>
 ${NAV.map(([k,i,n])=>`<button class="nav ${r===k||(k==="projects"&&(r==="project"||r==="mission"))?"active":""}" onclick="go('${k}');closeSide()"><span class="ic">${i}</span>${n}</button>`).join("")}
 <div class="foot"><div class="row between"><span>${LEVELS[L].e} ${LEVELS[L].name}</span><b>${S.xp} XP</b></div>
 <div class="row" style="margin-top:10px"><button class="btn ghost sm" onclick="toggleDark()">${S.dark?"☀️ Light":"🌙 Dark"}</button><button class="btn ghost sm" onclick="toggleSound()">${S.sound?"🔊":"🔇"}</button></div></div>`;
}
function openSide(){$("#side").classList.add("open");$("#overlay").classList.add("open")}
function closeSide(){$("#side").classList.remove("open");$("#overlay").classList.remove("open")}
function toggleDark(){S.dark=!S.dark;save();document.body.classList.toggle("dark",S.dark);renderSide()}
function toggleSound(){S.sound=!S.sound;save();renderSide()}

function topbar(title,sub){
 return `<div class="topbar"><button class="iconbtn menu-btn" onclick="openSide()">☰</button>
 <div class="hello"><h1>${title}</h1>${sub?`<p>${sub}</p>`:""}</div>
 <span class="chip">🔥 ${streak()} day${streak()===1?"":"s"}</span><span class="chip">⭐ ${S.xp} XP</span></div>`;
}

function render(){
 renderSide();
 const [r,a,b]=route();
 const v={home:vHome,projects:vProjects,project:()=>vProject(a),mission:()=>vMission(a,b),skills:vSkills,english:vEnglish,blog:vBlog,badges:vBadges}[r]||vHome;
 $("#main").innerHTML=`<div class="fadein">${v()}</div>`;
 afterRender();
}
let afterHooks=[];
function afterRender(){afterHooks.forEach(f=>f());afterHooks=[]}

// ---------- HOME ----------
function vHome(){
 const L=levelOf(S.xp),next=LEVELS[L+1],pct=next?Math.round((S.xp-LEVELS[L].xp)/(next.xp-LEVELS[L].xp)*100):100;
 const ms=allMissions(),doneN=ms.filter(m=>S.done[m.id]).length;
 const todo=ms.filter(m=>!S.done[m.id]);const todays=todo.length?todo[daySeed()%Math.min(todo.length,4)]:pick(ms);
 const tp=PROJECTS.find(p=>p.id===todays.pid);
 const w=WORDS[daySeed()%WORDS.length];
 const wk=[];const d=new Date();d.setDate(d.getDate()-6);
 for(let i=0;i<7;i++){const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");wk.push([["S","M","T","W","T","F","S"][d.getDay()],!!S.days[k]]);d.setDate(d.getDate()+1)}
 const hr=new Date().getHours(),greet=hr<12?"Good morning":hr<17?"Good afternoon":"Good evening";
 return topbar(`${greet}, ${esc(S.name||"Learner")}! 👋`,"Let's learn, explore and grow today.")+`
 <div class="grid g2">
  <div class="card hero">
   <div class="row between"><div><div class="muted small">YOUR LEVEL</div><h2 style="font-size:30px">${LEVELS[L].e} ${LEVELS[L].name}</h2></div><div style="font-size:54px" class="bounce">${LEVELS[L].e}</div></div>
   <div class="bar" style="margin:10px 0 6px"><i style="width:${pct}%"></i></div>
   <div class="muted small">${next?`${next.xp-S.xp} XP more to become ${next.e} ${next.name}`:"You reached the top level! 🎉"}</div>
   <div class="muted small" style="margin:16px 0 6px">THIS WEEK</div>
   <div class="week">${wk.map(([n,on])=>`<div class="day ${on?"on":""}">${n}<br>${on?"🔥":"·"}</div>`).join("")}</div>
  </div>
  <div class="card">
   <div class="row between"><h3>🎯 Today's Mission</h3><span class="tag">${tp.emoji} Project ${tp.num}</span></div>
   <div class="mission" style="margin:10px 0" onclick="go('mission/${todays.pid}/${todays.id}')"><div class="mi">${todays.icon}</div><div class="mt"><b>${todays.title}</b><span class="muted small">${tp.title} · +${todays.xp} XP</span></div><span>▶</span></div>
   <p class="muted small" style="margin:12px 0 8px">Feeling lucky? Spin for a surprise mission! 🎡</p>
   <div class="row"><button class="btn" onclick="spinWheel()">🎡 Spin the Wheel</button><button class="btn ghost" onclick="go('english')">🗣️ Quick English</button></div>
  </div>
 </div>
 <div class="grid g4" style="margin-top:18px">
  ${[["⭐",S.xp,"Total XP","#fef3c7"],["🔥",streak(),"Day streak","#fee2e2"],["✅",`${doneN}/${ms.length}`,"Missions done","#d1fae5"],["🏆",Object.keys(S.badges).length,"Badges","#ede9fe"]].map(([e,n,l,c])=>`<div class="card stat"><div class="ico" style="background:${c}">${e}</div><div><div class="big">${n}</div><div class="muted small">${l}</div></div></div>`).join("")}
 </div>
 <h2 style="margin:26px 0 12px">🗺️ My SOE Journey</h2>
 <div class="grid g3">${PROJECTS.map(projectCard).join("")}</div>
 <div class="grid g3" style="margin-top:18px">
  <div class="card"><h3>📖 Word of the Day</h3><h2 style="color:var(--p);font-size:30px">${w[0]} <button class="iconbtn" style="width:36px;height:36px" onclick="speak(${jsArg(w[0]+'. '+w[2])})">🔊</button></h2><p><b>Meaning:</b> ${w[1]}</p><p class="muted">"${w[2]}"</p></div>
  <div class="card"><h3>✍️ Quick Reflection</h3><p class="muted">How was your learning today? Write 2 lines.</p><textarea id="quickRef" placeholder="Today I learned..."></textarea><button class="btn sm" style="margin-top:8px" onclick="quickReflect()">Save to my blog</button></div>
  <div class="card" style="background:linear-gradient(135deg,#fef3c7,#fce7f3);color:#1e1b4b"><h3>💬 Thought for today</h3><p style="font-size:20px;font-weight:800">${QUOTES[daySeed()%QUOTES.length]}</p><p class="small" style="opacity:.7">Come back every day to keep your 🔥 streak!</p></div>
 </div>`;
}
function projectCard(p){
 const pct=projPct(p);const n=p.missions.filter(m=>S.done[m.id]).length;
 return `<div class="card pcard" onclick="go('project/${p.id}')"><div class="band" style="background:${p.color}"></div>
 <div class="row between" style="margin-top:6px"><div class="em">${p.emoji}</div><div class="ring" style="--v:${pct};--c:${p.color}"><span>${pct}%</span></div></div>
 <div class="muted small" style="font-weight:800">PROJECT ${p.num}</div><h3>${p.title}</h3><p class="muted small" style="margin:0 0 10px">${p.sub}</p>
 <span class="tag ${pct===100?"done":""}">${pct===100?"✅ Completed":`${n}/${p.missions.length} missions`}</span></div>`;
}
function spinWheel(){
 const ms=allMissions().filter(m=>!S.done[m.id]);const pool=ms.length?ms:allMissions();
 const choice=pick(pool);const cols=PROJECTS.map(p=>p.color);
 const grad=cols.map((c,i)=>`${c} ${i*60}deg ${(i+1)*60}deg`).join(",");
 const md=modal(`<div style="text-align:center"><h2>🎡 Spin the Wheel</h2><div class="wheel-wrap"><div class="wheel" id="wheel" style="background:conic-gradient(${grad})"></div></div><div id="spinRes" class="muted">Spinning...</div></div>`);
 const idx=PROJECTS.findIndex(p=>p.id===choice.pid);
 setTimeout(()=>{$("#wheel").style.transform=`rotate(${360*5+(360-idx*60-30)}deg)`},50);beep("tap");
 setTimeout(()=>{const p=PROJECTS[idx];beep("ok");$("#spinRes").innerHTML=`<p>${p.emoji} <b>${p.title}</b></p><div class="mission" onclick="closeModal();go('mission/${p.id}/${choice.id}')"><div class="mi">${choice.icon}</div><div class="mt" style="text-align:left"><b>${choice.title}</b><span class="small muted">+${choice.xp} XP</span></div>▶</div>`},3100);
}
function quickReflect(){
 const t=$("#quickRef").value.trim();if(t.length<5){toast("Write a little more ✍️");return}
 S.blogs.unshift({id:Date.now(),title:"Quick reflection",proj:"",mood:"🙂",body:{learn:t},tags:"daily",date:today()});save();award(10,"Reflection saved");render();
}

// ---------- PROJECTS ----------
function vProjects(){
 return topbar("🗺️ My Projects","6 projects. One exciting journey. Click a project to start.")+`<div class="grid g3">${PROJECTS.map(projectCard).join("")}</div>`;
}
function vProject(id){
 const p=PROJECTS.find(x=>x.id===id);if(!p)return vProjects();
 const pct=projPct(p),subs=S.subs[id]||[];
 return topbar(`${p.emoji} Project ${p.num}: ${p.title}`,p.sub)+`
 <button class="btn ghost sm" onclick="go('projects')">← All projects</button>
 <div class="grid g2" style="margin-top:14px">
  <div class="card" style="border-top:6px solid ${p.color}"><h3>🤔 Why this project?</h3><p>${p.why}</p>
   <h3 style="margin-top:14px">🎯 What will I do?</h3><ul style="margin:0;padding-left:20px">${p.goals.map(g=>`<li>${g}</li>`).join("")}</ul></div>
  <div class="card"><div class="row"><div class="ring" style="--v:${pct};--c:${p.color};width:90px;height:90px"><span style="width:72px;height:72px;font-size:18px">${pct}%</span></div><div><h3>My progress</h3><p class="muted" style="margin:0">${p.missions.filter(m=>S.done[m.id]).length} of ${p.missions.length} missions done</p></div></div>
   <p class="muted small" style="margin-top:14px">Tip: Do missions in order. Play games again any time for practice XP. 🎮</p>
   ${subs.length?`<h4 style="margin-top:10px">📤 My submissions (${subs.length})</h4>${subs.slice(0,3).map(s=>`<div class="small" style="padding:8px;border:1px solid var(--border);border-radius:10px;margin:6px 0"><b>${s.date}</b> — ${esc(s.text.slice(0,90))}${s.text.length>90?"…":""} ${s.link?`<a href="${esc(s.link)}" target="_blank" rel="noopener">🔗 link</a>`:""}</div>`).join("")}`:""}
   <button class="btn sm" style="margin-top:8px" onclick="newBlogFor('${p.id}')">✍️ Write a reflection for this project</button>
  </div>
 </div>
 <h2 style="margin:24px 0 12px">🚩 Missions</h2>
 <div class="grid" style="gap:10px">${p.missions.map((m,i)=>`<div class="mission ${S.done[m.id]?"isdone":""}" onclick="go('mission/${p.id}/${m.id}')"><div class="mi">${S.done[m.id]?"✅":m.icon}</div><div class="mt"><b>${i+1}. ${m.title}</b><span class="muted small">${typeLabel(m.type)} · +${m.xp} XP</span></div>${S.done[m.id]?'<span class="tag done">Done</span>':'<span class="tag">Start ▶</span>'}</div>`).join("")}</div>`;
}
const typeLabel=t=>({learn:"📖 Learn cards",quiz:"❓ Quiz game",sort:"🧩 Sorting game",tasks:"✅ Real-world tasks",submit:"📤 Project submission",visits:"📍 Field work tracker",neuron:"⚡ Brain game",prompt:"🧱 Builder game",design:"🎨 Design studio",habit:"📅 Habit tracker",canvas:"🧠 Idea canvas"}[t]||t);

function vMission(pid,mid){
 const p=PROJECTS.find(x=>x.id===pid),m=p&&p.missions.find(x=>x.id===mid);if(!m)return vProjects();
 const i=p.missions.indexOf(m),nx=p.missions[i+1];
 const body={learn:mLearn,quiz:mQuiz,sort:mSort,tasks:mTasks,submit:mSubmit,visits:mVisits,neuron:mNeuron,prompt:mPrompt,design:mDesign,habit:mHabit,canvas:mCanvas}[m.type](m,p);
 return topbar(`${m.icon} ${m.title}`,`${p.emoji} Project ${p.num}: ${p.title} · ${typeLabel(m.type)} · +${m.xp} XP`)+`
 <div class="row between" style="margin-bottom:14px"><button class="btn ghost sm" onclick="go('project/${p.id}')">← Back to project</button>
 ${S.done[m.id]?'<span class="tag done">✅ Completed</span>':""}
 ${nx?`<button class="btn ghost sm" onclick="go('mission/${p.id}/${nx.id}')">Next mission →</button>`:""}</div>
 <div class="card">${body}</div>`;
}

// learn cards
function mLearn(m){
 RT[m.id]=RT[m.id]||new Set();const seen=RT[m.id];
 return `<p class="muted">Tap each card to flip it and read. 👆</p>
 <div class="grid g4">${m.cards.map((c,i)=>`<div class="flip ${seen.has(i)?"on":""}" onclick="flipCard('${m.id}',${i},this)"><div class="in"><div class="f"><div class="e">${c.e}</div><b>${c.front}</b><span class="small" style="opacity:.6;margin-top:6px">tap to flip</span></div><div class="bk"><div>${c.back}<br><button class="btn ghost sm" style="margin-top:8px" onclick="event.stopPropagation();speak(${jsArg(c.back)})">🔊 Listen</button></div></div></div></div>`).join("")}</div>
 <div class="row" style="margin-top:18px"><button class="btn green" id="gotit" ${seen.size<m.cards.length?"disabled":""} onclick="learnDone('${m.id}')">✅ I understood! (${seen.size}/${m.cards.length})</button></div>`;
}
function flipCard(id,i,el){el.classList.toggle("on");RT[id].add(i);beep("tap");const m=findM(id);const b=$("#gotit");b.disabled=RT[id].size<m.cards.length;b.textContent=`✅ I understood! (${RT[id].size}/${m.cards.length})`}
function learnDone(id){const m=findM(id);completeMission(id,m.xp,"Big ideas learned");render()}
const findM=id=>allMissions().find(m=>m.id===id);

// quiz engine (used by projects + grammar)
function newQuiz(key,qs){RT[key]={order:shuffle(qs.map((q,i)=>i)).slice(0,Math.min(qs.length,8)),opt:{},i:0,score:0,ans:null};return RT[key]}
function quizHTML(key,qs,onEnd){
 const R=RT[key]||newQuiz(key,qs);
 if(R.i>=R.order.length){
  const pct=Math.round(R.score/R.order.length*100);
  return `<div style="text-align:center;padding:10px"><div style="font-size:64px">${pct===100?"🏆":pct>=60?"🎉":"💪"}</div><h2>You got ${R.score} / ${R.order.length}</h2>
  <p class="muted">${pct===100?"Perfect score! You are a star!":pct>=60?"Great job! You passed this mission.":"Good try! Play again — every try makes your brain stronger."}</p>
  <div class="row" style="justify-content:center"><button class="btn" onclick="RT['${key}']=null;render()">🔁 Play again (new order)</button></div></div>`;
 }
 const qi=R.order[R.i],q=qs[qi];R.opt[qi]=R.opt[qi]||shuffle(q.o.map((o,i)=>i));
 return `<div class="row between"><span class="tag">Question ${R.i+1} of ${R.order.length}</span><span class="tag done">Score: ${R.score}</span></div>
 <div class="bar" style="margin:10px 0"><i style="width:${R.i/R.order.length*100}%"></i></div>
 <h3 style="font-size:20px;margin-top:14px">${q.q} <button class="iconbtn" style="width:34px;height:34px;font-size:15px" onclick="speak(this.parentElement.textContent)">🔊</button></h3>
 ${R.opt[qi].map(oi=>{let cls="";if(R.ans!==null){if(oi===q.a)cls="right";else if(oi===R.ans)cls="wrong"}
  return `<button class="opt ${cls}" ${R.ans!==null?"disabled":""} onclick="answer('${key}',${oi})">${q.o[oi]}</button>`}).join("")}
 ${R.ans!==null?`<div class="feedback ${R.ans===q.a?"ok":"no"}">${R.ans===q.a?"✅ Correct! ":"💡 Not quite. "}${q.why||""}</div>
 <button class="btn" style="margin-top:12px" onclick="nextQ('${key}')">${R.i+1<R.order.length?"Next question →":"See my result 🎯"}</button>`:""}`;
}
const QUIZ_SRC={};
function answer(key,oi){const R=RT[key],qs=QUIZ_SRC[key],q=qs[R.order[R.i]];R.ans=oi;if(oi===q.a){R.score++;beep("ok")}else beep("no");render()}
function nextQ(key){const R=RT[key];R.i++;R.ans=null;
 if(R.i>=R.order.length){const pct=R.score/R.order.length;
  if(pct===1)S.perfect++;
  if(key==="grammar"){S.eng.gram++;save();award(Math.max(5,R.score*3),"Grammar practice")}
  else{const m=findM(key);S.best[key]=Math.max(S.best[key]||0,Math.round(pct*100));save();
   if(pct>=.6)completeMission(key,m.xp,"Quiz passed!");else{save();toast("Score 60% or more to complete. Try again! 💪")}}
  if(pct===1)confetti();
 }
 render();
}
function mQuiz(m){QUIZ_SRC[m.id]=m.qs;return quizHTML(m.id,m.qs)}

// sort game
function mSort(m){
 let R=RT[m.id];if(!R){R=RT[m.id]={pool:shuffle(m.items.map((x,i)=>i)),placed:{},sel:null,checked:false}}
 const it=i=>{const [t,b]=m.items[i];let cls=R.sel===i?"sel":"";if(R.checked&&R.placed[i]!==undefined)cls=R.placed[i]===b?"right":"wrong";
  return `<div class="item ${cls}" draggable="true" ondragstart="event.dataTransfer.setData('t','${i}')" onclick="event.stopPropagation();sortSel('${m.id}',${i})">${t}</div>`};
 const score=Object.entries(R.placed).filter(([i,b])=>m.items[i][1]===b).length;
 return `<p class="muted">Tap a card, then tap the right box. (On computer you can also drag.) 🖱️</p>
 <div class="pool" ondragover="event.preventDefault()" ondrop="sortDrop(event,'${m.id}',null)" onclick="sortTo('${m.id}',null)">${R.pool.filter(i=>R.placed[i]===undefined).map(it).join("")||'<span class="muted">All cards placed! Now press Check ✅</span>'}</div>
 <div class="grid g2" style="margin-top:14px">${m.buckets.map((b,bi)=>`<div class="bucket" ondragover="event.preventDefault();this.classList.add('over')" ondragleave="this.classList.remove('over')" ondrop="sortDrop(event,'${m.id}',${bi})" onclick="sortTo('${m.id}',${bi})"><h4>${b}</h4>${R.pool.filter(i=>R.placed[i]===bi).map(it).join("")}</div>`).join("")}</div>
 <div class="row" style="margin-top:14px">
  ${R.checked?`<div class="feedback ${score===m.items.length?"ok":"no"}" style="margin:0">${score===m.items.length?"🎉 All correct!":`You got ${score}/${m.items.length}. Red cards are in the wrong box.`}</div><button class="btn" onclick="RT['${m.id}']=null;render()">🔁 Play again</button>`
  :`<button class="btn" ${Object.keys(R.placed).length<m.items.length?"disabled":""} onclick="sortCheck('${m.id}')">✅ Check</button><button class="btn ghost" onclick="RT['${m.id}']=null;render()">Shuffle</button>`}
 </div>`;
}
function sortSel(id,i){const R=RT[id];if(R.checked)return;if(R.placed[i]!==undefined&&R.sel===null){delete R.placed[i];render();return}R.sel=R.sel===i?null:i;beep("tap");render()}
function sortTo(id,b){const R=RT[id];if(R.sel===null||R.checked)return;if(b===null)delete R.placed[R.sel];else R.placed[R.sel]=b;R.sel=null;beep("tap");render()}
function sortDrop(e,id,b){e.preventDefault();e.stopPropagation();const R=RT[id];if(R.checked)return;const i=+e.dataTransfer.getData("t");if(b===null)delete R.placed[i];else R.placed[i]=b;R.sel=null;render()}
function sortCheck(id){const R=RT[id],m=findM(id);R.checked=true;const score=Object.entries(R.placed).filter(([i,b])=>m.items[i][1]===b).length;
 if(score/m.items.length>=.7){beep("ok");completeMission(id,m.xp,"Sorting champion!")}else{beep("no");toast("Get 70% right to complete. Try again! 💪")}render()}

// tasks
function mTasks(m){
 const st=S.tasks[m.id]||[];const n=m.tasks.filter((t,i)=>st[i]).length;
 return `<p class="muted">These are real actions to do in the real world. Tick each one after you do it. 🌍</p>
 <div class="bar" style="margin:10px 0"><i style="width:${n/m.tasks.length*100}%"></i></div><b>${n}/${m.tasks.length} done</b>
 ${m.tasks.map((t,i)=>`<div class="check ${st[i]?"on":""}" onclick="toggleTask('${m.id}',${i})"><div class="box">${st[i]?"✓":""}</div><div class="lbl">${t}</div></div>`).join("")}`;
}
function toggleTask(id,i){const m=findM(id);const st=S.tasks[id]=S.tasks[id]||[];st[i]=!st[i];save();
 if(st[i]){beep("ok");if(m.tasks.every((t,j)=>st[j]))completeMission(id,m.xp,"All tasks done!");else toast("Nice! Keep going ✅")}render()}

// submissions
function mSubmit(m,p){
 const subs=S.subs[p.id]||[];
 return `<p>${m.prompt}</p>
 <div class="field"><label>✍️ My work</label><textarea id="subText" style="min-height:140px" placeholder="Write here in simple words. It's okay to make mistakes!"></textarea></div>
 <div class="field"><label>🔗 Link (optional)</label><input id="subLink" placeholder="https://docs.google.com/..."></div>
 <button class="btn" onclick="submitWork('${m.id}','${p.id}')">📤 Submit my work</button>
 ${subs.length?`<h3 style="margin-top:22px">My past submissions</h3>${subs.map((s,i)=>`<div class="card" style="margin:10px 0;box-shadow:none"><div class="row between"><b>📅 ${s.date}</b><button class="btn ghost sm" onclick="delSub('${p.id}',${i})">🗑️</button></div><p style="white-space:pre-wrap">${esc(s.text)}</p>${s.link?`<a href="${esc(s.link)}" target="_blank" rel="noopener">🔗 ${esc(s.link)}</a>`:""}</div>`).join("")}`:""}`;
}
function submitWork(id,pid){const t=$("#subText").value.trim(),l=$("#subLink").value.trim();if(t.length<20){toast("Please write at least 20 characters ✍️");return}
 if(l&&!/^https?:\/\//.test(l)){toast("Link should start with https://");return}
 (S.subs[pid]=S.subs[pid]||[]).unshift({text:t,link:l,date:today()});save();completeMission(id,findM(id).xp,"Work submitted!");render()}
function delSub(pid,i){if(!confirm("Delete this submission?"))return;S.subs[pid].splice(i,1);save();render()}

// visits tracker
function mVisits(m){
 const cur=RT.visitTab||0,v=S.visits[cur];const doneN=S.visits.filter(spaceDone).length;
 return `<p>Visit, volunteer, or connect online with <b>5 different learning spaces</b> that teach in new or future-ready ways. Fill your report for each space. Your work saves automatically. 💾</p>
 <div class="bar" style="margin:10px 0"><i style="width:${doneN/5*100}%"></i></div><b>${doneN}/5 spaces completed</b>
 <div class="space-tabs" style="margin-top:12px">${S.visits.map((s,i)=>{const f=SPACE_FIELDS.filter(x=>(s[x.k]||"").trim()).length;return `<button class="space-tab ${i===cur?"active":""}" onclick="RT.visitTab=${i};render()">${spaceDone(s)?"✅":"📍"} Space ${i+1}<br><span class="small muted">${esc((s.name||"Not started").slice(0,16))}</span><br><span class="small">${f}/${SPACE_FIELDS.length}</span></button>`}).join("")}</div>
 ${SPACE_FIELDS.map(f=>`<div class="field"><label>${f.l}</label><div class="hint">${f.h}</div>${f.t==="input"?`<input value="${esc(v[f.k]||"")}" oninput="visitIn(${cur},'${f.k}',this.value)">`:`<textarea oninput="visitIn(${cur},'${f.k}',this.value)">${esc(v[f.k]||"")}</textarea>`}</div>`).join("")}
 <div class="row"><button class="btn" onclick="visitSave(${cur})">💾 Save Space ${cur+1}</button><button class="btn ghost" onclick="visitToBlog(${cur})">✍️ Turn into blog post</button>${cur<4?`<button class="btn ghost" onclick="RT.visitTab=${cur+1};render()">Next space →</button>`:""}</div>`;
}
function visitIn(i,k,val){S.visits[i][k]=val;save()}
function visitSave(i){
 const v=S.visits[i];
 if(spaceDone(v)){if(!S.visitAward[i]){S.visitAward[i]=1;save();award(20,`Space ${i+1} report complete!`);confetti()}else toast("Saved 💾")}
 else toast(`Saved 💾 Fill all ${SPACE_FIELDS.length} parts to complete this space.`);
 if(S.visits.filter(spaceDone).length===5)completeMission("p1m6",findM("p1m6").xp,"All 5 spaces explored!");
 render();
}
function visitToBlog(i){const v=S.visits[i];if(!v.name){toast("Add the space name first");return}
 RT.blogDraft={title:`My visit to ${v.name}`,proj:"p1",mood:"🤩",body:{did:v.obs||"",learn:(v.aha||"")+(v.sci?"\n"+v.sci:""),hard:"",next:v.role||""},tags:"exploration, visit"};go("blog")}

// neuron game
function mNeuron(m){
 let R=RT[m.id];if(!R)R=RT[m.id]={order:shuffle(NEURON_ROUNDS.map((x,i)=>i)),i:0,links:[],ans:null,optOrder:{}};
 const nodes=[[60,120],[160,50],[170,190],[280,110],[380,40],[390,190],[500,120],[600,60],[610,190],[700,120]];
 const pairs=[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6],[6,7],[6,8],[7,9],[8,9],[1,4],[2,5]];
 const svg=`<svg class="neuro" viewBox="0 0 760 240" preserveAspectRatio="xMidYMid meet">${pairs.map((pr,k)=>{const on=R.links.includes(k);const [a,b]=[nodes[pr[0]],nodes[pr[1]]];return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke-width="${on?6:1}" opacity="${on?1:.15}"/>`}).join("")}${nodes.map(n=>`<circle cx="${n[0]}" cy="${n[1]}" r="${10}"/>`).join("")}</svg>`;
 const head=`<p class="muted">Every right answer builds a new <b>neuron connection</b> in the brain. ⚡ Build a strong brain network!</p>${svg}<div class="row between" style="margin:10px 0"><span class="tag">Connections: ${R.links.length}/${pairs.length}</span><span class="tag">Round ${Math.min(R.i+1,R.order.length)}/${R.order.length}</span></div>`;
 if(R.i>=R.order.length){const ok=R.links.length;return head+`<div style="text-align:center"><h2>${ok>=8?"🧠⚡ Super strong brain!":"🧠 Good brain work!"}</h2><p>You built ${ok} connections. Remember: <b>practice + sleep + curiosity + safety = strong learning.</b></p><button class="btn" onclick="RT['${m.id}']=null;render()">🔁 Play again</button></div>`}
 const q=NEURON_ROUNDS[R.order[R.i]];
 return head+`<h3 style="font-size:20px">${q.q}</h3><div class="grid g2">${q.o.map((o,oi)=>{let cls="";if(R.ans!==null){if(oi===q.a)cls="right";else if(oi===R.ans)cls="wrong"}return `<button class="opt ${cls}" ${R.ans!==null?"disabled":""} onclick="neuroAns('${m.id}',${oi})">${o}</button>`}).join("")}</div>
 ${R.ans!==null?`<button class="btn" style="margin-top:8px" onclick="neuroNext('${m.id}')">Next →</button>`:""}`;
}
function neuroAns(id,oi){const R=RT[id],q=NEURON_ROUNDS[R.order[R.i]];R.ans=oi;
 if(oi===q.a){beep("ok");const free=[...Array(14).keys()].filter(k=>!R.links.includes(k));if(free.length)R.links.push(free[0]);if(free.length>4&&Math.random()>.5)R.links.push(free[1])}else beep("no");render()}
function neuroNext(id){const R=RT[id];R.i++;R.ans=null;if(R.i>=R.order.length){if(R.links.length>=7)completeMission(id,findM(id).xp,"Brain network built!");else toast("Build 7+ connections to complete. Try again! ⚡")}render()}

// prompt builder
function mPrompt(m){
 let R=RT[m.id];if(!R){R=RT[m.id]={sel:{},ord:{},checked:false};Object.keys(PROMPT_PARTS).forEach(k=>R.ord[k]=shuffle([0,1,2]))}
 const keys=Object.keys(PROMPT_PARTS);const prompt=keys.map(k=>R.sel[k]!==undefined?PROMPT_PARTS[k].o[R.sel[k]][0]:`<span class="muted">[${k}]</span>`).join(". ")+".";
 const score=keys.reduce((s,k)=>s+(R.sel[k]!==undefined?PROMPT_PARTS[k].o[R.sel[k]][1]:0),0);
 return `<p>Build the <b>best prompt</b> for AI. Pick one block from each row. A great prompt has Role + Task + Context + Format. 🧱</p>
 ${keys.map(k=>`<h4 style="margin-top:14px">${PROMPT_PARTS[k].l}</h4><div class="row">${R.ord[k].map(oi=>{const [t,s]=PROMPT_PARTS[k].o[oi];let st=R.sel[k]===oi?"border-color:var(--p);background:rgba(124,58,237,.1)":"";if(R.checked&&R.sel[k]===oi)st=s===2?"border-color:var(--g);background:rgba(16,185,129,.12)":"border-color:var(--y);background:rgba(245,158,11,.12)";return `<button class="opt" style="width:auto;flex:1;min-width:200px;margin:4px 0;${st}" onclick="promptSel('${m.id}','${k}',${oi})">${t}</button>`}).join("")}</div>`).join("")}
 <div class="card" style="margin-top:16px;background:var(--bg);box-shadow:none"><b>🤖 My prompt:</b><p style="font-size:17px;margin:6px 0 0">${prompt}</p></div>
 <div class="row" style="margin-top:12px"><button class="btn" ${Object.keys(R.sel).length<4?"disabled":""} onclick="promptCheck('${m.id}')">⚡ Test my prompt</button><button class="btn ghost" onclick="RT['${m.id}']=null;render()">🔁 New round</button>${Object.keys(R.sel).length===4?`<button class="btn ghost" onclick="copyText(document.querySelector('.card p').innerText)">📋 Copy prompt</button>`:""}</div>
 ${R.checked?`<div class="meter"><div class="row between"><span>Prompt power</span><span>${score}/8</span></div><div class="bar"><i style="width:${score/8*100}%"></i></div></div><div class="feedback ${score===8?"ok":"no"}">${score===8?"🎉 Perfect prompt! AI will give a clear, useful answer.":"💡 Yellow blocks are weak. Choose blocks with more detail and try again!"}</div>`:""}`;
}
function promptSel(id,k,oi){const R=RT[id];R.sel[k]=oi;R.checked=false;beep("tap");render()}
function promptCheck(id){const R=RT[id];R.checked=true;const s=Object.keys(PROMPT_PARTS).reduce((a,k)=>a+PROMPT_PARTS[k].o[R.sel[k]][1],0);if(s===8)completeMission(id,findM(id).xp,"Prompt master!");else beep("no");render()}
function copyText(t){navigator.clipboard?.writeText(t).then(()=>toast("Copied! 📋"),()=>toast("Could not copy"));}

// design studio
function mDesign(m){
 let R=RT[m.id];if(!R){R=RT[m.id]={brief:pick(DESIGN_BRIEFS),sel:{},ord:{}};Object.keys(DESIGN_PARTS).forEach(k=>R.ord[k]=shuffle([0,1,2,3]))}
 const keys=Object.keys(DESIGN_PARTS);const meters=[["🤩 Curiosity","hook"],["🙌 Active learners","doit"],["💭 Deep thinking","reflect"],["🌍 Real-life use","apply"]];
 const total=keys.reduce((s,k)=>s+(R.sel[k]!==undefined?DESIGN_PARTS[k].o[R.sel[k]][1]:0),0);
 return `<div class="card hero" style="margin-bottom:14px"><div class="muted small">YOUR DESIGN BRIEF</div><h3 style="font-size:20px">📋 ${R.brief}</h3><button class="btn white sm" onclick="RT['${m.id}'].brief=pick(DESIGN_BRIEFS);render()">🔀 Switch brief</button></div>
 <div class="grid g2"><div>${keys.map(k=>`<h4 style="margin-top:12px">${DESIGN_PARTS[k].l}</h4>${R.ord[k].map(oi=>{const [t]=DESIGN_PARTS[k].o[oi];return `<button class="opt" style="margin:5px 0;${R.sel[k]===oi?"border-color:var(--p);background:rgba(124,58,237,.1)":""}" onclick="designSel('${m.id}','${k}',${oi})">${t}</button>`}).join("")}`).join("")}</div>
 <div><div class="card" style="position:sticky;top:10px"><h3>📊 Live Activity Meters</h3>
 ${meters.map(([n,k])=>{const v=R.sel[k]!==undefined?DESIGN_PARTS[k].o[R.sel[k]][1]:0;const note=R.sel[k]!==undefined?DESIGN_PARTS[k].o[R.sel[k]][2]:"Pick an option";return `<div class="meter"><div class="row between"><span>${n}</span><span class="small muted">${note}</span></div><div class="bar"><i style="width:${v/3*100}%;${v<2?"background:linear-gradient(90deg,#f59e0b,#fbbf24)":""}"></i></div></div>`}).join("")}
 <h2 style="margin-top:14px">Score: ${total}/12 ${total>=11?"🌟":total>=8?"👍":""}</h2>
 <p class="muted small">${total>=11?"Amazing! Learners will be curious, active and use it in real life.":"Tip: Choose options where learners DO, TALK and APPLY."}</p>
 <button class="btn" ${Object.keys(R.sel).length<4?"disabled":""} onclick="designSave('${m.id}')">💾 Save my activity plan</button></div></div></div>
 ${S.designs.length?`<h3 style="margin-top:20px">📁 My saved plans (${S.designs.length})</h3>${S.designs.slice(0,5).map(d=>`<div class="card" style="box-shadow:none;margin:8px 0"><b>${esc(d.brief)}</b> <span class="tag">${d.score}/12</span><div class="small muted">🎣 ${esc(d.hook)} → 🙌 ${esc(d.doit)} → 💭 ${esc(d.reflect)} → 🌍 ${esc(d.apply)}</div></div>`).join("")}`:""}`;
}
function designSel(id,k,oi){RT[id].sel[k]=oi;beep("tap");render()}
function designSave(id){const R=RT[id];const keys=Object.keys(DESIGN_PARTS);const d={brief:R.brief,date:today(),score:0};keys.forEach(k=>{const o=DESIGN_PARTS[k].o[R.sel[k]];d[k]=o[0];d.score+=o[1]});
 S.designs.unshift(d);save();if(d.score>=10)completeMission(id,findM(id).xp,"Great activity design!");else toast("Saved! Score 10+ to complete the mission 🎨");RT[id]=null;render()}

// habit tracker
function mHabit(m){
 const h=S.habit,n=h.days.filter(Boolean).length;
 return `<div class="field"><label>🎯 My area of interest</label><input value="${esc(h.area)}" placeholder="e.g. Drawing, Coding, Football, Teaching, Music" oninput="S.habit.area=this.value;save()"></div>
 <p class="muted">Practise for at least 20 minutes and tick the day. Can you do all 30 days? 🔥</p>
 <div class="row between"><b>${n}/30 days practised</b><span class="tag">${n>=30?"🏆 Master habit!":n>=21?"🔥 Habit formed!":n>=7?"🌿 1 week strong!":"🌱 Just started"}</span></div>
 <div class="bar" style="margin:10px 0 16px"><i style="width:${n/30*100}%"></i></div>
 <div class="habit">${h.days.map((d,i)=>`<button class="${d?"on":""}" onclick="habitTog(${i})">${d?"✓":i+1}</button>`).join("")}</div>`;
}
function habitTog(i){if(!S.habit.area.trim()){toast("First write your area of interest 🎯");return}S.habit.days[i]=!S.habit.days[i];save();
 if(S.habit.days[i]){const n=S.habit.days.filter(Boolean).length;if(n===30)completeMission("p5m2",findM("p5m2").xp,"30-day master!");else award(5,`Day ${i+1} practice`)}render()}

// idea canvas
function mCanvas(m){
 const c=S.canvas;const n=CANVAS_FIELDS.filter(f=>(c[f.k]||"").trim()).length;
 return `<p>Think like a changemaker! Fill your idea canvas for a small business or social project. 💡</p><div class="bar" style="margin:10px 0"><i style="width:${n/6*100}%"></i></div>
 <div class="grid g3">${CANVAS_FIELDS.map(f=>`<div class="card" style="box-shadow:none"><label style="font-weight:800">${f.l}</label><div class="small muted" style="margin-bottom:6px">${f.h}</div><textarea oninput="S.canvas['${f.k}']=this.value;save()">${esc(c[f.k]||"")}</textarea></div>`).join("")}</div>
 <div class="row" style="margin-top:14px"><button class="btn" onclick="canvasSave()">💾 Save canvas</button><button class="btn ghost" onclick="canvasPitch()">🎤 Make my 1-minute pitch</button></div>`;
}
function canvasSave(){if(CANVAS_FIELDS.every(f=>(S.canvas[f.k]||"").trim()))completeMission("p6m3",findM("p6m3").xp,"Idea canvas ready!");else toast("Saved 💾 Fill all 6 boxes to complete");render()}
function canvasPitch(){const c=S.canvas;const t=`Hello! I am ${S.name||"___"}. I noticed a problem: ${c.problem||"___"}. This affects ${c.who||"___"}. My idea is: ${c.idea||"___"}. My first step this week is: ${c.first||"___"}. ${c.team?"I will work with "+c.team+". ":""}I will know it worked when ${c.success||"___"}. Thank you!`;
 modal(`<h2>🎤 My 1-minute pitch</h2><p style="white-space:pre-wrap">${esc(t)}</p><div class="row"><button class="btn" onclick="speak(${jsArg(t)})">🔊 Listen</button><button class="btn ghost" onclick="copyText(${jsArg(t)})">📋 Copy</button><button class="btn ghost" onclick="closeModal()">Close</button></div>`)}

const jsArg=s=>esc(JSON.stringify(String(s)));

// ---------- SKILLS ----------
function radar(){
 const N=SKILLS.length,cx=160,cy=150,R=110;const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/N;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]};
 const rings=[.25,.5,.75,1].map(f=>`<polygon points="${SKILLS.map((s,i)=>pt(i,R*f).join(",")).join(" ")}" fill="none" stroke="var(--border)"/>`).join("");
 const poly=SKILLS.map((s,i)=>pt(i,R*Math.max(.03,(S.skills[s.k]||0)/15)).join(",")).join(" ");
 return `<svg class="radar" viewBox="0 0 320 300" style="width:100%;max-width:380px;display:block;margin:auto">${rings}${SKILLS.map((s,i)=>{const [x,y]=pt(i,R);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--border)"/>`}).join("")}
 <polygon points="${poly}" fill="rgba(124,58,237,.3)" stroke="#7c3aed" stroke-width="3"/>
 ${SKILLS.map((s,i)=>{const [x,y]=pt(i,R+24);return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${s.e} ${s.n.split(" ")[0]}</text>`}).join("")}</svg>`;
}
const stageOf=v=>SKILL_STAGES.find(s=>v<=s.to).n;
function vSkills(){
 const avg=(SKILLS.reduce((a,s)=>a+(S.skills[s.k]||0),0)/SKILLS.length).toFixed(1);
 return topbar("🏅 Skill Builder","Build the 8 essential skills. Climb the steps from 0 to 15!")+`
 <div class="grid g2"><div class="card"><h3>🕸️ My Skills Map</h3>${radar()}<p class="muted small" style="text-align:center">Average step: <b>${avg}</b> / 15</p></div>
 <div class="card"><h3>📝 Log my skill evidence</h3><p class="muted small">When you use a skill in real life, write it here. Example: "I listened to a farmer and wrote 5 notes" → Listening. (+10 XP)</p>
  <div class="field"><select id="evSkill">${SKILLS.map(s=>`<option value="${s.k}">${s.e} ${s.n}</option>`).join("")}</select></div>
  <div class="field"><textarea id="evText" placeholder="Today I used this skill when..."></textarea></div>
  <button class="btn" onclick="logEvidence()">➕ Add evidence</button>
  <div style="max-height:220px;overflow:auto;margin-top:12px">${S.skillLog.slice(0,20).map(l=>{const s=SKILLS.find(x=>x.k===l.k);return `<div class="small" style="padding:8px;border-left:4px solid ${s.c};margin:6px 0;background:var(--bg);border-radius:8px"><b>${s.e} ${s.n}</b> · ${l.date}<br>${esc(l.text)}</div>`}).join("")||'<p class="muted small">No evidence yet. Add your first one!</p>'}</div></div></div>
 <h2 style="margin:24px 0 12px">🪜 Rate your steps</h2><p class="muted" style="margin-top:-6px">Tap a block to set your level. Be honest — it's for your own growth. 🌱 (0–3 Beginner · 4–7 Growing · 8–11 Strong · 12–15 Expert)</p>
 <div class="grid g2">${SKILLS.map(s=>{const v=S.skills[s.k]||0;const ev=S.skillLog.filter(l=>l.k===s.k).length;return `<div class="skill" style="--c:${s.c}"><div class="row between"><b style="font-size:17px">${s.e} ${s.n}</b><span class="tag" style="background:${s.c}22;color:${s.c}">Step ${v} · ${stageOf(v)}</span></div><div class="small muted">${s.d}</div>
 <div class="steps">${Array.from({length:15},(_,i)=>`<i class="${i<v?"on":""}" title="Step ${i+1}" onclick="setSkill('${s.k}',${i+1})"></i>`).join("")}</div><div class="small muted">📎 ${ev} evidence${ev===1?"":"s"} logged</div></div>`}).join("")}</div>`;
}
function setSkill(k,v){const old=S.skills[k]||0;S.skills[k]=(old===v?v-1:v);save();if(S.skills[k]>old)award(3,"Skill step up!");else render();render()}
function logEvidence(){const k=$("#evSkill").value,t=$("#evText").value.trim();if(t.length<10){toast("Write a bit more ✍️");return}S.skillLog.unshift({k,text:t,date:today()});save();award(10,"Evidence logged");render()}

// ---------- ENGLISH LAB ----------
const ENG_TABS=[["words","📚 Word Cards"],["build","🧱 Sentence Builder"],["speak","🎙️ Speak & Listen"],["grammar","✏️ Grammar Fix"],["write","📝 Daily Writing"]];
function vEnglish(){
 const t=RT.engTab||"words";
 return topbar("🗣️ English Lab","Practise a little every day. Mistakes are welcome here! 😊")+`
 <div class="grid g4" style="margin-bottom:16px">${[["📚",Object.keys(S.words).length+"/"+WORDS.length,"Words learned"],["🧱",S.eng.sent,"Sentences built"],["🎙️",S.eng.speak,"Speaking practices"],["📝",S.eng.writes.length,"Writings"]].map(([e,n,l])=>`<div class="card stat"><div class="ico" style="background:rgba(124,58,237,.1)">${e}</div><div><div class="big">${n}</div><div class="muted small">${l}</div></div></div>`).join("")}</div>
 <div class="tabs">${ENG_TABS.map(([k,n])=>`<button class="tab ${t===k?"active":""}" onclick="RT.engTab='${k}';render()">${n}</button>`).join("")}</div>
 <div class="card">${({words:eWords,build:eBuild,speak:eSpeak,grammar:eGrammar,write:eWrite})[t]()}</div>`;
}
function eWords(){
 if(!RT.wOrder){RT.wOrder=shuffle(WORDS.map((w,i)=>i));RT.wi=0;RT.wFlip=false}
 const w=WORDS[RT.wOrder[RT.wi]],known=!!S.words[w[0]];
 return `<div style="max-width:520px;margin:auto;text-align:center">
 <div class="row between"><span class="tag">Card ${RT.wi+1} / ${WORDS.length}</span>${known?'<span class="tag done">✅ I know this</span>':""}</div>
 <div class="flip ${RT.wFlip?"on":""}" style="height:230px;margin:14px 0" onclick="RT.wFlip=!RT.wFlip;this.classList.toggle('on');beep('tap')"><div class="in">
  <div class="f"><div class="e">📖</div><h2 style="font-size:36px">${w[0]}</h2><span class="small" style="opacity:.6">tap to see meaning</span></div>
  <div class="bk"><div><h3>${w[0]}</h3><p><b>Meaning:</b> ${w[1]}</p><p class="muted">"${w[2]}"</p></div></div></div></div>
 <div class="row" style="justify-content:center"><button class="btn ghost" onclick="wordNav(-1)">← Prev</button><button class="btn ghost" onclick="speak(${jsArg(w[0]+". "+w[2])})">🔊 Listen</button>
 <button class="btn green" onclick="wordKnow(${jsArg(w[0])})">${known?"✅ Known":"👍 I know it"}</button><button class="btn ghost" onclick="wordNav(1)">Next →</button></div>
 <p class="muted small" style="margin-top:14px">Challenge: Use this word in a sentence today! 💬</p></div>`;
}
function wordNav(d){RT.wi=(RT.wi+d+WORDS.length)%WORDS.length;RT.wFlip=false;render()}
function wordKnow(w){if(!S.words[w]){S.words[w]=today();save();award(5,"New word learned")}wordNav(1)}
function eBuild(){
 if(!RT.sb){const s=pick(SENTENCES);RT.sb={s,words:shuffle(s.split(" ").map((w,i)=>({w,i}))),ans:[],res:null}}
 const R=RT.sb;
 return `<p class="muted">Tap the words in the right order to make a correct sentence. 🧱</p>
 <div class="answer-line">${R.ans.map((x,k)=>`<span class="word" style="background:rgba(124,58,237,.1);border-color:var(--p)" onclick="sbRemove(${k})">${esc(x.w)}</span>`).join("")||'<span class="muted">Your sentence will appear here…</span>'}</div>
 <div>${R.words.filter(x=>!R.ans.includes(x)).map(x=>`<span class="word" onclick="sbAdd(${x.i})">${esc(x.w)}</span>`).join("")}</div>
 ${R.res!==null?`<div class="feedback ${R.res?"ok":"no"}">${R.res?"🎉 Correct! ":"💡 Not yet. Correct sentence: "}<b>${esc(R.s)}.</b></div>`:""}
 <div class="row" style="margin-top:14px"><button class="btn" ${R.ans.length<R.words.length||R.res!==null?"disabled":""} onclick="sbCheck()">✅ Check</button><button class="btn ghost" onclick="speak(${jsArg(R.s)})">🔊 Hint: listen</button><button class="btn ghost" onclick="RT.sb=null;render()">➡️ New sentence</button></div>`;
}
function sbAdd(i){const R=RT.sb;R.ans.push(R.words.find(x=>x.i===i));beep("tap");render()}
function sbRemove(k){RT.sb.ans.splice(k,1);render()}
function sbCheck(){const R=RT.sb;R.res=R.ans.map(x=>x.w).join(" ")===R.s;if(R.res){S.eng.sent++;save();award(10,"Sentence built!")}else beep("no");render()}
function eSpeak(){
 if(RT.spI===undefined)RT.spI=Math.floor(Math.random()*SPEAK_LINES.length);
 const line=SPEAK_LINES[RT.spI];const sup=!!(window.SpeechRecognition||window.webkitSpeechRecognition);
 return `<p class="muted">Step 1: Listen 🔊. Step 2: Press the mic 🎙️ and read the sentence aloud. See how clear you are!</p>
 <div class="card" style="background:var(--bg);box-shadow:none;text-align:center"><h2 style="font-size:24px;line-height:1.4">"${esc(line)}"</h2></div>
 <div class="row" style="margin-top:14px;justify-content:center"><button class="btn ghost" onclick="speak(${jsArg(line)})">🔊 Listen</button>
 ${sup?`<button class="btn" id="micBtn" onclick="startMic()">🎙️ Speak now</button>`:`<button class="btn" onclick="selfSpeak()">✅ I said it 3 times aloud</button>`}
 <button class="btn ghost" onclick="RT.spI=(RT.spI+1)%SPEAK_LINES.length;RT.spRes=null;render()">➡️ Next sentence</button></div>
 ${!sup?'<p class="small muted" style="text-align:center">Tip: Open in Google Chrome to use the microphone checker.</p>':""}
 <div id="spRes">${RT.spRes||""}</div>`;
}
function selfSpeak(){S.eng.speak++;save();award(8,"Brave speaker!");render()}
function startMic(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const rec=new SR();rec.lang="en-IN";rec.interimResults=false;
 const b=$("#micBtn");b.textContent="👂 Listening...";b.disabled=true;
 rec.onresult=e=>{const said=e.results[0][0].transcript;const norm=s=>s.toLowerCase().replace(/[^a-z\s]/g,"").split(/\s+/).filter(Boolean);
  const target=norm(SPEAK_LINES[RT.spI]),got=norm(said);const hit=target.filter(w=>got.includes(w)).length;const pct=Math.round(hit/target.length*100);
  RT.spRes=`<div class="feedback ${pct>=70?"ok":"no"}" style="text-align:center">You said: "${esc(said)}"<br><span style="font-size:28px">${pct}% match ${pct>=90?"🌟":pct>=70?"👏":"💪"}</span><br>${pct>=70?"Great speaking!":"Try again slowly and clearly."}</div>`;
  if(pct>=70){S.eng.speak++;save();award(10,"Great speaking!")}else beep("no");render()};
 rec.onerror=e=>{RT.spRes=`<div class="feedback no">Mic problem: ${esc(e.error)}. Please allow microphone access and try again.</div>`;render()};
 rec.onend=()=>{if(b){b.textContent="🎙️ Speak now";b.disabled=false}};
 try{rec.start()}catch(e){toast("Could not start mic")}
}
function eGrammar(){QUIZ_SRC.grammar=GRAMMAR;return `<p class="muted">Find the correct English. Each round has new questions in a new order. ✏️</p>`+quizHTML("grammar",GRAMMAR)}
function eWrite(){
 if(RT.wp===undefined)RT.wp=daySeed()%WRITE_PROMPTS.length;
 return `<div class="row between"><h3>📝 ${WRITE_PROMPTS[RT.wp]}</h3><button class="btn ghost sm" onclick="RT.wp=(RT.wp+1)%WRITE_PROMPTS.length;render()">🔀 New topic</button></div>
 <textarea id="wText" style="min-height:160px" placeholder="Start writing here..." oninput="writeCheck()"></textarea>
 <div id="wCheck" class="small" style="margin:8px 0"></div>
 <div class="row"><button class="btn" onclick="writeSave(false)">💾 Save writing</button><button class="btn ghost" onclick="writeSave(true)">✍️ Save + add to blog</button></div>
 ${S.eng.writes.length?`<h4 style="margin-top:18px">My writings</h4>${S.eng.writes.slice(0,5).map(w=>`<div class="small" style="padding:10px;background:var(--bg);border-radius:10px;margin:6px 0"><b>${w.date} · ${esc(w.p)}</b><br>${esc(w.t)}</div>`).join("")}`:""}`;
}
function writeCheck(){const t=$("#wText").value;const words=t.trim().split(/\s+/).filter(Boolean).length;const sents=t.split(/[.!?]+/).filter(s=>s.trim()).length;
 const cap=t.split(/[.!?]\s*/).filter(s=>s.trim()).every(s=>/^[A-Z0-9"']/.test(s.trim()));const stop=/[.!?]\s*$/.test(t.trim());
 $("#wCheck").innerHTML=`📏 ${words} words · ${sents} sentences · ${cap?"✅":"⚠️"} Capital letter at start · ${stop?"✅":"⚠️"} Full stop at end`}
function writeSave(toBlog){const t=$("#wText").value.trim();if(t.split(/\s+/).length<8){toast("Write at least 8 words ✍️");return}
 const p=WRITE_PROMPTS[RT.wp];S.eng.writes.unshift({p,t,date:today()});
 if(toBlog)S.blogs.unshift({id:Date.now(),title:p,proj:"",mood:"🙂",body:{learn:t},tags:"english",date:today()});
 save();award(15,"Writing saved");render()}

// ---------- BLOG ----------
function newBlogFor(pid){RT.blogDraft={proj:pid};go("blog")}
function vBlog(){
 const d=RT.blogDraft||{};const filter=RT.blogFilter||"all";const edit=RT.blogEdit;
 const list=S.blogs.filter(b=>filter==="all"||b.proj===filter);
 return topbar("✍️ Reflection Blog","Write your journey: what you did, learned, and felt. Share it to stay connected!")+`
 <div class="grid g2" style="align-items:start">
 <div class="card"><h3>${edit?"✏️ Edit reflection":"🆕 New reflection"}</h3>
  <div class="field"><label>Title</label><input id="bTitle" value="${esc(d.title||"")}" placeholder="e.g. My first visit to a Makerspace"></div>
  <div class="field"><label>Project</label><select id="bProj"><option value="">General / Daily</option>${PROJECTS.map(p=>`<option value="${p.id}" ${d.proj===p.id?"selected":""}>${p.emoji} ${p.title}</option>`).join("")}</select></div>
  <div class="field"><label>How do I feel?</label><div class="row" id="moods">${MOODS.map(m=>`<button class="mood ${(d.mood||"🙂")===m?"on":""}" onclick="pickMood(this)">${m}</button>`).join("")}</div></div>
  ${BLOG_PROMPTS.map(p=>`<div class="field"><label>${p.l}</label><textarea id="b_${p.k}" style="min-height:64px">${esc((d.body||{})[p.k]||"")}</textarea></div>`).join("")}
  <div class="field"><label>Tags</label><input id="bTags" value="${esc(d.tags||"")}" placeholder="visit, AI, teamwork"></div>
  <div class="row"><button class="btn" onclick="saveBlog()">${edit?"💾 Update":"📢 Publish to my blog"}</button>${edit||d.title?`<button class="btn ghost" onclick="RT.blogDraft=null;RT.blogEdit=null;render()">Cancel</button>`:""}</div></div>
 <div><div class="tabs"><button class="tab ${filter==="all"?"active":""}" onclick="RT.blogFilter='all';render()">All (${S.blogs.length})</button>${PROJECTS.map(p=>`<button class="tab ${filter===p.id?"active":""}" onclick="RT.blogFilter='${p.id}';render()">${p.emoji} ${p.num}</button>`).join("")}</div>
 ${list.length?list.map(b=>{const p=PROJECTS.find(x=>x.id===b.proj);return `<div class="card post" style="margin-bottom:12px;border-left-color:${p?p.color:"var(--p)"}"><div class="row between"><h3 style="margin:0">${b.mood} ${esc(b.title)}</h3></div><div class="meta">📅 ${b.date}${p?` · ${p.emoji} ${p.title}`:""}${b.tags?` · 🏷️ ${esc(b.tags)}`:""}</div>
  ${BLOG_PROMPTS.filter(q=>(b.body||{})[q.k]).map(q=>`<p style="margin:8px 0;white-space:pre-wrap"><b>${q.l}</b><br>${esc(b.body[q.k])}</p>`).join("")}
  <div class="row"><button class="btn sm" onclick="sharePost(${b.id})">🔗 Copy for LinkedIn</button><button class="btn ghost sm" onclick="editBlog(${b.id})">✏️ Edit</button><button class="btn ghost sm" onclick="delBlog(${b.id})">🗑️</button></div></div>`}).join("")
 :`<div class="card empty"><div class="e">📝</div><p>No reflections yet. Write your first one — your story matters!</p></div>`}</div></div>`;
}
function pickMood(el){document.querySelectorAll("#moods .mood").forEach(m=>m.classList.remove("on"));el.classList.add("on")}
function saveBlog(){
 const title=$("#bTitle").value.trim();const body={};BLOG_PROMPTS.forEach(p=>body[p.k]=$("#b_"+p.k).value.trim());
 if(!title){toast("Please add a title");return}if(!Object.values(body).some(v=>v.length>=10)){toast("Write at least one answer (10+ letters) ✍️");return}
 const post={title,proj:$("#bProj").value,mood:(document.querySelector("#moods .on")||{}).textContent||"🙂",body,tags:$("#bTags").value.trim()};
 if(RT.blogEdit){Object.assign(S.blogs.find(b=>b.id===RT.blogEdit),post);save();toast("Updated ✅")}
 else{S.blogs.unshift({id:Date.now(),date:today(),...post});save();award(20,"Reflection published!")}
 RT.blogDraft=null;RT.blogEdit=null;render();
}
function editBlog(id){const b=S.blogs.find(x=>x.id===id);RT.blogDraft=JSON.parse(JSON.stringify(b));RT.blogEdit=id;render();window.scrollTo(0,0)}
function delBlog(id){if(!confirm("Delete this reflection?"))return;S.blogs=S.blogs.filter(b=>b.id!==id);save();render()}
function sharePost(id){const b=S.blogs.find(x=>x.id===id);const p=PROJECTS.find(x=>x.id===b.proj);
 const txt=`${b.mood} ${b.title}\n\n`+BLOG_PROMPTS.filter(q=>b.body[q.k]).map(q=>`${q.l}\n${b.body[q.k]}`).join("\n\n")+`\n\n#SchoolOfEducation #LearningJourney${p?" #"+p.title.replace(/[^A-Za-z]/g,""):""}`;
 copyText(txt);}

// ---------- BADGES & PROFILE ----------
function vBadges(){
 const L=levelOf(S.xp);
 return topbar("🏆 Badges & Profile","Collect badges as you learn and grow.")+`
 <div class="grid g2"><div class="card hero"><div class="row"><div style="font-size:64px">${LEVELS[L].e}</div><div><h2>${esc(S.name||"Learner")}</h2><div class="muted">${esc(S.team)} · ${LEVELS[L].name} · ${S.xp} XP</div></div></div>
  <div class="muted small" style="margin-top:14px">LEVEL ROAD</div><div class="row" style="margin-top:6px">${LEVELS.map((l,i)=>`<span title="${l.name} (${l.xp} XP)" style="font-size:28px;${i>L?"opacity:.35;filter:grayscale(1)":""}">${l.e}</span>`).join("<span>→</span>")}</div></div>
 <div class="card"><h3>⚙️ My profile</h3>
  <div class="field"><label>My name</label><input id="pName" value="${esc(S.name)}"></div>
  <div class="field"><label>Created by (team name)</label><input id="pTeam" value="${esc(S.team)}"></div>
  <div class="row"><button class="btn" onclick="S.name=$('#pName').value.trim();S.team=$('#pTeam').value.trim()||'SOE Team';save();toast('Profile saved ✅');render()">💾 Save</button>
  <button class="btn ghost" onclick="exportData()">⬇️ Backup my progress</button><label class="btn ghost" style="cursor:pointer">⬆️ Restore<input type="file" accept=".json" style="display:none" onchange="importData(this)"></label>
  <button class="btn ghost" onclick="resetAll()">♻️ Reset</button></div>
  <p class="small muted">Your progress is saved in this browser. Use Backup to move it to another phone or computer.</p></div></div>
 <h2 style="margin:24px 0 12px">🎖️ My badges (${Object.keys(S.badges).length}/${BADGES.length})</h2>
 <div class="grid g4">${BADGES.map(b=>`<div class="badge ${S.badges[b.k]?"got":""}"><div class="e">${b.e}</div><b>${b.n}</b><div class="small muted">${b.d}</div>${S.badges[b.k]?`<div class="small" style="color:var(--y);font-weight:800">Earned ${S.badges[b.k]}</div>`:""}</div>`).join("")}</div>`;
}
function exportData(){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:"application/json"}));a.download=`soe-progress-${(S.name||"learner").replace(/\s+/g,"-")}-${today()}.json`;a.click()}
function importData(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{S=Object.assign(DEFAULT(),JSON.parse(r.result));save();document.body.classList.toggle("dark",S.dark);toast("Progress restored ✅");render()}catch(e){toast("This file is not valid")}};r.readAsText(f)}
function resetAll(){if(!confirm("This will delete ALL your progress. Are you sure?"))return;localStorage.removeItem(KEY);location.hash="";location.reload()}

// ---------- onboarding & init ----------
function onboard(){
 modal(`<div style="text-align:center"><div style="font-size:64px" class="bounce">🌱</div><h2>Welcome to the SOE Learning Dashboard!</h2>
 <p class="muted">Your journey of exploring, creating, reflecting and growing starts here. Every day, do a little — and watch yourself grow! 🌳</p>
 <div class="field" style="text-align:left"><label>What is your name?</label><input id="obName" placeholder="Type your name"></div>
 <div class="field" style="text-align:left"><label>Team / Batch name</label><input id="obTeam" value="${esc(S.team)}"></div>
 <button class="btn" style="width:100%" onclick="finishOnboard()">🚀 Start my journey</button></div>`);
 setTimeout(()=>$("#obName")&&$("#obName").focus(),100);
}
function finishOnboard(){const n=$("#obName").value.trim();if(!n){toast("Please type your name 😊");return}S.name=n;S.team=$("#obTeam").value.trim()||"SOE Batch 10";save();closeModal();award(10,"Welcome bonus!");render()}

document.body.classList.toggle("dark",S.dark);
render();
if(!S.name)onboard();
