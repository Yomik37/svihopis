// ===================== ŠVIHOPIS – verze 3 =====================

// ---------- ULOŽENÍ (nic se nemaže, nová pole se jen doplní) ----------
let S = {rek:{}, miss:{}, stat:{}, rec:{}, days:{}, ms:{}, exams:[], seen:false, sound:true};
try{
  const x = JSON.parse(localStorage.getItem("svihopis"));
  if(x) S = Object.assign(S, x);
}catch(e){}
["rek","miss","stat","rec","days","ms","daily"].forEach(k=>{ if(!S[k]) S[k]={}; });
if(!Array.isArray(S.exams)) S.exams=[];
if(S.sound===undefined) S.sound=true;
function save(){ try{ localStorage.setItem("svihopis", JSON.stringify(S)); }catch(e){} }

// ---------- POMOCNÉ ----------
const $ = id => document.getElementById(id);
function show(id){ document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("on", s.id===id)); window.scrollTo(0,0); }
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function md(s){ return esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"); }
function norm(s){ return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }
function bare(w){ return w.replace(/[,.!?;:„“"]/g,""); }
function toast(t){ const e=$("toast"); e.textContent=t; e.classList.add("on"); setTimeout(()=>e.classList.remove("on"),1600); }
function plural(n,a,b,c){ return n===1?a:(n>=2&&n<=4?b:c); }
function vet(n){ return plural(n,"věta","věty","vět"); }
function dny(n){ return plural(n,"den","dny","dní"); }
function odpovedi(n){ return plural(n,"odpověď","odpovědi","odpovědí"); }
function markWord(html, word, rep){
  const re = new RegExp("(^|[^\\p{L}])("+word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![\\p{L}])","u");
  return html.replace(re, (m,a)=>a+rep);
}
function dayKey(d){ d=d||new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function stat(key, ok){
  const s=S.stat[key]||[0,0]; s[1]++; if(ok) s[0]++; S.stat[key]=s;
  const r=S.rec[key]||[]; r.push(ok?1:0); if(r.length>20) r.shift(); S.rec[key]=r;
  const mode=key.split(":")[0], k=dayKey(), d=S.days[k]||{n:0,ok:0,m:{}};
  d.n++; if(ok) d.ok++; d.m[mode]=(d.m[mode]||0)+1; S.days[k]=d;
}
function missOf(mode){ return S.miss[mode] || (S.miss[mode]={}); }
function markResult(mode, id, ok){
  const m = missOf(mode);
  if(!ok){ m[id]=0; }
  else if(id in m){ m[id]++; if(m[id]>=2) delete m[id]; }
  save();
}
function pickRound(mode, pool, n){
  const missIds = shuffle(Object.keys(missOf(mode)).map(Number).filter(i=>pool.includes(i))).slice(0, Math.ceil(n/2));
  const rest = shuffle(pool.filter(i=>!missIds.includes(i)));
  return shuffle(missIds.concat(rest.slice(0, n-missIds.length)));
}

// ---------- REŽIMY ----------
const KOR_IDS = PRAVOPIS.map((it,i)=>it[1]?-1:i).filter(i=>i>=0);   // chybné věty = korektura
function sprText(s, html){ return s.replace(/\{([^|]+)\|([^}]+)\}/, html); }
const MODES = {
  pravopis:{name:"Pravopis", kind:"swipe", data:PRAVOPIS, tema:PRAV_TEMA, n:10,
    truth:it=>!!it[1], q:()=>"", text:it=>esc(it[0]), L:"← Chyba", R:"Dobře →", tL:"CHYBA", tR:"DOBŘE",
    hint:"Švihni doprava, když je věta dobře. Doleva, když v ní je chyba.", card:it=>["pravopis", it[6]||PRAV_KARTA[it[5]]]},
  rozbor:{name:"Větný rozbor", kind:"swipe", data:ROZBOR, tema:ROZ_TEMA, n:10,
    truth:it=>!!it[2], q:it=>it[1], text:it=>md(it[0]), L:"← Ne", R:"Ano →", tL:"NE", tR:"ANO",
    hint:"Nahoře je otázka, slovo ve větě je zvýrazněné. Doprava = ano, doleva = ne.", card:it=>["skladba", ROZ_KARTA[it[5]]]},
  vedlejsi:{name:"Vedlejší věty", kind:"swipe", data:VEDLEJSI, tema:VED_TEMA, n:10,
    truth:it=>!!it[2], q:it=>it[1], text:it=>md(it[0]), L:"← Ne", R:"Ano →", tL:"NE", tR:"ANO",
    hint:"Zvýrazněná je vedlejší věta. Ptej se na ni z věty hlavní. Doprava = ano, doleva = ne.", card:()=>["souveti","Druhy vedlejších"]},
  sprezky:{name:"Spřežky", kind:"swipe", data:SPREZKY, tema:{spr:"Spřežky"}, n:10,
    truth:it=>!!it[2], q:()=>"Dohromady, nebo zvlášť?", text:it=>sprText(esc(it[0]),'<b>$1 · $2</b>'), L:"← Zvlášť", R:"Dohromady →", tL:"ZVLÁŠŤ", tR:"DOHROMADY",
    hint:"Švihni doprava, když se to píše dohromady. Doleva, když zvlášť.", card:()=>["pravopis","Spřežky"]},
  druhy:{name:"Slovní druhy", kind:"druhy", data:DRUHY, n:5},
  korektura:{name:"Korektura", kind:"task", type:"kor", data:PRAVOPIS, ids:KOR_IDS, tema:PRAV_TEMA, n:10, card:it=>["pravopis", it[6]||PRAV_KARTA[it[5]]]},
  carky:{name:"Čárky", kind:"task", type:"car", data:CARKY, tema:{carky:"Čárky"}, n:8, card:()=>["souveti","Čárky"]},
  kolik:{name:"Kolik vět", kind:"task", type:"kol", data:KOLIK, tema:{kolik:"Kolik vět"}, n:10, card:()=>["souveti","Souřadné"]},
  frazemy:{name:"Frazémy", kind:"task", type:"fra", data:FRAZEMY, tema:{fra:"Frazémy"}, n:10, card:()=>["zasoba","Frazémy"]},
  porozumeni:{name:"Porozumění textu", kind:"task", type:"por", data:POROZUMENI, tema:{por:"Porozumění textu"}, n:6, card:()=>null}
};
const MODE_SUB = {pravopis:"i/y, shoda, mě/mně…", rozbor:"podmět, přísudek…", druhy:"čísla nad slova", vedlejsi:"jaká je to věta?",
  carky:"kam patří čárka", korektura:"najdi chybu", kolik:"kolik vět má souvětí", frazemy:"co to znamená", sprezky:"dohromady, nebo zvlášť", porozumeni:"čti pozorně"};
const MODE_ORDER = ["pravopis","korektura","rozbor","druhy","vedlejsi","carky","kolik","frazemy","sprezky","porozumeni"];
function topicOf(mode, it){
  if(mode==="pravopis"||mode==="korektura"||mode==="rozbor"||mode==="vedlejsi"||mode==="sprezky") return it[5];
  return {carky:"carky", kolik:"kolik", frazemy:"fra", porozumeni:"por"}[mode];
}
function poolOf(mode, topic){
  const M=MODES[mode];
  let pool = M.ids ? M.ids.slice() : [...Array(M.data.length).keys()];
  if(topic){
    if(mode==="druhy") pool=pool.filter(i=>DRUHY[i][1].includes(Number(topic)));
    else pool=pool.filter(i=>topicOf(mode, M.data[i])===topic);
  }
  return pool;
}

// ---------- DOMŮ ----------
function daysToExam(){
  const t=new Date(PRIJIMACKY.zkouska+"T00:00:00"), n=new Date(); n.setHours(0,0,0,0);
  return Math.round((t-n)/86400000);
}
function refreshHome(){
  const d=daysToExam();
  $("hDays").textContent = d>0 ? "Přijímačky za "+d+" "+dny(d) : (d===0 ? "Přijímačky jsou dnes!" : "Přijímačky");
  $("modeGrid").innerHTML = MODE_ORDER.map(k=>{
    const r=S.rek[k]||0, c=Object.keys(missOf(k)).length;
    const rs = r ? (k==="druhy" ? "Rekord "+r+" slov" : "Rekord "+r+"/"+MODES[k].n) : MODE_SUB[k];
    return '<button class="mbtn" data-mode="'+k+'">'+MODES[k].name+'<small>'+rs+(c?" · opakovat "+c:"")+'</small></button>';
  }).join("");
  $("modeGrid").querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>start(b.dataset.mode));
  const today=S.daily[dayKey()];
  $("dailyState").textContent = today ? "Dnes hotovo ✓ · můžeš přidat další" : "Vyber si délku a projeď všechna cvičení";
  $("dailyCard").classList.toggle("done", !!today);
  const ex=S.exams; $("i-exam").textContent = ex.length ? "Nejlepší výsledek "+Math.max(...ex.map(x=>x.p))+"/50 · 30 úloh · 60 minut" : "30 úloh · 60 minut · body z 50";
  const rp=readiness().pc, st=dayStreak();
  $("i-prog").textContent = "Připravenost "+rp+" %"+(st? " · "+st+" "+dny(st)+" v řadě" : "");
  $("soundBtn").textContent = S.sound ? "🔊 Zvuk: zapnutý" : "🔇 Zvuk: vypnutý";
}
function goHome(){ stopExamTimer(); $("sheet").classList.remove("on"); refreshHome(); show("home"); }
document.querySelectorAll("[data-home]").forEach(b=>b.onclick=goHome);
$("soundBtn").onclick=()=>{ S.sound=!S.sound; save(); refreshHome(); if(S.sound) ding(false); };

// ---------- ZVUK, FAJFKA, KONFETY ----------
let AC=null;
function tones(notes, gap, len, vol){
  if(!S.sound) return;
  try{
    AC = AC || new (window.AudioContext||window.webkitAudioContext)();
    notes.forEach((f,i)=>{
      const o=AC.createOscillator(), g=AC.createGain(), t=AC.currentTime+i*gap;
      o.type="triangle"; o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+0.01); g.gain.exponentialRampToValueAtTime(0.0001,t+len);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t+len+0.05);
    });
  }catch(e){}
}
function ding(big){ big ? tones([660,880,1100,1320],0.07,0.22,0.18) : tones([880,1320],0.07,0.22,0.18); }
function fanfare(){ tones([523,659,784,1047,784,1047,1319],0.11,0.35,0.2); }
function pop(text, big){
  const p=$("pop"); $("popTxt").textContent=text||"";
  p.classList.remove("on","big"); void p.offsetWidth;
  if(big) p.classList.add("big");
  p.classList.add("on");
  ding(big);
}
function confetti(ms){
  const c=$("confetti"), x=c.getContext("2d"); c.width=innerWidth; c.height=innerHeight;
  const cols=["#f5c542","#7c6cff","#2ecc71","#ff4d5e","#4cc9f0","#ffffff"];
  const P=[...Array(160)].map(()=>({x:Math.random()*c.width, y:-20-Math.random()*c.height*0.5, vx:(Math.random()-0.5)*4, vy:2+Math.random()*4,
    r:4+Math.random()*6, a:Math.random()*6, va:(Math.random()-0.5)*0.3, col:cols[Math.floor(Math.random()*cols.length)]}));
  const t0=performance.now();
  (function frame(t){
    x.clearRect(0,0,c.width,c.height);
    P.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.vy+=0.05; p.a+=p.va;
      x.save(); x.translate(p.x,p.y); x.rotate(p.a); x.fillStyle=p.col; x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2); x.restore(); });
    if(t-t0<ms && $("cele").classList.contains("on")) requestAnimationFrame(frame); else x.clearRect(0,0,c.width,c.height);
  })(t0);
}
let celeQueue=[], celeAfter=null;
function celebrate(list, after){
  if(!list.length){ if(after) after(); return; }
  celeQueue=list.slice(); celeAfter=after||null; nextCele();
}
function nextCele(){
  const it=celeQueue.shift();
  if(!it){ $("cele").classList.remove("on"); const a=celeAfter; celeAfter=null; if(a) a(); return; }
  $("ceT").textContent=it[0]; $("ceS").textContent=it[1];
  $("cele").classList.add("on"); $("ceT").style.animation="none"; void $("ceT").offsetWidth; $("ceT").style.animation="";
  fanfare(); confetti(3000);
}
$("ceOk").onclick=nextCele;

// ---------- START KOLA ----------
function start(mode, topic){
  const M=MODES[mode];
  if(M.kind==="druhy") return startDruhy(topic);
  if(M.kind==="task") return startTask(mode, topic);
  return startSwipe(mode, topic);
}

// ---------- HRA SE ŠVIHEM ----------
let G=null, locked=false;
function startSwipe(mode, topic){
  const M=MODES[mode], pool=poolOf(mode, topic), n=Math.min(M.n, pool.length);
  G={mode, M, data:M.data, topic:topic||null, ids:pickRound(mode,pool,n), n, i:0, score:0, streak:0};
  $("tagL").textContent=M.tL; $("tagR").textContent=M.tR; $("bL").textContent=M.L; $("bR").textContent=M.R;
  const seenKey="seen_"+mode;
  $("playHint").textContent = topic ? "Procvičuješ: "+M.tema[topic] : (!S[seenKey] ? M.hint : "");
  $("streak").textContent="";
  show("play"); render();
}
function render(){
  const id=G.ids[G.i], it=G.data[id];
  $("count").textContent=(G.i+1)+"/"+G.n;
  $("prog").style.width=(G.i/G.n*100)+"%";
  $("again").textContent=(id in missOf(G.mode)) ? "Tuhle už znáš, minule tě nachytala." : "";
  $("cardQ").textContent=G.M.q(it);
  $("cardS").innerHTML=G.M.text(it);
  const c=$("card"); c.style.transition="none"; c.style.transform=""; c.style.opacity=1;
  $("tagL").style.opacity=0; $("tagR").style.opacity=0;
  locked=false;
}
function setStreak(el, n){
  el.textContent = n>=2 ? n+" v řadě" : "";
  if(n>=5 && n%5===0){ el.classList.add("boom"); setTimeout(()=>el.classList.remove("boom"),300); }
}
function answer(right){
  if(locked) return; locked=true;
  const seenKey="seen_"+G.mode; if(!S[seenKey]){ S[seenKey]=true; if(!G.topic) $("playHint").textContent=""; }
  const id=G.ids[G.i], it=G.data[id];
  const ok = right===G.M.truth(it);
  markResult(G.mode,id,ok);
  stat(G.mode+":"+topicOf(G.mode,it), ok); save();
  const c=$("card");
  c.style.transition="transform .25s, opacity .25s";
  c.style.transform="translateX("+(right?120:-120)+"%) rotate("+(right?15:-15)+"deg)";
  c.style.opacity=0;
  if(ok){
    G.score++; G.streak++; setStreak($("streak"), G.streak);
    const big = G.streak>=5 && G.streak%5===0;
    pop(big ? G.streak+" v řadě!" : "", big);
    if(G.mode==="pravopis" && !it[1]) setTimeout(()=>showSheet(true,id),450);
    else setTimeout(next, big?850:600);
  } else {
    G.streak=0; setStreak($("streak"), 0);
    setTimeout(()=>showSheet(false,id),220);
  }
}
let sheetTimer=null, sheetAction=null;
function showSheet(ok, id){
  const it=G.data[id], mode=G.mode;
  $("shH").textContent = ok ? "Sedí." : "Vedle.";
  $("shH").className = ok ? "ok" : "no";
  $("shLabel").innerHTML=""; $("shNote").textContent="";
  if(mode==="pravopis"){
    const base=esc(it[0]);
    if(!it[1]) $("shSent").innerHTML = markWord(base, it[2], '<span class="circ"><s>'+esc(it[2])+'</s></span><span class="corr">'+esc(it[3])+'</span>');
    else { $("shSent").innerHTML = markWord(base, it[2], '<span class="under">'+esc(it[2])+'</span>'); $("shNote").textContent = "Věta byla v pořádku."; }
    $("shRule").innerHTML = md(it[4]);
  } else if(mode==="sprezky"){
    $("shLabel").innerHTML = '<span class="label">'+(it[2]?"dohromady":"zvlášť")+'</span>';
    $("shSent").innerHTML = sprText(esc(it[0]), '<span class="hl">'+esc(it[4])+'</span>');
    $("shRule").innerHTML = md(it[3]);
  } else {
    $("shLabel").innerHTML = '<span class="label">'+esc(it[4])+'</span>';
    $("shSent").innerHTML = esc(it[0]).replace(/\*\*(.+?)\*\*/g,'<span class="hl">$1</span>');
    $("shNote").textContent = "Správná odpověď: "+(it[2]?"ano":"ne");
    $("shRule").innerHTML = md(it[3]);
  }
  const card=G.M.card(it);
  $("shLink").style.display = ok ? "none" : "inline-block";
  $("shLink").onclick = ()=>{ clearTimeout(sheetTimer); $("sheet").classList.remove("on"); openTahak(card[0], true, card[1]); };
  sheetAction = next;
  $("sheet").classList.add("on");
  clearTimeout(sheetTimer);
  if(ok) sheetTimer=setTimeout(()=>$("shNext").click(),1800);
}
$("shNext").onclick=()=>{ clearTimeout(sheetTimer); $("sheet").classList.remove("on"); const a=sheetAction; sheetAction=null; if(a) a(); };
function next(){
  G.i++;
  if(G.i>=G.n) return finish(G.mode, G.score, G.n, G.topic);
  render();
}
$("bL").onclick=()=>answer(false);
$("bR").onclick=()=>answer(true);
document.addEventListener("keydown",e=>{
  if($("sheet").classList.contains("on")){ if(e.key==="Enter"||e.key===" ") $("shNext").click(); return; }
  if(!$("play").classList.contains("on")) return;
  if(e.key==="ArrowLeft") answer(false);
  if(e.key==="ArrowRight") answer(true);
});
(function(){
  const c=$("card"); let x0=null, dx=0;
  c.addEventListener("pointerdown",e=>{ if(locked) return; x0=e.clientX; dx=0; c.style.transition="none"; c.setPointerCapture(e.pointerId); });
  c.addEventListener("pointermove",e=>{
    if(x0===null) return; dx=e.clientX-x0;
    c.style.transform="translateX("+dx+"px) rotate("+(dx/20)+"deg)";
    $("tagR").style.opacity=Math.max(0,Math.min(1,dx/90));
    $("tagL").style.opacity=Math.max(0,Math.min(1,-dx/90));
  });
  const end=()=>{
    if(x0===null) return; x0=null;
    if(Math.abs(dx)>80) answer(dx>0);
    else { c.style.transition="transform .2s"; c.style.transform=""; $("tagL").style.opacity=0; $("tagR").style.opacity=0; }
  };
  c.addEventListener("pointerup",end); c.addEventListener("pointercancel",end);
})();

// ---------- KONEC KOLA ----------
let lastStart=["pravopis",null];
function finish(mode, score, max, topic){
  lastStart=[mode, topic];
  $("eScore").textContent = score+"/"+max;
  let msg;
  if(topic){
    msg = score===max ? "Bez chyby. Tohle téma už ti jde." : "Procvičeno. Chyby se ti vrátí v dalších kolech.";
  } else {
    const old=S.rek[mode]||0;
    if(score>old){ msg="Nový rekord!"; S.rek[mode]=score; save(); }
    else if(mode==="pravopis" && score===max) msg="10/10. Pravopis se tě bojí.";
    else if(score===max) msg="Bez chyby.";
    else msg="Rekord je "+old+". Ještě jedno kolo?";
  }
  $("eMsg").textContent=msg;
  show("end");
  setTimeout(()=>celebrate(newCelebrations()), 400);
}
$("eAgain").onclick=()=> lastStart[0]==="daily" ? startDaily(lastStart[1]) : start(lastStart[0], lastStart[1]);

// ---------- SLOVNÍ DRUHY ----------
let D=null;
function startDruhy(topic){
  const pool=poolOf("druhy", topic);
  D={ids:pickRound("druhy",pool,Math.min(5,pool.length)), i:0, score:0, total:0, topic:topic||null};
  D.n=D.ids.length;
  show("druhy"); renderDruhy();
}
function renderDruhy(){
  const id=D.ids[D.i];
  $("dCount").textContent=(D.i+1)+"/"+D.n;
  $("dProg").style.width=(D.i/D.n*100)+"%";
  $("dAgain").textContent = (id in missOf("druhy")) ? "Tuhle už znáš, minule tě nachytala." : (D.topic ? "Procvičuješ: "+DNV[D.topic] : "");
  $("dExpl").innerHTML="";
  $("dDone").textContent="Hotovo";
  D.words = DRUHY[id][0].split(" ").map(w=>({raw:w, val:0}));
  D.sel=0; D.checked=false;
  drawWords();
}
function drawWords(){
  const box=$("words"); box.innerHTML="";
  D.words.forEach((w,k)=>{
    const el=document.createElement("span");
    el.className="w"+(k===D.sel&&!D.checked?" sel":"")+(w.state?" "+w.state:"");
    el.innerHTML='<span class="n">'+(w.val||"")+'</span>'+esc(w.raw);
    el.onclick=()=>{ if(D.checked) return; D.sel=k; drawWords(); };
    box.appendChild(el);
  });
}
(function(){
  const box=$("nums");
  for(let n=1;n<=10;n++){
    const b=document.createElement("button");
    b.innerHTML=n+"<span>"+DS[n]+"</span>";
    b.onclick=()=>{
      if(D.checked) return;
      D.words[D.sel].val=n;
      const nxt=D.words.findIndex((w,k)=>k>D.sel && !w.val), any=D.words.findIndex(w=>!w.val);
      D.sel = nxt>=0 ? nxt : (any>=0 ? any : D.sel);
      drawWords();
    };
    box.appendChild(b);
  }
})();
$("dDone").onclick=()=>{
  if(D.checked){ nextDruhy(); return; }
  if(D.words.some(w=>!w.val)){ toast("Ještě nemáš všechna slova."); return; }
  const id=D.ids[D.i], ans=DRUHY[id][1];
  let good=0; const bad=[];
  D.words.forEach((w,k)=>{
    const ok = w.val===ans[k];
    stat("druhy:"+ans[k], ok);
    if(ok){ w.state="good"; good++; } else { w.state="bad"; bad.push(k); }
  });
  D.score+=good; D.total+=ans.length; D.checked=true;
  markResult("druhy", id, bad.length===0);
  drawWords();
  if(bad.length===0){
    pop("Všechno správně!", false);
    $("dExpl").innerHTML='<div style="color:var(--ok);font-weight:700">Sedí. Všechno správně.</div>';
  } else {
    $("dExpl").innerHTML = bad.map(k=>{
      const w=bare(D.words[k].raw);
      return '<div><b>'+esc(w)+'</b> je <em>'+ans[k]+' – '+DN[ans[k]]+'</em> (ty jsi dala '+D.words[k].val+').</div>';
    }).join("") + '<button class="link" id="dTah">Víc v taháku</button>';
    const first=ans[bad[0]];
    $("dTah").onclick=()=>openTahak("druhy", true, first+" ");
  }
  $("dDone").textContent = D.i===D.n-1 ? "Výsledek" : "Jedeme dál";
};
function nextDruhy(){
  D.i++;
  if(D.i>=D.n) return finish("druhy", D.score, D.total, D.topic);
  renderDruhy();
}

// ---------- OBECNÉ ÚLOHY (korektura, čárky, kolik vět, frazémy, ano/ne) ----------
// task = {mode, id}; vrací objekt s metodami answered(), check() → {ok, fbHTML, correctText}
const TYPE_PROMPT = {
  kor:"Ťukni na slovo, ve kterém je chyba.",
  car:"Ťukni mezi slova tam, kam patří čárka. Někde nepatří žádná.",
  kol:"Z kolika vět se skládá?",
  fra:"Co znamená toto spojení?",
  por:"Body se ztrácejí nejvíc z nepozornosti, ne z neznalosti. Čti pozorně."
};
function druWord(id){ const s=Math.floor(id/100), w=id%100; return {s, w, it:DRUHY[s], ans:DRUHY[s][1][w]}; }
function renderTask(task, area, feedback){
  const mode=task.mode, M=MODES[mode], it=M.data[task.id];
  const st = task.state || (task.state={});
  let html="";
  if(mode==="druhy"){
    const d=druWord(task.id), toks=d.it[0].split(" ");
    html+='<div class="tprompt">Jaký slovní druh je zvýrazněné slovo?</div><div class="tsent">'+toks.map((w,i)=> i===d.w ? '<span class="tok pick">'+esc(w)+'</span>' : esc(w)).join(" ")+'</div>';
    html+='<div class="nums5">'+[1,2,3,4,5,6,7,8,9,10].map(n=>'<button data-v="'+n+'" class="'+(st.v===n?"pick":"")+'" style="font-size:18px">'+n+'<span style="display:block;font-size:10px;font-weight:400;color:var(--dim)">'+DS[n]+'</span></button>').join("")+'</div>';
    area.innerHTML=html;
    area.querySelectorAll(".nums5 button").forEach(b=>b.onclick=()=>{ if(st.done) return; st.v=Number(b.dataset.v); renderTask(task, area, feedback); if(feedback) feedback(); });
    return;
  }
  if(M.kind==="swipe"){
    const prompt = mode==="pravopis" ? "Je věta napsaná správně?" : M.q(it);
    html+='<div class="tprompt">'+esc(prompt)+'</div><div class="tsent">'+M.text(it)+'</div>';
    const labs = mode==="pravopis" ? ["Je tam chyba","Bez chyby"] : (mode==="sprezky" ? ["Zvlášť","Dohromady"] : ["Ne","Ano"]);
    html+='<div class="yn"><button data-v="0">'+labs[0]+'</button><button data-v="1">'+labs[1]+'</button></div>';
    area.innerHTML=html;
    area.querySelectorAll(".yn button").forEach(b=>{
      if(st.v!==undefined && String(st.v)===b.dataset.v) b.classList.add("pick");
      b.onclick=()=>{ if(st.done) return; st.v=Number(b.dataset.v); area.querySelectorAll(".yn button").forEach(x=>x.classList.toggle("pick",x===b)); if(feedback) feedback(); };
    });
    return;
  }
  const t=M.type;
  html+='<div class="tprompt">'+TYPE_PROMPT[t]+'</div>';
  if(t==="kor"){
    const toks=it[0].split(" ");
    html+='<div class="tsent">'+toks.map((w,i)=>'<span class="tok'+(st.v===i?" pick":"")+'" data-i="'+i+'">'+esc(w)+'</span>').join(" ")+'</div>';
    area.innerHTML=html;
    area.querySelectorAll(".tok").forEach(el=>el.onclick=()=>{ if(st.done) return; st.v=Number(el.dataset.i); renderTask(task, area, feedback); if(feedback) feedback(); });
  } else if(t==="car"){
    const toks=it[0].split(" "); st.g=st.g||{};
    let s="";
    toks.forEach((w,i)=>{
      s+='<span>'+esc(w.replace(/,$/,""))+'</span>';
      if(i<toks.length-1) s+='<span class="gap'+(st.g[i]?" on":"")+'" data-i="'+i+'">'+(st.g[i]?",":"&nbsp;")+'</span> ';
    });
    html+='<div class="tsent">'+s+'</div>';
    area.innerHTML=html;
    area.querySelectorAll(".gap").forEach(el=>el.onclick=()=>{ if(st.done) return; const i=Number(el.dataset.i); st.g[i]=!st.g[i]; st.v=1; renderTask(task, area, feedback); });
  } else if(t==="kol"){
    html+='<div class="tsent">'+esc(it[0])+'</div><div class="nums5">'+[1,2,3,4,5].map(n=>'<button data-v="'+n+'" class="'+(st.v===n?"pick":"")+'">'+n+'</button>').join("")+'</div>';
    area.innerHTML=html;
    area.querySelectorAll(".nums5 button").forEach(b=>b.onclick=()=>{ if(st.done) return; st.v=Number(b.dataset.v); renderTask(task, area, feedback); if(feedback) feedback(); });
  } else if(t==="por"){
    const [ti,qi]=it, T0=POR_TEXTY[ti], q=T0.q[qi];
    st.o = st.o || shuffle([1,2,3]);
    html+='<div style="background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;font-size:15px;line-height:1.55;color:#d6d6e0"><b style="color:var(--text)">'+esc(T0.t)+'</b><br>'+esc(T0.x)+'</div>';
    html+='<div class="tprompt" style="color:var(--text)">'+esc(q[0])+'</div><div class="opts">'+st.o.map(k=>'<button data-v="'+k+'" class="'+(st.v===k?"pick":"")+'">'+esc(q[k])+'</button>').join("")+'</div>';
    area.innerHTML=html;
    area.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>{ if(st.done) return; st.v=Number(b.dataset.v); renderTask(task, area, feedback); if(feedback) feedback(); });
  } else if(t==="fra"){
    st.o = st.o || shuffle([1,2,3]);
    html+='<div class="tsent">„'+esc(it[0])+'“</div><div class="opts">'+st.o.map(k=>'<button data-v="'+k+'" class="'+(st.v===k?"pick":"")+'">'+esc(it[k])+'</button>').join("")+'</div>';
    area.innerHTML=html;
    area.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>{ if(st.done) return; st.v=Number(b.dataset.v); renderTask(task, area, feedback); if(feedback) feedback(); });
  }
}
function taskAnswered(task){
  const M=MODES[task.mode]; const st=task.state||{};
  if(task.mode==="druhy") return st.v!==undefined;
  if(M.type==="car") return true;           // i „žádná čárka“ je odpověď
  return st.v!==undefined;
}
// vyhodnocení + ukázka správného řešení v ploše úlohy
function checkTask(task, area){
  const mode=task.mode, M=MODES[mode], it=M.data[task.id], st=task.state||(task.state={});
  st.done=true;
  let ok=false, fb="", corr="";
  if(mode==="druhy"){
    const d=druWord(task.id); ok = st.v===d.ans;
    area.querySelectorAll(".nums5 button").forEach(b=>{ const v=Number(b.dataset.v); if(v===d.ans) b.classList.add("good"); else if(v===st.v) b.classList.add("bad"); });
    const w=bare(d.it[0].split(" ")[d.w]);
    corr = w+" = "+d.ans+" ("+DN[d.ans]+")"; fb = "**"+w+"** je "+d.ans+" – "+DN[d.ans]+".";
    return {ok, fb, corr, topic:String(d.ans)};
  }
  if(M.type==="por"){
    const q=POR_TEXTY[it[0]].q[it[1]]; ok = st.v===1;
    area.querySelectorAll(".opts button").forEach(b=>{ const v=Number(b.dataset.v); if(v===1) b.classList.add("good"); else if(v===st.v) b.classList.add("bad"); });
    corr = q[1]; fb = "Správně: "+q[1]+". Odpověď je přímo v textu – vrať se k němu a najdi ji.";
    return {ok, fb, corr};
  }
  if(M.kind==="swipe"){
    ok = st.v!==undefined && (st.v===1)===M.truth(it);
    if(mode==="pravopis") corr = it[1] ? "Věta je bez chyby." : "Chyba: "+it[2]+" → "+it[3];
    else if(mode==="sprezky") corr = "Správně: "+it[4]+" ("+(it[2]?"dohromady":"zvlášť")+")";
    else corr = "Správně: "+(it[2]?"ano":"ne")+" – "+it[4];
    area.querySelectorAll(".yn button").forEach(b=>{ const v=Number(b.dataset.v); if((v===1)===M.truth(it)) b.classList.add("good"); else if(st.v===v) b.classList.add("bad"); });
    fb = it[mode==="pravopis"?4:3];
  } else if(M.type==="kor"){
    const toks=it[0].split(" "), wrongIdx=toks.findIndex(w=>bare(w)===it[2]);
    ok = st.v===wrongIdx;
    corr = "Chyba: "+it[2]+" → "+it[3];
    area.querySelector(".tsent").innerHTML = toks.map((w,i)=>{
      if(i===wrongIdx) return '<span class="circ"><s>'+esc(bare(w))+'</s></span><span class="corr">'+esc(it[3])+'</span>'+esc(w.slice(bare(w).length));
      if(i===st.v) return '<span class="tok" style="text-decoration:line-through;color:var(--bad)">'+esc(w)+'</span>';
      return esc(w);
    }).join(" ");
    fb = it[4];
  } else if(M.type==="car"){
    const toks=it[0].split(" "), want={}; toks.forEach((w,i)=>{ if(/,$/.test(w)) want[i]=true; });
    const g=st.g||{}; ok=true;
    let s="";
    toks.forEach((w,i)=>{
      s+='<span>'+esc(w.replace(/,$/,""))+'</span>';
      if(i<toks.length-1){
        let cls="", ch="&nbsp;";
        if(want[i] && g[i]){ cls="ok"; ch=","; }
        else if(want[i] && !g[i]){ cls="miss"; ch=","; ok=false; }
        else if(!want[i] && g[i]){ cls="extra"; ch=","; ok=false; }
        s+='<span class="gap '+cls+'">'+ch+'</span> ';
      }
    });
    area.querySelector(".tsent").innerHTML=s;
    corr = it[0]; fb = it[1];
  } else if(M.type==="kol"){
    ok = st.v===it[1];
    const verbs=it[2];
    area.querySelector(".tsent").innerHTML = it[0].split(" ").map(w=> verbs.includes(bare(w)) ? '<span class="tok verb">'+esc(w)+'</span>' : esc(w)).join(" ");
    area.querySelectorAll(".nums5 button").forEach(b=>{ const v=Number(b.dataset.v); if(v===it[1]) b.classList.add("good"); else if(v===st.v) b.classList.add("bad"); });
    corr = it[1]+" "+vet(it[1]);
    fb = "Zeleně jsou přísudky. Kolik přísudků (určitých sloves), tolik vět.";
  } else if(M.type==="fra"){
    ok = st.v===1;
    area.querySelectorAll(".opts button").forEach(b=>{ const v=Number(b.dataset.v); if(v===1) b.classList.add("good"); else if(v===st.v) b.classList.add("bad"); });
    corr = it[0]+" = "+it[1];
    fb = "„"+it[0]+"“ znamená "+it[1]+".";
  }
  return {ok, fb, corr};
}

// ---------- REŽIMY S ÚLOHAMI ----------
let T=null;
function startTask(mode, topic){
  const M=MODES[mode], pool=poolOf(mode, topic), n=Math.min(M.n, pool.length);
  const items=pickRound(mode,pool,n).map(id=>({mode,id}));
  T={mode, topic:topic||null, items, n:items.length, i:0, score:0, streak:0};
  $("tStreak").textContent="";
  show("task"); renderT();
}
function renderT(){
  const cur=T.items[T.i]; T.cur=cur; cur.state=null;
  const M=MODES[cur.mode];
  $("tCount").textContent=(T.daily ? M.name+" · " : "")+(T.i+1)+"/"+T.n;
  $("tProg").style.width=(T.i/T.n*100)+"%";
  $("tAgain").textContent = (cur.mode!=="druhy" && (cur.id in missOf(cur.mode))) ? "Tuhle už znáš, minule tě nachytala." : (T.topic ? "Procvičuješ: "+M.tema[T.topic] : (T.daily ? "Denní trénink" : ""));
  $("tFb").innerHTML="";
  T.checked=false;
  const isCar = M.type==="car";
  $("tBtn").textContent = "Hotovo";
  $("tBtn").style.display = isCar ? "block" : "none";
  renderTask(cur, $("tArea"), isCar ? null : ()=>checkT());
  $("tArea").parentNode.scrollTop=0;
}
function checkT(){
  if(T.checked) return;
  T.checked=true;
  const cur=T.cur, M=MODES[cur.mode], r=checkTask(cur, $("tArea"));
  if(cur.mode==="druhy") stat("druhy:"+r.topic, r.ok);
  else { markResult(cur.mode, cur.id, r.ok); stat(cur.mode+":"+topicOf(cur.mode, M.data[cur.id]), r.ok); }
  save();
  if(r.ok){ T.score++; T.streak++; const big=T.streak>=5&&T.streak%5===0; pop(big?T.streak+" v řadě!":"", big); }
  else T.streak=0;
  setStreak($("tStreak"), T.streak);
  const card = cur.mode==="druhy" ? ["druhy", r.topic+" "] : M.card(M.data[cur.id]);
  $("tFb").innerHTML = '<h3 class="'+(r.ok?"ok":"no")+'">'+(r.ok?"Sedí.":"Vedle.")+'</h3><div class="rule">'+md(r.fb)+'</div>'
    + (r.ok||!card?"":'<button class="link" id="tTah">Víc v taháku</button>');
  if(!r.ok && card) $("tTah").onclick=()=>openTahak(card[0], true, card[1]);
  $("tBtn").style.display="block";
  $("tBtn").textContent = T.i===T.n-1 ? "Výsledek" : "Jedeme dál";
}
$("tBtn").onclick=()=>{
  if(!T.checked){ checkT(); return; }
  T.i++;
  if(T.i>=T.n){ if(T.daily) return finishDaily(); return finish(T.mode, T.score, T.n, T.topic); }
  renderT();
};

// ---------- DENNÍ TRÉNINK ----------
const DAILY_LEN = {3:1, 5:2, 10:3, 30:8};
function startDaily(min){
  const per=DAILY_LEN[min], items=[];
  MODE_ORDER.forEach(mode=>{
    if(mode==="druhy"){
      shuffle([...Array(DRUHY.length).keys()]).slice(0,per).forEach(s=>{ const w=Math.floor(Math.random()*DRUHY[s][1].length); items.push({mode, id:s*100+w}); });
    } else {
      const pool=poolOf(mode); pickRound(mode, pool, Math.min(per,pool.length)).forEach(id=>items.push({mode,id}));
    }
  });
  T={mode:"daily", daily:min, items, n:items.length, i:0, score:0, streak:0, t0:Date.now()};
  $("tStreak").textContent="";
  show("task"); renderT();
}
function finishDaily(){
  const k=dayKey(), prev=S.daily&&S.daily[k];
  S.daily=S.daily||{};
  S.daily[k]={min: Math.max(T.daily, prev?prev.min:0), n:(prev?prev.n:0)+T.n, ok:(prev?prev.ok:0)+T.score};
  save();
  lastStart=["daily", T.daily];
  $("eScore").textContent=T.score+"/"+T.n;
  $("eMsg").textContent = prev ? "Trénink navíc! V kalendáři se ti dnešek ukáže sytější barvou." : "Dnešní trénink hotový ✓ Den je splněný.";
  show("end");
  setTimeout(()=>celebrate(newCelebrations()), 400);
}

// ---------- CVIČNÉ PŘIJÍMAČKY ----------
const EXAM_PLAN = [["pravopis",4,1],["korektura",7,2],["sprezky",3,1],["frazemy",3,1],["rozbor",3,1],["vedlejsi",4,2],["kolik",3,2],["carky",3,3]];
let X=null, examTimer=null;
function stopExamTimer(){ if(examTimer){ clearInterval(examTimer); examTimer=null; } }
function startExam(){
  const tasks=[];
  EXAM_PLAN.forEach(([mode,n,pts])=>{
    shuffle(poolOf(mode)).slice(0,n).forEach(id=>tasks.push({mode,id,pts}));
  });
  X={tasks, i:0, end:Date.now()+60*60*1000, t0:Date.now()};
  show("exam"); renderExam();
  stopExamTimer();
  examTimer=setInterval(tickExam, 500); tickExam();
}
function tickExam(){
  const left=Math.max(0, X.end-Date.now()), m=Math.floor(left/60000), s=Math.floor(left%60000/1000);
  $("eTimer").textContent=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");
  $("eTimer").classList.toggle("low", left<5*60000);
  if(left<=0){ stopExamTimer(); toast("Čas vypršel."); submitExam(); }
}
function renderExam(){
  const t=X.tasks[X.i];
  $("eCount").textContent="Úloha "+(X.i+1)+"/"+X.tasks.length+" · "+t.pts+" "+plural(t.pts,"bod","body","bodů");
  $("eProg").style.width=((X.i)/X.tasks.length*100)+"%";
  renderTask(t, $("eArea"), null);
  $("eBack").style.visibility = X.i===0 ? "hidden" : "visible";
  $("eNext").textContent = X.i===X.tasks.length-1 ? "Odevzdat" : "Další →";
}
$("eBack").onclick=()=>{ if(X.i>0){ X.i--; renderExam(); } };
$("eNext").onclick=()=>{
  if(X.i<X.tasks.length-1){ X.i++; renderExam(); return; }
  const missing=X.tasks.filter(t=>!taskAnswered(t)).length;
  if(missing && !confirmSubmit){ confirmSubmit=true; toast("Nevyplněno: "+missing+". Ťukni znovu pro odevzdání."); setTimeout(()=>confirmSubmit=false,3000); return; }
  submitExam();
};
let confirmSubmit=false;
$("eQuit").onclick=()=>{ if(!quitArmed){ quitArmed=true; toast("Ťukni znovu a test se ukončí bez výsledku."); setTimeout(()=>quitArmed=false,3000); return; } quitArmed=false; goHome(); };
let quitArmed=false;
function submitExam(){
  stopExamTimer();
  let pts=0; const rows=[];
  const tmp=document.createElement("div");
  X.tasks.forEach((t,i)=>{
    renderTask(t, tmp, null);
    const r=checkTask(t, tmp), it=MODES[t.mode].data[t.id];
    if(r.ok) pts+=t.pts;
    stat(t.mode+":"+topicOf(t.mode,it), r.ok);
    rows.push({i, ok:r.ok, pts:t.pts, name:MODES[t.mode].name, corr:r.corr});
  });
  const mins=Math.round((Date.now()-X.t0)/60000);
  S.exams.push({d:dayKey(), p:pts, m:mins}); save();
  const best=Math.max(...S.exams.map(x=>x.p)), pc=Math.round(pts/50*100);
  let html='<div class="ready"><div class="pc" style="color:'+colorFor(pc)+'">'+pts+'/50</div><div class="t">'+pc+' % · '+mins+' '+plural(mins,"minuta","minuty","minut")+(pts>=best&&S.exams.length>1?" · nejlepší výsledek!":"")+'</div></div>';
  html+='<div class="sec">Úloha po úloze</div>';
  rows.forEach(r=>{ html+='<div class="exrow"><b class="'+(r.ok?"ok":"no")+'">'+(r.ok?"✓":"✗")+'</b><div><b>'+(r.i+1)+'. '+esc(r.name)+'</b> · '+r.pts+' b<br><span style="color:var(--dim)">'+esc(r.corr)+'</span></div></div>'; });
  html+='<button class="primary" id="xAgain">Další cvičný test</button><button class="ghost" id="xHome">Domů</button>';
  $("xBody").innerHTML=html; $("xBody").scrollTop=0;
  $("xAgain").onclick=startExam; $("xHome").onclick=goHome;
  show("examEnd");
  if(pts>=40) fanfare();
  setTimeout(()=>celebrate(newCelebrations()), 500);
}
$("toExam").onclick=startExam;
document.querySelectorAll("[data-daily]").forEach(b=>b.onclick=()=>startDaily(Number(b.dataset.daily)));

// ---------- DENNÍ PŘIPOMÍNKA DO KALENDÁŘE ----------
$("toRemind").onclick=()=>{ $("remTime").value=S.remind||"18:00"; show("remind"); };
$("remGo").onclick=()=>{
  const t=$("remTime").value||"18:00"; S.remind=t; save();
  const [h,m]=t.split(":").map(Number), d=new Date(); d.setHours(h,m,0,0);
  if(d<new Date()) d.setDate(d.getDate()+1);
  const p=n=>String(n).padStart(2,"0");
  const start=d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+"T"+p(h)+p(m)+"00";
  const now=new Date(), stamp=now.getUTCFullYear()+p(now.getUTCMonth()+1)+p(now.getUTCDate())+"T"+p(now.getUTCHours())+p(now.getUTCMinutes())+"00Z";
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Svihopis//CS","CALSCALE:GREGORIAN","BEGIN:VEVENT",
    "UID:svihopis-denni-"+Date.now()+"@yomik37.github.io","DTSTAMP:"+stamp,"DTSTART:"+start,"DURATION:PT10M","RRULE:FREQ=DAILY",
    "SUMMARY:Švihopis – denní trénink","DESCRIPTION:Pár minut češtiny: https://yomik37.github.io/svihopis/","URL:https://yomik37.github.io/svihopis/",
    "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:Čas na Švihopis","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  const url=URL.createObjectURL(new Blob([ics],{type:"text/calendar;charset=utf-8"}));
  const a=document.createElement("a"); a.href=url; a.download="svihopis-pripominka.ics"; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 5000);
  toast("Ťukni na Přidat do kalendáře.");
};

// ---------- PŘIJÍMAČKY – INFO ----------
$("toInfo").onclick=()=>{ renderInfo(); show("info"); };
const INFO_TOPICS = [
  ["Shoda přísudku s podmětem","pravopis","shoda"],["Vyjmenovaná slova","pravopis","iy"],["Koncovky","pravopis","koncovky"],
  ["bě, pě, vě, mě","pravopis","me"],["Zdvojené souhlásky","pravopis","zdvoj"],["Hledání chyb","korektura",null],
  ["Kolik vět má souvětí","kolik",null],["Vedlejší věty","vedlejsi",null],["Čárky","carky",null],["Frazémy","frazemy",null],["Spřežky","sprezky",null],["Porozumění textu","porozumeni",null]
];
function renderInfo(){
  const d=daysToExam();
  let html='<div class="ready"><div class="pc" style="color:var(--acc)">'+(d>0?d:0)+'</div><div class="t">'+dny(Math.max(d,0))+' do přijímaček (12. dubna 2027)</div></div>';
  html+='<div class="sec">Termíny</div><table class="infot" style="width:100%;border-collapse:collapse">'+PRIJIMACKY.terminy.map(r=>'<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>').join("")+'</table>';
  html+='<div class="sec">Jak vypadá test z češtiny</div><ul class="ul"><li>60 minut, 30 úloh, maximálně 50 bodů.</li><li>Povolené jsou jen psací potřeby – žádné slovníky ani pravidla pravopisu.</li><li>Úlohy jsou s nabídkou odpovědí i takové, kde odpověď píšeš sama.</li><li>Test se píše dvakrát (v obou termínech), počítá se lepší výsledek.</li></ul>';
  html+='<div class="sec">Na co se ptají nejčastěji</div><div class="chips">'+INFO_TOPICS.map((t,i)=>'<button data-i="'+i+'">'+esc(t[0])+'</button>').join("")+'</div>';
  html+='<div class="sec">Tipy</div><ul class="ul"><li>Zkus si celé <b>Cvičné přijímačky</b> tady v apce – hlídej si čas.</li><li>Projdi oficiální testy z minulých let na <a href="https://prijimacky.cermat.cz/" target="_blank" rel="noopener">prijimacky.cermat.cz</a>.</li><li>U hledání chyb počítej s tím, že každá chyba bývá jiného druhu.</li><li>Trénuj klidně po kouskách, ale každý den – uvidíš to v kalendáři.</li></ul>';
  html+='<button class="primary" id="iExam">Spustit cvičné přijímačky</button>';
  $("iBody").innerHTML=html; $("iBody").scrollTop=0;
  $("iBody").querySelectorAll(".chips button").forEach(b=>b.onclick=()=>{ const t=INFO_TOPICS[+b.dataset.i]; start(t[1], t[2]); });
  $("iExam").onclick=startExam;
}

// ---------- MOJE CHYBY ----------
$("toStats").onclick=()=>{ renderStats(); show("stats"); };
function topicsOf(mode){
  if(mode==="druhy") return [1,2,3,4,5,6,7,8,9,10].map(n=>[String(n),n+" "+DNV[n]]);
  const t=MODES[mode].tema; return Object.keys(t).map(k=>[k,t[k]]);
}
function renderStats(){
  const all=[]; let html="";
  MODE_ORDER.forEach(m=>topicsOf(m).forEach(([k,name])=>{
    const s=S.stat[m+":"+k]; if(s) all.push({m,k,name,ok:s[0],tot:s[1],p:s[0]/s[1]});
  }));
  if(!all.length){ $("sBody").innerHTML='<p class="intro">Zatím tu nic není. Zahraj si pár kol a tady uvidíš, která témata ti jdou a která drhnou.</p>'; return; }
  const weak=all.filter(x=>x.tot>=3 && x.p<1).sort((a,b)=>a.p-b.p).slice(0,3);
  html+='<div class="sec">Nejslabší témata</div>';
  if(weak.length){
    weak.forEach((x,i)=>{
      html+='<div class="st weak"><div><div style="font-weight:700">'+esc(x.name)+'</div><div style="color:var(--dim);font-size:13px">'+MODES[x.m].name+' · '+Math.round(x.p*100)+' % správně</div></div><button data-w="'+i+'">Procvič</button></div>';
    });
  } else html+='<p class="intro">Zatím nic. Témata se tu objeví, až v nich budeš mít aspoň 3 odpovědi a nějakou chybu.</p>';
  MODE_ORDER.forEach(m=>{
    const list=all.filter(x=>x.m===m); if(!list.length) return;
    html+='<div class="sec">'+MODES[m].name+'</div>';
    list.forEach(x=>{
      const pc=Math.round(x.p*100);
      html+='<div class="st"><div class="h">'+esc(x.name)+'<span>'+pc+' % · '+x.ok+'/'+x.tot+'</span></div><div class="b"><i style="width:'+pc+'%;background:'+colorFor(pc)+'"></i></div></div>';
    });
  });
  $("sBody").innerHTML=html;
  $("sBody").querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{ const x=weak[+b.dataset.w]; start(x.m, x.k); });
}

// ---------- MŮJ POSTUP ----------
const P_TOPICS = k=>["pravopis:"+k, "korektura:"+k];
const READY = [
  {name:"Shoda přísudku s podmětem", keys:P_TOPICS("shoda"), w:3, go:["pravopis","shoda"]},
  {name:"Vyjmenovaná slova, i/y", keys:P_TOPICS("iy"), w:3, go:["pravopis","iy"]},
  {name:"Koncovky", keys:P_TOPICS("koncovky"), w:2, go:["pravopis","koncovky"]},
  {name:"Mě/mně, bě, pě, vě", keys:P_TOPICS("me"), w:2, go:["pravopis","me"]},
  {name:"S/z", keys:P_TOPICS("sz"), w:1, go:["pravopis","sz"]},
  {name:"Velká písmena", keys:P_TOPICS("velka"), w:1, go:["pravopis","velka"]},
  {name:"Zdvojené souhlásky", keys:P_TOPICS("zdvoj"), w:1, go:["pravopis","zdvoj"]},
  {name:"Souvětí a vedlejší věty", keys:Object.keys(VED_TEMA).map(k=>"vedlejsi:"+k).concat(["kolik:kolik","carky:carky"]), w:3, go:["vedlejsi",null]},
  {name:"Větný rozbor", keys:Object.keys(ROZ_TEMA).map(k=>"rozbor:"+k), w:2, go:["rozbor",null]},
  {name:"Slovní druhy", keys:[1,2,3,4,5,6,7,8,9,10].map(n=>"druhy:"+n), w:1, go:["druhy",null]},
  {name:"Frazémy", keys:["frazemy:fra"], w:1, go:["frazemy",null]},
  {name:"Spřežky", keys:["sprezky:spr"], w:1, go:["sprezky",null]},
  {name:"Porozumění textu", keys:["porozumeni:por"], w:2, go:["porozumeni",null]}
];
function topicScore(t){
  let ok=0, n=0;
  t.keys.forEach(k=>{ (S.rec[k]||[]).forEach(v=>{ n++; ok+=v; }); });
  const need = 15*Math.min(t.keys.length,3);
  return {acc: n? ok/n : 0, cover: Math.min(1, n/need), n, score: n? (ok/n)*Math.min(1,n/need) : 0};
}
function readiness(){
  let sum=0, wsum=0; const list=READY.map(t=>{ const sc=topicScore(t); sum+=sc.score*t.w; wsum+=t.w; return Object.assign({t},sc); });
  return {pc: Math.round(sum/wsum*100), list};
}
function colorFor(pc){ return pc>=80?"var(--ok)":(pc>=50?"#ffb347":"var(--bad)"); }
function dayStreak(){
  let n=0; const d=new Date();
  if(!S.days[dayKey(d)]) d.setDate(d.getDate()-1);
  while(S.days[dayKey(d)]){ n++; d.setDate(d.getDate()-1); }
  return n;
}
function totalAnswers(){ return Object.values(S.days).reduce((a,v)=>a+v.n,0); }
const MILESTONES = [[25,"Rozjeto!"],[50,"Jsi v půlce cesty."],[75,"Tři čtvrtiny za tebou."],[90,"Přijímačky se můžou třást."]];
function badgeState(){
  const R=readiness(), mastered=R.list.filter(x=>x.score>=0.9).length;
  return [
    ["b100","💯","Stovka!","100 odpovědí", totalAnswers()>=100],
    ["b7","🔥","Týden bez přestávky!","7 dní v řadě", dayStreak()>=7],
    ["bt","👑","První téma pokoreno.","první zvládnuté téma", mastered>=1]
  ].concat(MILESTONES.map(([m,txt])=>["r"+m, m>=90?"🏆":(m>=75?"🥇":(m>=50?"🥈":"🥉")), txt, m+" % připravenost", R.pc>=m]));
}
function newCelebrations(){
  const pc=readiness().pc, out=[];
  badgeState().forEach(([key,ico,txt,sub,got])=>{
    if(got && !S.ms[key]){ S.ms[key]=true; out.push([txt, key[0]==="r" ? "Připravenost na přijímačky: "+pc+" %" : "Odznak: "+sub]); }
  });
  if(out.length) save();
  return out;
}
const MODE_SHORT={porozumeni:"porozumění", pravopis:"pravopis", rozbor:"rozbor", druhy:"slovní druhy", vedlejsi:"vedlejší věty", carky:"čárky", korektura:"korektura", kolik:"kolik vět", frazemy:"frazémy", sprezky:"spřežky"};
$("toProg").onclick=()=>{ renderProg(); show("prog"); setTimeout(()=>celebrate(newCelebrations()), 1200); };
function renderProg(){
  const R=readiness();
  let html='<div class="sec">Připravenost na přijímačky</div>';
  html+='<div class="ready"><div class="pc" id="rPc" style="color:'+colorFor(R.pc)+'">0 %</div><div class="t">Počítá se z posledních odpovědí a z toho, kolik už máš procvičeno.</div><div class="bigbar"><i id="rBar" style="width:0%;transition:width 1s;background:'+colorFor(R.pc)+'"></i></div></div>';
  const best=R.list.slice().sort((a,b)=>(b.t.w*(1-b.score))-(a.t.w*(1-a.score)))[0];
  if(best && best.score<1) html+='<div class="st weak" style="margin-top:10px"><div><div style="font-weight:700">Nejvíc ti teď přidá</div><div style="color:var(--dim);font-size:13px">'+esc(best.t.name)+'</div></div><button id="pGo">Procvič</button></div>';
  R.list.forEach(x=>{
    const pc=Math.round(x.score*100), gold=x.score>=0.9;
    const note = x.n ? Math.round(x.acc*100)+' % správně · procvičeno '+Math.round(x.cover*100)+' %' : 'zatím nezkoušeno';
    html+='<div class="st'+(gold?" gold":"")+'"><div class="h"><span style="color:var(--text);font-size:16px">'+esc(x.t.name)+(gold?'<span class="zv">Zvládnuto</span>':'')+'</span><span>'+pc+' %</span></div><div style="color:var(--dim);font-size:12px;margin-top:2px">'+note+'</div><div class="b"><i style="width:'+pc+'%;background:'+colorFor(pc)+'"></i></div></div>';
  });
  // odznaky
  html+='<div class="sec">Odznaky</div><div class="badges">'+badgeState().map(([k,ico,txt,sub,got])=>'<div class="badge'+(got?" on":"")+'"><b>'+ico+'</b>'+esc(sub)+'</div>').join("")+'</div>';
  // kalendář
  const today=new Date(); today.setHours(0,0,0,0);
  const dow=(today.getDay()+6)%7, calStart=new Date(today); calStart.setDate(today.getDate()-dow-17*7);
  const weekStart=new Date(today); weekStart.setDate(today.getDate()-dow);
  let cells="", weekN=0;
  for(let i=0;i<18*7;i++){
    const d=new Date(calStart); d.setDate(calStart.getDate()+i);
    const k=dayKey(d), v=S.days[k], n=v?v.n:0;
    if(d>=weekStart && d<=today) weekN+=n;
    const gold = v && v.n>=10 && v.ok/v.n>=0.9;
    const lvl = (gold ? "gold" : (n===0?"":(n<10?"l1":(n<30?"l2":(n<60?"l3":"l4"))))) + (S.daily[k]?" done":"");
    cells+='<span class="'+lvl+(d.getTime()===today.getTime()?" today":"")+(d>today?" fut":"")+'" data-d="'+k+'"></span>';
  }
  const daysTotal=Object.keys(S.days).length, streak=dayStreak();
  html+='<div class="sec">Kalendář tréninku</div>';
  html+='<div class="nums3"><div><b>'+streak+'</b><small>'+dny(streak)+' v řadě</small></div><div><b>'+weekN+'</b><small>'+odpovedi(weekN)+' tento týden</small></div><div><b>'+daysTotal+'</b><small>'+dny(daysTotal)+' celkem</small></div></div>';
  html+='<div class="st" style="margin-top:10px"><div class="calrow"><div class="dn"><div>Po</div><div></div><div>St</div><div></div><div>Pá</div><div></div><div>Ne</div></div><div class="cal" id="cal">'+cells+'</div></div>';
  html+='<div class="legend" style="margin-bottom:4px"><span style="background:var(--line);box-shadow:inset 0 0 0 2px #2ecc71"></span> splněný denní trénink</div>';
  html+='<div class="legend">méně <span style="background:var(--line)"></span><span style="background:#3b3570"></span><span style="background:#5548b0"></span><span style="background:#7c6cff"></span><span style="background:#b3a9ff"></span> více · <span style="background:#f5c542"></span> 90 % a víc správně</div>';
  html+='<div class="dayinfo" id="dayInfo">Ťukni na den a uvidíš, co ten den procvičovala.</div></div>';
  // cvičné přijímačky
  if(S.exams.length){
    html+='<div class="sec">Cvičné přijímačky</div>';
    S.exams.slice(-8).reverse().forEach(x=>{ const [y,m,dd]=x.d.split("-"); const pc=Math.round(x.p/50*100);
      html+='<div class="st"><div class="h">'+Number(dd)+'. '+Number(m)+'. '+y+'<span>'+x.p+'/50</span></div><div class="b"><i style="width:'+pc+'%;background:'+colorFor(pc)+'"></i></div></div>'; });
  }
  $("pBody").innerHTML=html; $("pBody").scrollTop=0;
  // rozpočítání procent
  const t0=performance.now();
  (function up(t){ const k=Math.min(1,(t-t0)/1000), v=Math.round(R.pc*(1-Math.pow(1-k,3))); if($("rPc")) $("rPc").textContent=v+" %"; if(k<1) requestAnimationFrame(up); })(t0);
  setTimeout(()=>{ if($("rBar")) $("rBar").style.width=R.pc+"%"; }, 50);
  const cal=$("cal"); cal.scrollLeft=cal.scrollWidth; setTimeout(()=>{ cal.scrollLeft=cal.scrollWidth; },60);
  if($("pGo")) $("pGo").onclick=()=>start(best.t.go[0], best.t.go[1]);
  cal.querySelectorAll("span").forEach(c=>c.onclick=()=>{
    const k=c.dataset.d, v=S.days[k], [y,m,dd]=k.split("-");
    const label=Number(dd)+". "+Number(m)+". "+y;
    if(!v){ $("dayInfo").textContent=label+": bez tréninku."; return; }
    const modes=Object.keys(v.m).map(x=>(MODE_SHORT[x]||x)+" "+v.m[x]).join(", ");
    $("dayInfo").textContent=label+": "+(S.daily[k]?"denní trénink splněn ✓ · ":"")+v.n+" "+odpovedi(v.n)+", "+Math.round(v.ok/v.n*100)+" % správně ("+modes+").";
  });
}

// ---------- TAHÁK ----------
let tahakFrom=null;
$("toTahak").onclick=()=>{ tahakFrom=null; openTahak(null); };
$("tBack").onclick=()=>{
  const ch=$("tBody").dataset.ch;
  if(ch && ch!=="search" && !tahakFrom){ renderTahakHome(); return; }
  if(ch==="search"){ $("tSearch").value=""; renderTahakHome(); return; }
  if(tahakFrom){ const f=tahakFrom; tahakFrom=null; show(f); if(f==="play") $("sheet").classList.add("on"); }
  else goHome();
};
function openTahak(ch, fromGame, cardPrefix){
  if(fromGame) tahakFrom=document.querySelector(".screen.on").id;
  $("tSearch").value="";
  show("tahak");
  ch ? renderChapter(ch, cardPrefix) : renderTahakHome();
}
function renderTahakHome(){
  const b=$("tBody"); b.dataset.ch=""; b.scrollTop=0;
  b.innerHTML='<div class="tiles">'+TAHAK.map(c=>'<div class="tile" data-c="'+c.id+'">'+esc(c.t)+'<small>'+esc(c.d)+'</small></div>').join("")+'</div>';
  b.querySelectorAll(".tile").forEach(t=>t.onclick=()=>renderChapter(t.dataset.c));
}
function cardHTML(k, chapName){
  const r=RAMECKY[k[0]];
  const box = r ? '<div class="ram"><p><b>V kostce:</b> '+md(r[0])+'</p><p><b>Proč to řešíme:</b> '+md(r[1])+'</p><p><b>Častá chyba:</b> '+md(r[2])+'</p></div>' : '';
  const lines=box+k[2].map(l=> l.startsWith("Př.:") ? '<p><span class="lbl">Příklad:</span>'+md(l.slice(4))+'</p>' : '<p>'+md(l)+'</p>').join("");
  return '<div class="acc">'+(chapName?'<div class="chap" style="padding:12px 16px 0">'+esc(chapName)+'</div>':'')
   +'<button>'+esc(k[0])+'<span>'+esc(k[1])+'</span></button><div class="body">'+lines+'</div></div>';
}
function bindAcc(){ document.querySelectorAll("#tBody .acc>button").forEach(b=>b.onclick=()=>b.parentNode.classList.toggle("open")); }
function renderChapter(id, cardPrefix){
  const c=TAHAK.find(x=>x.id===id), b=$("tBody");
  b.dataset.ch=id; b.scrollTop=0;
  b.innerHTML='<h2 style="font-size:24px;margin-bottom:8px">'+esc(c.t)+'</h2><p class="intro">'+esc(c.intro)+'</p>'+c.cards.map(k=>cardHTML(k)).join("");
  bindAcc();
  if(cardPrefix){
    const i=c.cards.findIndex(k=>norm(k[0]).startsWith(norm(cardPrefix)));
    if(i>=0){ const el=b.querySelectorAll(".acc")[i]; el.classList.add("open"); setTimeout(()=>el.scrollIntoView({block:"start",behavior:"smooth"}),50); }
  }
}
$("tSearch").oninput=()=>{
  const raw=$("tSearch").value.trim();
  if(!raw){ renderTahakHome(); return; }
  let q=norm(raw); if(q.length>=5) q=q.slice(0,-1);
  const b=$("tBody"); b.dataset.ch="search"; let html="";
  TAHAK.forEach(c=>c.cards.forEach(k=>{
    if(norm(k[0]+" "+k[1]+" "+k[2].join(" ")).includes(q)) html+=cardHTML(k, c.t);
  }));
  b.innerHTML = html || '<p class="intro">Nic jsem nenašel. Zkus jiné slovo.</p>';
  bindAcc();
  b.querySelectorAll(".acc").forEach(a=>a.classList.add("open"));
};

refreshHome();
