{
const KEY="babyByAge.v1";
const root=document.documentElement;
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};

/* layout: the version of the page a scroll position belongs to */
let st={birth:"",stage:"",done:{},q:"",y:0,theme:"",layout:0};
const load=()=>{try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
load();
if(st.layout!==3){st.y=0;st.layout=3}

/* ---------- Age ---------- */
function age(b){
  if(!b)return null;
  const [y,m,d]=b.split("-").map(Number),n=new Date();
  let mo=(n.getFullYear()-y)*12+(n.getMonth()+1-m);if(n.getDate()<d)mo--;
  const days=Math.round((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(y,m-1,d))/864e5);
  return {mo,days};
}
/* The headline spells numbers out: the display face draws 11 like a Roman two */
const ONES="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const spell=t=>{t=t.replace(/\d+/g,n=>n<20?ONES[n]:["twenty","thirty"][Math.floor(n/10)-2]+(n%10?"-"+ONES[n%10]:""));return t[0].toUpperCase()+t.slice(1)};
const some=(n,w)=>n+" "+w+(n===1?"":"s");
function ageText(a){
  if(a.days===0)return "Born today";
  if(a.days<14)return some(a.days,"day")+" old";
  if(a.mo<3)return some(Math.floor(a.days/7),"week")+" old";
  if(a.mo<24)return some(a.mo,"month")+" old";
  const r=a.mo%12;
  return some(Math.floor(a.mo/12),"year")+(r?", "+some(r,"month"):"")+" old";
}
const stageFor=a=>!a||a.days<0?S[0]:S.find(s=>a.mo>=s.from&&a.mo<s.to)||S[S.length-1];
const now=()=>{const a=age(st.birth);return a?stageFor(a):null};
const shown=()=>S.find(s=>s.id===st.stage)||now()||S[0];

/* ---------- The scene: one toy on the shelf for each stage, by daylight or lamplight ---------- */
const still=matchMedia("(prefers-reduced-motion: reduce)");
function scene(){
  const box=$("scene"),src=`img/${shown().id}-${root.dataset.dsTheme}.webp`,top=box.lastElementChild;
  if(top&&top.dataset.src===src)return;
  const i=new Image();i.alt="";i.dataset.src=src;i.src=src;i.decoding="async";
  box.append(i);
  const show=()=>{
    if(i!==box.lastElementChild)return i.remove();
    i.classList.add("in");
    setTimeout(()=>{while(box.firstElementChild!==i&&i.isConnected)box.firstElementChild.remove()},still.matches?0:850);
  };
  (i.decode?i.decode():Promise.resolve()).then(show,show);
}

/* ---------- The measuring board ----------
   Length in cm by month: WHO 50th percentile, average of boys and girls.
   The board image is 11 units tall and its scale runs from 50 to 100 cm over the middle 9.5. */
const LEN=[[0,49.5],[3,60.6],[6,66.7],[9,71.1],[12,74.9],[18,81.5],[24,87.1],[36,95.6]];
const NAMES={0:"birth",3:"3 months",6:"6 months",9:"9 months",12:"1 year",18:"18 months",24:"2 years",36:"3 years"};
const pct=cm=>(.75+(cm-50)/50*9.5)/11*100;
function lenAt(m){
  const i=LEN.findIndex(p=>p[0]>=m);
  if(i<1)return i===0?LEN[0][1]:LEN[LEN.length-1][1];
  const [a,x]=LEN[i-1],[b,y]=LEN[i];
  return x+(y-x)*(m-a)/(b-a);
}
function drawRule(){
  const a=age(st.birth),s=shown(),p=$("rule");
  const m=a&&a.days>=0&&a.mo<36?Math.min(36,a.days/30.4375):null,cm=m===null?null:lenAt(m);
  if(!p.firstChild)p.innerHTML='<img src="img/ruler.webp" alt="" width="440" height="2200" loading="lazy">'+LEN.map(l=>`<div class="tick" data-m="${l[0]}" style="bottom:${pct(l[1])}%"><i>${NAMES[l[0]]}</i> <span>${Math.round(l[1])} cm</span></div>`).join("")+`<div class="tick now" style="bottom:${pct(50)}%"><i>Now</i> <span></span></div>`;
  p.querySelectorAll(".tick[data-m]").forEach(t=>{
    const k=+t.dataset.m;
    t.classList.toggle("here",k>=s.from&&k<=s.to);
    t.classList.toggle("covered",cm!==null&&Math.abs(lenAt(k)-cm)<3.6);
  });
  const n=p.querySelector(".now");n.hidden=cm===null;
  if(cm!==null){n.querySelector("span").textContent="about "+Math.round(cm)+" cm";n.dataset.to=pct(cm);if(p.classList.contains("seen"))n.style.bottom=pct(cm)+"%"}
  p.setAttribute("aria-label","Measuring board with typical lengths: "+LEN.map(l=>NAMES[l[0]]+" "+Math.round(l[1])+" cm").join(", ")+"."+(cm===null?"":" At your baby's age, about "+Math.round(cm)+" cm."));
}

/* ---------- The guide ---------- */
const CROSS='<svg class="ds-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 5.5l13 13m0-13-13 13"/></svg>';
const KINDS=[["today","Every day","daily"],["avoid","Avoid","avoid"],["food","Food","food"],["miles","Can do","miles"],["vax","Checkups and vaccines","vax"],["watch","Keep an eye on","watch"],["safe","Safety","safe"],["you","For you","you"],["ahead","Think ahead","ahead"]];
S.forEach(s=>s.vax.unshift(["U-checkups",s.check]));
const words=d=>`<b>${d[0]}</b>${d[1]?`<span class="d">${d[1]}</span>`:""}`;

function render(){
  const a=age(st.birth),cur=now(),s=shown(),away=cur&&s!==cur;
  const span=s.id==="24-36"?"2 to 3 years":s.id.replace("-"," to ")+" months";
  $("age").textContent=away||(!a&&st.stage)?spell(span):!a?"How old is your baby?":a.days<0?"Due soon":spell(ageText(a));
  $("line").textContent=away?(a.days<0?"Your baby is not born yet.":a.days===0?"Your baby was born today.":"Your baby is "+ageText(a)+"."):!a?"Add the birth date and the guide opens at the right age.":a.days<0?"Here is what the first three months look like.":a.mo>=36?"This guide ends at three years. Here is the last stage.":"Here is what matters at "+span+".";
  $("back").hidden=!away;if(away)$("back").textContent="Back to "+(a.days<0?"the first months":"now");

  $("stages").innerHTML=S.map(x=>`<button type="button" data-s="${x.id}" aria-pressed="${x===s}"${cur===x?' class="cur"':""}>${x.id}${cur===x?'<span class="vh"> (now)</span>':""}</button>`).join("");

  if(st.done.day!==today())st.done={day:today()};
  const dn=st.done[s.id]||[];
  $("today-list").innerHTML=s.daily.map((d,i)=>`<li><label><input type="checkbox" data-i="${i}" ${dn.includes(i)?"checked":""}><span>${words(d)}</span></label></li>`).join("");
  count(s);
  $("avoid-list").innerHTML=s.avoid.map(d=>`<li>${CROSS}<div>${words(d)}</div></li>`).join("");
  $("miles-sub").textContent="Most babies can do these by "+s.mby+" (CDC). If several are missing, mention it at the next checkup.";
  $("miles-list").innerHTML=s.miles.map(d=>`<li>${d[0]}</li>`).join("");
  for(const k of ["food","vax","watch","safe","you","ahead"])$(k+"-list").innerHTML=s[k].map(d=>`<li>${words(d)}</li>`).join("");
  $("you").hidden=!s.you.length;
  $("dock").querySelector('[href="#you"]').hidden=!s.you.length;
  $("pick").classList.toggle("set",!!a);
  drawRule();scene();
}
function count(s){
  const n=(st.done[s.id]||[]).length,all=n===s.daily.length;
  $("count").textContent=all?"All done for today":n+" of "+s.daily.length+" done";
  $("count").classList.toggle("all",all);
}
function go(id){st.stage=now()&&now().id===id?"":id;save();render()}

$("birth").value=st.birth||"";
$("birth").addEventListener("change",e=>{st.birth=e.target.value;st.stage="";save();render()});
$("back").addEventListener("click",()=>{st.stage="";save();render();$("stages").querySelector("[aria-pressed=true]").focus({preventScroll:true})});
$("stages").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;go(b.dataset.s);$("stages").querySelector("[aria-pressed=true]").focus({preventScroll:true})});
$("today-list").addEventListener("change",e=>{
  const s=shown(),i=+e.target.dataset.i,set=new Set(st.done[s.id]||[]);
  e.target.checked?set.add(i):set.delete(i);
  st.done[s.id]=[...set];save();count(s);
});

/* ---------- Search ---------- */
const all=S.flatMap(s=>KINDS.flatMap(([sec,name,k])=>s[k].map((d,i)=>({s,sec,name,d,i,text:d.join(" ").toLowerCase()}))));
function search(){
  const q=$("q").value.trim().toLowerCase();
  if(q.length<2){$("hits").innerHTML="";return}
  const here=shown(),r=all.filter(x=>x.text.includes(q)).sort((a,b)=>(b.s===here)-(a.s===here)).slice(0,12);
  $("hits").innerHTML=r.length?r.map(x=>`<button type="button" data-n="${all.indexOf(x)}"><small>${x.s.label}, ${x.name.toLowerCase()}</small>${words(x.d)}</button>`).join(""):`<p>Nothing on “${esc(q)}” yet. Try a single word, such as water or sleep.</p>`;
}
$("q").addEventListener("input",()=>{st.q=$("q").value;save();search()});
$("hits").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  const x=all[b.dataset.n];go(x.s.id);
  const li=$(x.sec+"-list").children[x.i];li.tabIndex=-1;li.focus({preventScroll:true});li.scrollIntoView({block:"center"});
});

/* ---------- Day and evening ---------- */
const dark=matchMedia("(prefers-color-scheme: dark)");
function theme(){
  const t=st.theme||(dark.matches?"night":"day");root.dataset.dsTheme=t;
  $("theme").setAttribute("aria-pressed",t==="night");
  scene();
  document.querySelector("meta[name=theme-color]").content=getComputedStyle(root).getPropertyValue("--wall").trim();
}
$("theme").addEventListener("click",()=>{st.theme=root.dataset.dsTheme==="night"?"day":"night";save();theme()});
dark.addEventListener("change",theme);

/* ---------- Which section is on screen ---------- */
const links=[...$("dock").children],secs=links.map(l=>$(l.hash.slice(1)));
let lit;
function spy(){
  const end=innerHeight+scrollY>=root.scrollHeight-4;
  let i=-1;secs.forEach((x,j)=>{if(!x.hidden&&(end||x.getBoundingClientRect().top<innerHeight*.4))i=j});
  if(i===lit)return;lit=i;
  links.forEach((l,j)=>j===i?l.setAttribute("aria-current","true"):l.removeAttribute("aria-current"));
  const l=links[i],d=$("dock");if(l&&d.scrollWidth>d.clientWidth)d.scrollTo({left:l.offsetLeft-(d.clientWidth-l.offsetWidth)/2});
}

theme();render();
$("q").value=st.q||"";search();

/* ---------- Things settle into place the first time they are seen ---------- */
const seen=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  seen.unobserve(e.target);e.target.classList.add("seen");
  const n=e.target.querySelector(".now");if(n&&n.dataset.to)n.style.bottom=n.dataset.to+"%";
}),{threshold:.35});
document.querySelectorAll(".thing,.rule").forEach(x=>seen.observe(x));

/* ---------- Come back to the same place ---------- */
let tm;
const keep=()=>{st.y=Math.round(scrollY);save()};
addEventListener("scroll",()=>{spy();clearTimeout(tm);tm=setTimeout(keep,200)},{passive:true});
addEventListener("resize",spy);
addEventListener("pagehide",keep);
document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState==="hidden")keep();
  else if(st.done.day!==today())render();
});
if("scrollRestoration" in history)history.scrollRestoration="manual";
const back=()=>{if(st.y)scrollTo({top:st.y,behavior:"instant"});spy()};
const y0=st.y;
back();
document.fonts&&document.fonts.ready.then(()=>{if(Math.abs(scrollY-y0)<400)back()});
addEventListener("pageshow",e=>{if(e.persisted){load();render()}});
}
