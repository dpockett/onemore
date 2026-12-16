window.makeLessonEngine=function(api){
const {save,addXp,speak,esc,buzz}=api;
const SLANG=window.SLANG||[],SENT=window.SENT||[],FIX=window.FIX||[],REPLY=window.REPLY||[],CHATS=api.CHATS;
const $=id=>document.getElementById(id);
const CAT_ORDER=['Everyday','From your FYP','Gen Z','Texting','Reactions','Streamer & TikTok','Gym','Food','People','Money & work'];
const byCat={};SLANG.forEach(x=>{(byCat[x[3]]=byCat[x[3]]||[]).push(x)});
const ORDER=[];{let added=true,r=0;while(added){added=false;for(const c of CAT_ORDER){const a=byCat[c]||[];if(a[r]){ORDER.push(a[r]);added=true}}r++}}
for(const c in byCat)if(!CAT_ORDER.includes(c))ORDER.push(...byCat[c]);
const N=ORDER.length,PER=4,PHASE=28;
const W=x=>({en:x[0],ru:x[1],ex:x[2],cat:x[3]});
const first=en=>en.split(' / ')[0].replace(/\s*\(.*\)$/,'').trim();
const norm=s=>String(s).toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9' -]/g,' ').replace(/\s+/g,' ').trim();
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n,not=[])=>shuf(a.filter(x=>!not.includes(x))).slice(0,n);
const wordsFor=i=>{const s=(i*PER)%N;return Array.from({length:PER},(_,j)=>W(ORDER[(s+j)%N]))};
const ALL=ORDER.map(W);
const ruOf=t=>{const n=norm(t);const x=ALL.find(w=>norm(first(w.en))===n||norm(w.en)===n);return x?x.ru:''};
const addTr=(st)=>{document.querySelectorAll('.opt').forEach((b,j)=>{if(b.querySelector('.otr'))return;let t='';if(st.k==='mc')t=st.o[j].en;else if(st.k==='rev'||st.k==='listen')t=st.o[j].ru;else if(st.k==='gap')t=ruOf(st.o[j]);if(t){const s=document.createElement('small');s.className='otr';s.textContent=t;b.appendChild(s)}})};
const others=w=>pick(ALL.filter(x=>x.en!==w.en&&x.ru!==w.ru),3);
const chatLines=()=>CHATS.flatMap(c=>c.m.map(m=>[m[1].replace(/\*/g,''),m[2],-1])).filter(l=>{const n=l[0].split(' ').length;return n>=3&&n<=9});
const gapsAll=()=>CHATS.flatMap(c=>c.m.map((m,j)=>({c,m,prev:c.m[j-1]}))).filter(x=>/\*/.test(x.m[1]));

function mkMc(w,rev){return{k:rev?'rev':'mc',w,o:shuf([w,...others(w)])}}
function mkListen(w){return{k:'listen',w,o:shuf([w,...others(w)])}}
function mkBuild(s){const words=s[0].replace(/[?!.,]/g,'').split(' ').filter(Boolean);
 const pool=SENT.flatMap(x=>x[0].replace(/[?!.,]/g,'').split(' ')).filter(w=>!words.map(norm).includes(norm(w)));
 return{k:'build',ru:s[1],en:s[0],ans:words,tiles:shuf([...words,...pick([...new Set(pool)],Math.min(3,Math.max(2,9-words.length)))])}}
function mkGap(g){const mm=g.m[1].match(/\*([^*]+)\*/);const ans=mm[1];const line=g.m[1].replace(mm[0],'____').replace(/\*/g,'');
 return{k:'gap',who:g.m[0],prev:g.prev,c:g.c,line,ans,ru:g.m[2],o:shuf([ans,...pick(ALL.map(x=>first(x.en)).filter(x=>norm(x)!==norm(ans)),3)])}}
function mkFix(f){return{k:'fix',words:f[0].split(' '),bad:f[1],fix:f[2],why:f[3],en:f[0]}}
function mkReply(r){const o=shuf(r[1].map((t,j)=>({t,ok:j===r[2]})));return{k:'reply',msg:r[0],o,why:r[3]}}
function mkDict(s){return{k:'dict',en:s[0],ru:s[1]}}
function mkSpeed(ws){const items=shuf(ws).slice(0,8).map((w,j)=>{const truth=j%2===0;const ru=truth?w.ru:others(w)[0].ru;return{en:first(w.en),ru,truth}});return{k:'speed',items:shuf(items)}}

function build(i,opt){opt=opt||{};seed=(i+1)*7919+(opt.test?13:0)+(opt.replay?Date.now()%997:0);
 if(opt.test){const p=opt.test-1,ws=[];for(let d=p*PHASE;d<(p+1)*PHASE;d++)ws.push(...wordsFor(d));const T=pick(ws,14);
  const st=[];T.slice(0,4).forEach(w=>st.push(mkMc(w)));T.slice(4,7).forEach(w=>st.push(mkMc(w,true)));T.slice(7,9).forEach(w=>st.push(mkListen(w)));
  st.push(mkFix(pick(FIX,1)[0]));st.push(mkReply(pick(REPLY,1)[0]));const g=pick(gapsAll(),1)[0];if(g)st.push(mkGap(g));
  st.push(mkDict(pick(SENT,1)[0]));T.slice(9,11).forEach(w=>st.push({k:'type',w}));st.push(mkFix(pick(FIX,1)[0]));
  return{i,test:opt.test,phase:p,steps:shuf(st),nw:[]}}
 const boss=i%7===6,stage=Math.floor(i/84),wk=Math.floor(i%84/7);
 let nw=wordsFor(i),rv=[];
 const prev=[];for(let d=Math.max(0,i-12);d<i;d++)prev.push(...wordsFor(d));
 if(boss){const ws=[];for(let d=i-6;d<i;d++)if(d>=0)ws.push(...wordsFor(d));rv=pick(ws.length?ws:prev,6)}else rv=pick(prev.length?prev:ALL.slice(N-12),3);
 const weekS=SENT.filter(s=>stage===0?s[2]===wk:s[2]>=Math.min(11,wk));const slS=SENT.filter(s=>s[2]===-1).concat(chatLines());
 const steps=[];
 const chk=[w=>mkMc(w),w=>mkListen(w),w=>mkMc(w,true),w=>mkMc(w)];
 nw.forEach((w,j)=>{steps.push({k:'intro',w});steps.push(chk[j](w))});
 steps.push({k:'match',p:shuf([...nw,...rv]).slice(0,6)});
 steps.push(mkReply(pick(REPLY,1)[0]));
 steps.push(mkBuild(pick(weekS.length?weekS:SENT,1)[0]));
 steps.push(mkFix(pick(FIX,1)[0]));
 const g=pick(gapsAll(),1)[0];if(g)steps.push(mkGap(g));
 steps.push(mkDict(pick(slS.length?slS:SENT,1)[0]));
 steps.push(mkSpeed([...nw,...rv,...pick(prev,4)]));
 steps.push(mkBuild(pick(slS,1)[0]));
 steps.push({k:'speak',t:nw[0].ex,w:nw[0]});
 steps.push({k:'type',w:rv[0]||nw[1]});
 if(boss){steps.push(mkFix(pick(FIX,1)[0]));steps.push(mkReply(pick(REPLY,1)[0]));rv.slice(1,4).forEach(w=>steps.push(mkMc(w,true)));steps.push(mkSpeed([...rv,...prev]));steps.push({k:'type',w:rv[1]||nw[2]})}
 return{i,boss,nw,rv,steps,wk,stage}}

let L=null,pos=0,sel=null,built=[],combo=0,maxCombo=0,correct=0,wrong=0,t0=0,checked=false,matchState=null,rec=null,gain=0,spd=null;
let AC=null;const tone=ok=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.connect(g);g.connect(AC.destination);const t=AC.currentTime;
 if(ok){o.frequency.setValueAtTime(660,t);o.frequency.setValueAtTime(990,t+.09)}else{o.frequency.setValueAtTime(220,t);o.frequency.setValueAtTime(180,t+.1)}
 o.type=ok?'triangle':'sawtooth';g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(ok?.18:.08,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.start(t);o.stop(t+.3)}catch(e){}};
const PRAISE=["Let's go!",'Clean!','W answer','No cap, correct','You ate that','Big brain','Sheesh!','Facts',"He's him",'Locked in'];
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const mult=()=>combo>=10?3:combo>=5?2:1;
const give=n=>{const v=n*mult();gain+=v;addXp(v)};

function open(i,opt){opt=opt||{};L=build(i,opt);L.opt=opt;pos=0;combo=0;maxCombo=0;correct=0;wrong=0;gain=0;t0=Date.now();
 $('lesson').classList.add('on');document.body.style.overflow='hidden';
 $('lsTitle').textContent=opt.test?'Skip test · Phase '+opt.test:L.boss?'Boss lesson '+(i+1):'Lesson '+(i+1);render()}
function close(){stopSpeed();$('lesson').classList.remove('on');document.body.style.overflow='';try{speechSynthesis.cancel()}catch(e){}try{rec&&rec.abort()}catch(e){}}
function bar(){$('lsBar').style.width=Math.round(pos/L.steps.length*100)+'%';const m=mult();$('lsCombo').textContent=combo>=2?combo+'x'+(m>1?' · XP×'+m:''):'';$('lsCombo').classList.toggle('on',combo>=2)}
const foot=(label,enabled,id='lsCheck')=>`<button class="lbtn${enabled?' go':''}" id="${id}">${label}</button>`;
function render(){bar();checked=false;sel=null;built=[];matchState=null;
const st=L.steps[pos];const B=$('lsBody'),F=$('lsFoot');F.className='lfoot';B.scrollTop=0;
if(!st)return finish();
if(st.k==='intro'){B.innerHTML=`<p class="lk">New word <span class="pill2">${esc(st.w.cat)}</span></p><div class="icard"><div class="ien">${esc(st.w.en)}</div><div class="iru">${esc(st.w.ru)}</div><div class="iex">“${esc(st.w.ex)}”</div><button class="say2" data-say="${esc(st.w.en+'. '+st.w.ex)}">${SPK}Listen</button></div><p class="hint">Скажи вслух 2 раза. Сейчас будет проверка.</p>`;F.innerHTML=foot('Got it',true,'lsNext');speak(first(st.w.en));return}
if(st.k==='mc'||st.k==='rev'){const q=st.k==='mc'?st.w.en:st.w.ru;B.innerHTML=`<p class="lk">${st.k==='mc'?'What does it mean?':'How do Americans say it?'}</p><div class="qbig">${esc(q)}</div>${st.k==='mc'?`<button class="say2 sm" data-say="${esc(first(st.w.en))}">${SPK}</button>`:''}<div class="opts">${st.o.map((o,j)=>`<button class="opt" data-o="${j}">${esc(st.k==='mc'?o.ru:o.en)}</button>`).join('')}</div>`;F.innerHTML=foot('Check',false);if(st.k==='mc')speak(first(st.w.en));return}
if(st.k==='listen'){B.innerHTML=`<p class="lk">Tap what you hear</p><button class="bigplay" data-say="${esc(first(st.w.en))}">${SPK}</button><button class="slow" data-slow="${esc(first(st.w.en))}">Slower</button><div class="opts">${st.o.map((o,j)=>`<button class="opt" data-o="${j}">${esc(o.en)}</button>`).join('')}</div>`;F.innerHTML=foot('Check',false);setTimeout(()=>speak(first(st.w.en)),250);return}
if(st.k==='match'){const L2=shuf(st.p.map((w,j)=>({j,t:w.en}))),R2=shuf(st.p.map((w,j)=>({j,t:w.ru})));matchState={a:null,done:0,n:st.p.length};
 B.innerHTML=`<p class="lk">Match the pairs</p><div class="mgrid"><div>${L2.map(x=>`<button class="mt" data-side="l" data-j="${x.j}">${esc(x.t)}</button>`).join('')}</div><div>${R2.map(x=>`<button class="mt ru" data-side="r" data-j="${x.j}">${esc(x.t)}</button>`).join('')}</div></div>`;F.innerHTML='<p class="hint" style="margin:0;text-align:center">Слово слева, потом перевод справа</p>';return}
if(st.k==='build'){B.innerHTML=`<p class="lk">Build it in English</p><div class="bubble">${esc(st.ru)}</div><div class="line" id="bLine"></div><div class="tiles" id="bTiles">${st.tiles.map((t,j)=>`<button class="tile" data-t="${j}">${esc(t)}</button>`).join('')}</div>`;F.innerHTML=foot('Check',false);return}
if(st.k==='gap'){B.innerHTML=`<p class="lk">Finish the text</p><div class="thread2">${st.prev?`<div class="m2 ${st.prev[0]}">${esc(st.prev[1].replace(/\*/g,''))}</div>`:''}<div class="m2 ${st.who} gapm">${esc(st.line).replace('____','<span class="blank" id="blank">____</span>')}</div></div><p class="hint">Смысл: «${esc(st.ru)}»</p><div class="opts two">${st.o.map((o,j)=>`<button class="opt" data-o="${j}">${esc(o)}</button>`).join('')}</div>`;F.innerHTML=foot('Check',false);return}
if(st.k==='fix'){B.innerHTML=`<p class="lk">Spot the mistake</p><p class="hint" style="margin-top:-6px">Нажми на неправильное слово</p><div class="fixs">${st.words.map((w,j)=>`<button class="fw" data-fw="${j}">${esc(w)}</button>`).join('')}</div>`;F.innerHTML='<p class="hint" style="margin:0;text-align:center">Как на IELTS: ищи ошибку в грамматике</p>';return}
if(st.k==='reply'){B.innerHTML=`<p class="lk">Reply like a local</p><div class="thread2"><div class="m2 a">${esc(st.msg)}</div></div><p class="hint">Какой ответ звучит как у американца?</p><div class="opts rp">${st.o.map((o,j)=>`<button class="opt rpo" data-o="${j}">${esc(o.t)}</button>`).join('')}</div>`;F.innerHTML=foot('Check',false);speak(st.msg,true);return}
if(st.k==='dict'){B.innerHTML=`<p class="lk">Type what you hear</p><button class="bigplay" data-say="${esc(st.en)}">${SPK}</button><button class="slow" data-slow="${esc(st.en)}">Slower</button><input id="tIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the sentence"><p class="hint">Диктант, как в IELTS Listening. Регистр и знаки не важны.</p>`;F.innerHTML=foot('Check',false);bindInput();setTimeout(()=>speak(st.en),300);return}
if(st.k==='speed'){spd={j:0,ok:0};B.innerHTML=`<p class="lk">Speed round <span class="pill2 hot">30 sec</span></p><div class="sbar"><i id="sTime"></i></div><div class="scard" id="sCard"></div><div class="sbtns"><button class="sb no" data-sp="0">✕ Wrong</button><button class="sb yes" data-sp="1">✓ Right</button></div><p class="hint" id="sScore">0 correct</p>`;F.innerHTML='<p class="hint" style="margin:0;text-align:center">Перевод верный? Отвечай быстро. Каждый верный ответ: +XP</p>';
 spdShow();requestAnimationFrame(()=>requestAnimationFrame(()=>{const t=$('sTime');if(t){t.style.transition='width 30s linear';t.style.width='0%'}}));spd.timer=setTimeout(spdEnd,30000);return}
if(st.k==='speak'){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;B.innerHTML=`<p class="lk">Say it out loud</p><div class="icard"><div class="ien sm">${esc(st.t)}</div><button class="say2" data-say="${esc(st.t)}">${SPK}Listen first</button></div><div class="micwrap">${SR?`<button class="mic" id="mic">${MIC}</button><p class="hint" id="micTxt">Нажми и скажи фразу</p>`:'<p class="hint">Скажи фразу вслух 3 раза, копируя интонацию.</p>'}</div>`;F.innerHTML=foot(SR?'Skip':'I said it',true,SR?'lsSkip':'lsSaid');return}
if(st.k==='type'){B.innerHTML=`<p class="lk">Type it in English</p><div class="qbig">${esc(st.w.ru)}</div><input id="tIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type here"><p class="hint">Подсказка: начинается на «${esc(first(st.w.en)[0])}»</p>`;F.innerHTML=foot('Check',false);bindInput();return}}
function bindInput(){const inp=$('tIn');inp.addEventListener('input',()=>{$('lsCheck').classList.toggle('go',inp.value.trim().length>0)});inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&inp.value.trim())check()});setTimeout(()=>inp.focus(),150)}
function spdShow(){const it=L.steps[pos].items[spd.j];if(!it)return spdEnd();const c=$('sCard');c.innerHTML=`<b>${esc(it.en)}</b><span>=</span><em>${esc(it.ru)}</em>`;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}
function stopSpeed(){if(spd&&spd.timer){clearTimeout(spd.timer);spd.timer=null}}
function spdEnd(){if(!spd||checked)return;stopSpeed();const n=L.steps[pos].items.length,ok=spd.ok,pass=ok>=Math.ceil(n*.6);checked=true;
 if(pass){correct++;combo++;maxCombo=Math.max(maxCombo,combo);tone(true)}else{wrong++;combo=0;tone(false)}bar();
 const F=$('lsFoot');F.className='lfoot '+(pass?'ok':'no');F.innerHTML=`<div class="fb"><b>${ok}/${n} in speed round</b><span>${ok===n?'Perfect run!':pass?'Fast and clean':'Почти! Эти слова повторятся в карточках'}</span></div>${foot('Continue',true,'lsNext')}`}
function spdAns(v){if(!spd||checked)return;const it=L.steps[pos].items[spd.j];if(!it)return;const ok=(v===1)===it.truth;
 const c=$('sCard');c.classList.add(ok?'r':'w');if(ok){spd.ok++;give(1);tone(true);buzz()}else tone(false);
 $('sScore').textContent=spd.ok+' correct';spd.j++;setTimeout(()=>{if(!checked){c.classList.remove('r','w');spdShow()}},260)}

function feedback(ok,ans,extra){checked=true;const F=$('lsFoot');
 if(ok){correct++;combo++;maxCombo=Math.max(maxCombo,combo);give(2);tone(true);buzz()}else{wrong++;combo=0;tone(false);const st=L.steps[pos];if(!L.opt.test&&!['intro','speak','match','speed'].includes(st.k))L.steps.push({...st,o:st.o?shuf(st.o):st.o,tiles:st.tiles?shuf(st.tiles):st.tiles})}
 bar();F.className='lfoot '+(ok?'ok':'no');
 F.innerHTML=`<div class="fb"><b>${ok?PRAISE[Math.floor(Math.random()*PRAISE.length)]:'Not quite'}</b>${ans?`<span>${ok?'':'Correct: '}${esc(ans)}</span>`:''}${extra?`<small>${esc(extra)}</small>`:''}</div>${foot('Continue',true,'lsNext')}`}
function lcsRatio(a,b){a=norm(a).split(' ');b=norm(b).split(' ');const m=a.length,n=b.length,d=Array.from({length:m+1},()=>Array(n+1).fill(0));
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=a[i-1]===b[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);return d[m][n]/Math.max(m,n)}
function check(){if(checked)return;const st=L.steps[pos];
 if(st.k==='mc'||st.k==='rev'||st.k==='listen'){if(sel===null)return;const ok=st.o[sel].en===st.w.en;document.querySelectorAll('.opt').forEach((b,j)=>{if(st.o[j].en===st.w.en)b.classList.add('right');else if(j===sel)b.classList.add('wrong')});addTr(st);feedback(ok,st.k==='mc'?st.w.ru:st.w.en,st.w.ex);speak(first(st.w.en))}
 else if(st.k==='build'){if(!built.length)return;const got=norm(built.map(j=>st.tiles[j]).join(' ')),want=norm(st.ans.join(' '));feedback(got===want,st.en,st.ru);speak(st.en)}
 else if(st.k==='gap'){if(sel===null)return;const ok=norm(st.o[sel])===norm(st.ans);$('blank').textContent=st.ans;$('blank').classList.add(ok?'r':'w');addTr(st);feedback(ok,st.ans,st.ru);speak(st.line.replace('____',st.ans))}
 else if(st.k==='reply'){if(sel===null)return;const ok=st.o[sel].ok;document.querySelectorAll('.opt').forEach((b,j)=>{if(st.o[j].ok)b.classList.add('right');else if(j===sel)b.classList.add('wrong')});feedback(ok,st.o.find(o=>o.ok).t,st.why);speak(st.o.find(o=>o.ok).t)}
 else if(st.k==='dict'){const v=$('tIn').value;if(!v.trim())return;const ok=lcsRatio(v,st.en)>=.85;$('tIn').classList.add(ok?'r':'w');feedback(ok,st.en,st.ru)}
 else if(st.k==='type'){const v=norm($('tIn').value);if(!v)return;const alts=st.w.en.split(' / ').map(x=>norm(x.replace(/\(.*\)|\.\.\.|___/g,'')));const ok=alts.some(a=>a&&(v===a||v.replace(/^(i'm|im) /,'')===a.replace(/^(i'm|im) /,'')));$('tIn').classList.add(ok?'r':'w');feedback(ok,st.w.en,st.w.ex);speak(first(st.w.en))}}
function next(){stopSpeed();pos++;render()}
function finish(){const secs=Math.round((Date.now()-t0)/1000),acc=Math.round(correct/Math.max(1,correct+wrong)*100),perfect=wrong===0;
 if(perfect&&!L.opt.test)give(5);const bonus=Math.floor(maxCombo/3)*2;if(bonus){gain+=bonus;addXp(bonus)}
 const res=api.onFinish({i:L.i,acc,test:L.opt.test,nw:L.nw,perfect});
 save();bar();$('lsBar').style.width='100%';
 let title,sub;
 if(L.opt.test){title=res.passed?'Phase unlocked!':'Not yet';sub=res.passed?`${acc}% · фаза пропущена, ты на уроке ${res.cp+1}`:`${acc}% · нужно 80%. Пройди уроки фазы и попробуй снова`}
 else{title=perfect?'Perfect lesson':res.first?(L.boss?'Boss cleared':'Lesson cleared'):'Replay done';sub=res.eta}
 $('lsBody').innerHTML=`<div class="done"><div class="burst">${Array.from({length:14},(_,j)=>`<i style="--a:${j*25.7}deg;--d:${(j%3)*60}ms"></i>`).join('')}<div class="trophy${L.opt.test&&!res.passed?' bad':''}">${L.opt.test?(res.passed?'⇪':'✕'):perfect?'★':'✓'}</div></div><h3>${title}</h3><p class="hint">${esc(sub||'')}</p><div class="rs four"><div><b>+${gain}</b>XP</div><div><b>${acc}%</b>accuracy</div><div><b>${maxCombo}x</b>combo</div><div><b>${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}</b>time</div></div>${res.added?`<p class="hint">Новых слов в карточках: +${res.added}</p>`:''}${res.today?`<p class="goalp">${esc(res.today)}</p>`:''}</div>`;
 $('lsFoot').className='lfoot';$('lsFoot').innerHTML=(res.canNext?foot('Next lesson →',true,'lsMore'):'')+`<button class="lbtn${res.canNext?'':' go'}" id="lsEnd" style="${res.canNext?'margin-top:10px':''}">${res.canNext?'Done for now':'Continue'}</button>`}

function trySpeak(st){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;try{rec&&rec.abort()}catch(e){}
 rec=new SR();rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=3;$('mic').classList.add('rec');$('micTxt').textContent='Listening…';
 rec.onresult=e=>{const alts=[...e.results[0]].map(r=>norm(r.transcript));const want=norm(st.t).split(' ');const best=Math.max(...alts.map(a=>{const got=a.split(' ');return want.filter(w=>got.includes(w)).length/want.length}));
  $('mic').classList.remove('rec');$('micTxt').textContent='You said: “'+e.results[0][0].transcript+'”';feedback(best>=.6,best>=.6?'':st.t,best>=.6?'Sounds American!':'Попробуй ещё раз позже')};
 rec.onerror=()=>{$('mic').classList.remove('rec');$('micTxt').textContent='Микрофон недоступен. Скажи вслух и нажми Skip.'};
 rec.onend=()=>{const m=$('mic');if(m)m.classList.remove('rec')};
 try{rec.start()}catch(e){$('micTxt').textContent='Микрофон недоступен. Скажи вслух и нажми Skip.'}}

function onClick(e){const b=e.target.closest('button');if(!b)return;const st=L&&L.steps[pos];
 if(b.id==='lsX'){close();api.after();return}
 if(b.dataset.say){speak(b.dataset.say);return}
 if(b.dataset.slow){window.yapSpeak(b.dataset.slow,{rate:.6});return}
 if(b.id==='lsCheck'){check();return}
 if(b.id==='lsNext'){next();return}
 if(b.id==='lsSkip'||b.id==='lsSaid'){if(b.id==='lsSaid'){correct++;combo++;maxCombo=Math.max(maxCombo,combo);give(1)}next();return}
 if(b.id==='lsEnd'){close();api.after();return}
 if(b.id==='lsMore'){close();api.after();setTimeout(()=>api.startNext(),60);return}
 if(b.id==='mic'){trySpeak(st);return}
 if(b.dataset.sp!==undefined){spdAns(+b.dataset.sp);return}
 if(checked)return;
 if(b.dataset.fw!==undefined){const j=+b.dataset.fw,ok=j===st.bad;document.querySelectorAll('.fw').forEach((x,k)=>{if(k===st.bad)x.classList.add('badw');if(k===j&&!ok)x.classList.add('miss')});
  const fixed=st.words.map((w,k)=>k===st.bad?(st.fix.startsWith('(')?st.fix.replace(/\(.*?\)\s*/,''):st.fix):w).join(' ').replace(/\s+/g,' ').trim();feedback(ok,'«'+st.words[st.bad]+'» → '+st.fix,st.why+' · '+fixed);return}
 if(b.classList.contains('opt')){document.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=+b.dataset.o;$('lsCheck').classList.add('go');if(st.k==='gap')$('blank').textContent=st.o[sel];if(st.k==='listen'||st.k==='rev')speak(first(st.o[sel].en));return}
 if(b.classList.contains('tile')){const j=+b.dataset.t;if(b.parentElement.id==='bTiles'){built.push(j);b.classList.add('gone');const c=document.createElement('button');c.className='tile in';c.dataset.t=j;c.textContent=st.tiles[j];$('bLine').appendChild(c)}else{built=built.filter(x=>x!==j);b.remove();document.querySelector(`#bTiles [data-t="${j}"]`).classList.remove('gone')}$('lsCheck').classList.toggle('go',built.length>0);return}
 if(b.classList.contains('mt')&&!b.classList.contains('ok')){const m=matchState;
  if(m.a&&m.a.dataset.side!==b.dataset.side){const ok=m.a.dataset.j===b.dataset.j;
   if(ok){[m.a,b].forEach(x=>{x.classList.remove('sel');x.classList.add('ok')});m.done++;combo++;maxCombo=Math.max(maxCombo,combo);correct++;give(1);tone(true);buzz();speak(first(st.p[+b.dataset.j].en));bar();
    if(m.done===m.n){checked=true;const F=$('lsFoot');F.className='lfoot ok';F.innerHTML=`<div class="fb"><b>All matched!</b></div>${foot('Continue',true,'lsNext')}`}}
   else{wrong++;combo=0;tone(false);[m.a,b].forEach(x=>{x.classList.add('bad');setTimeout(()=>x.classList.remove('bad','sel'),450)});bar()}
   m.a=null}else{document.querySelectorAll('.mt.sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');m.a=b;if(b.dataset.side==='l')speak(first(st.p[+b.dataset.j].en))}}}
$('lesson').addEventListener('click',onClick);
document.addEventListener('keydown',e=>{if(!L||!$('lesson').classList.contains('on'))return;const st=L.steps[pos];if(st&&st.k==='speed'&&!checked){if(e.key==='ArrowLeft')spdAns(0);if(e.key==='ArrowRight')spdAns(1)}});
return{open,wordsFor,build,PHASE,get cur(){return L&&L.steps[pos]}}};
