window.makeLessonEngine=function(api){
const {save,addXp,speak,esc,buzz,onDone}=api;
const SLANG=window.SLANG||[],SENT=window.SENT||[],CHATS=api.CHATS;
const $=id=>document.getElementById(id);
const CAT_ORDER=['Everyday','Gen Z','Texting','Reactions','Streamer & TikTok','Gym','Food','People','Money & work'];
const byCat={};SLANG.forEach(x=>{(byCat[x[3]]=byCat[x[3]]||[]).push(x)});
const ORDER=[];{let added=true,r=0;while(added){added=false;for(const c of CAT_ORDER){const a=byCat[c]||[];if(a[r]){ORDER.push(a[r]);added=true}}r++}}
for(const c in byCat)if(!CAT_ORDER.includes(c))ORDER.push(...byCat[c]);
const N=ORDER.length;
const W=x=>({en:x[0],ru:x[1],ex:x[2],cat:x[3]});
const first=en=>en.split(' / ')[0].replace(/\s*\(.*\)$/,'').trim();
const norm=s=>String(s).toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9' -]/g,' ').replace(/\s+/g,' ').trim();
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n,not=[])=>shuf(a.filter(x=>!not.includes(x))).slice(0,n);

function wordsFor(i){const s=(i*3)%N;return[0,1,2].map(j=>W(ORDER[(s+j)%N]))}
function build(i){
seed=(i+1)*7919;
const boss=i%7===6,wk=Math.floor(i%84/7),stage=Math.floor(i/84);
let nw=wordsFor(i),rv=[];
const prevStart=(i*3)%N;
if(boss){const ws=[];for(let d=i-6;d<i;d++)if(d>=0)ws.push(...wordsFor(d));nw=pick(ws.length?ws:nw,3);rv=pick(ws,3,nw)}
else{const pool=[];for(let d=Math.max(0,i-10);d<i;d++)pool.push(...wordsFor(d));rv=pool.length?pick(pool,2):pick(ORDER.map(W).slice(N-10),2)}
const all=ORDER.map(W),others=w=>pick(all.filter(x=>x.en!==w.en&&x.ru!==w.ru),3);
const steps=[];
if(!boss)nw.forEach(w=>steps.push({k:'intro',w}));
const mc=(w,rev)=>{const o=shuf([w,...others(w)]);return rev?{k:'rev',w,o}:{k:'mc',w,o}};
steps.push(mc(nw[0]));
steps.push({k:'listen',w:nw[1],o:shuf([nw[1],...others(nw[1])])});
steps.push({k:'match',p:shuf([...nw,...rv]).slice(0,5)});
const weekS=SENT.filter(s=>stage===0?s[2]===wk:s[2]>=Math.min(11,wk)),slS=SENT.filter(s=>s[2]===-1);
const chatLines=CHATS.flatMap(c=>c.m.map(m=>[m[1].replace(/\*/g,''),m[2]])).filter(l=>l[0].split(' ').length<=9&&l[0].split(' ').length>=3);
const bs=[...pick(weekS.length?weekS:SENT,1),...pick(slS.concat(chatLines.map(l=>[l[0],l[1],-1])),1)];
steps.push(mkBuild(bs[0]));
const gaps=CHATS.flatMap(c=>c.m.map((m,j)=>({c,m,prev:c.m[j-1]}))).filter(x=>/\*/.test(x.m[1]));
const g=pick(gaps,1)[0];if(g)steps.push(mkGap(g,all));
steps.push(mc(nw[2],true));
if(bs[1])steps.push(mkBuild(bs[1]));
steps.push({k:'speak',t:nw[0].ex,w:nw[0]});
steps.push({k:'type',w:rv[0]||nw[1]});
if(boss){steps.push(mc(rv[1]||nw[0]));const g2=pick(gaps,1)[0];if(g2)steps.push(mkGap(g2,all));steps.push({k:'type',w:nw[2]})}
return{i,boss,nw,rv,steps,wk,stage}}
function mkBuild(s){const words=s[0].replace(/[?!.,]/g,'').split(' ').filter(Boolean);
const pool=SENT.flatMap(x=>x[0].replace(/[?!.,]/g,'').split(' ')).filter(w=>!words.map(norm).includes(norm(w)));
return{k:'build',ru:s[1],en:s[0],ans:words,tiles:shuf([...words,...pick([...new Set(pool)],Math.min(3,Math.max(2,9-words.length)))])}}
function mkGap(g,all){const mm=g.m[1].match(/\*([^*]+)\*/);const ans=mm[1];const line=g.m[1].replace(mm[0],'____').replace(/\*/g,'');
const opts=shuf([ans,...pick(all.map(x=>first(x.en)).filter(x=>norm(x)!==norm(ans)),3)]);
return{k:'gap',who:g.m[0],prev:g.prev,c:g.c,line,ans,ru:g.m[2],o:opts}}

let L=null,pos=0,sel=null,built=[],combo=0,maxCombo=0,correct=0,wrong=0,t0=0,checked=false,matchState=null,rec=null;
let AC=null;const tone=(ok)=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.connect(g);g.connect(AC.destination);const t=AC.currentTime;
if(ok){o.frequency.setValueAtTime(660,t);o.frequency.setValueAtTime(990,t+.09)}else{o.frequency.setValueAtTime(220,t);o.frequency.setValueAtTime(180,t+.1)}
o.type=ok?'triangle':'sawtooth';g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(ok?.18:.08,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.start(t);o.stop(t+.3)}catch(e){}};
const PRAISE=['Let\'s go!','Clean!','W answer','No cap, correct','You ate that','Big brain','Sheesh!','Facts'];
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

function open(i){L=build(i);pos=0;combo=0;maxCombo=0;correct=0;wrong=0;t0=Date.now();
$('lesson').classList.add('on');document.body.style.overflow='hidden';
$('lsTitle').textContent=L.boss?'Week check':'Day '+(i+1);render()}
function close(){$('lesson').classList.remove('on');document.body.style.overflow='';try{speechSynthesis.cancel()}catch(e){}try{rec&&rec.abort()}catch(e){}}
function bar(){$('lsBar').style.width=Math.round(pos/L.steps.length*100)+'%';$('lsCombo').textContent=combo>=2?combo+'x':'';$('lsCombo').classList.toggle('on',combo>=2)}
const foot=(label,enabled,id='lsCheck')=>`<button class="lbtn${enabled?' go':''}" id="${id}">${label}</button>`;
function render(){bar();checked=false;sel=null;built=[];matchState=null;
const st=L.steps[pos];const B=$('lsBody'),F=$('lsFoot');F.className='lfoot';
if(!st){return finish()}
if(st.k==='intro'){B.innerHTML=`<p class="lk">New word</p><div class="icard"><span class="tag2">${esc(st.w.cat)}</span><div class="ien">${esc(st.w.en)}</div><div class="iru">${esc(st.w.ru)}</div><div class="iex">“${esc(st.w.ex)}”</div><button class="say2" data-say="${esc(st.w.en+'. '+st.w.ex)}">${SPK}Listen</button></div><p class="hint">Повтори фразу вслух 2 раза.</p>`;F.innerHTML=foot('Got it',true,'lsNext');speak(first(st.w.en));return}
if(st.k==='mc'||st.k==='rev'){const q=st.k==='mc'?st.w.en:st.w.ru;B.innerHTML=`<p class="lk">${st.k==='mc'?'What does it mean?':'How do you say it?'}</p><div class="qbig">${esc(q)}</div>${st.k==='mc'?`<button class="say2 sm" data-say="${esc(first(st.w.en))}">${SPK}</button>`:''}<div class="opts">${st.o.map((o,j)=>`<button class="opt" data-o="${j}">${esc(st.k==='mc'?o.ru:o.en)}</button>`).join('')}</div>`;F.innerHTML=foot('Check',false);if(st.k==='mc')speak(first(st.w.en));return}
if(st.k==='listen'){B.innerHTML=`<p class="lk">Tap what you hear</p><button class="bigplay" data-say="${esc(first(st.w.en))}">${SPK}</button><button class="slow" data-slow="${esc(first(st.w.en))}">Slower</button><div class="opts">${st.o.map((o,j)=>`<button class="opt" data-o="${j}">${esc(o.en)}</button>`).join('')}</div>`;F.innerHTML=foot('Check',false);setTimeout(()=>speak(first(st.w.en)),250);return}
if(st.k==='match'){const L2=shuf(st.p.map((w,j)=>({j,t:w.en}))),R2=shuf(st.p.map((w,j)=>({j,t:w.ru})));matchState={a:null,done:0,n:st.p.length};
B.innerHTML=`<p class="lk">Match the pairs</p><div class="mgrid"><div>${L2.map(x=>`<button class="mt" data-side="l" data-j="${x.j}">${esc(x.t)}</button>`).join('')}</div><div>${R2.map(x=>`<button class="mt ru" data-side="r" data-j="${x.j}">${esc(x.t)}</button>`).join('')}</div></div>`;F.innerHTML='<p class="hint" style="margin:0;text-align:center">Нажми слово слева, потом перевод справа</p>';return}
if(st.k==='build'){B.innerHTML=`<p class="lk">Build it in English</p><div class="bubble">${esc(st.ru)}</div><div class="line" id="bLine"></div><div class="tiles" id="bTiles">${st.tiles.map((t,j)=>`<button class="tile" data-t="${j}">${esc(t)}</button>`).join('')}</div>`;F.innerHTML=foot('Check',false);return}
if(st.k==='gap'){const who=st.who==='a'?st.c.p[0]:'You';B.innerHTML=`<p class="lk">Finish the text</p><div class="thread2">${st.prev?`<div class="m2 ${st.prev[0]}">${esc(st.prev[1].replace(/\*/g,''))}</div>`:''}<div class="m2 ${st.who} gapm">${esc(st.line).replace('____','<span class="blank" id="blank">____</span>')}</div></div><p class="hint">${esc(who)} пишет: «${esc(st.ru)}»</p><div class="opts two">${st.o.map((o,j)=>`<button class="opt" data-o="${j}">${esc(o)}</button>`).join('')}</div>`;F.innerHTML=foot('Check',false);return}
if(st.k==='speak'){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;B.innerHTML=`<p class="lk">Say it out loud</p><div class="icard"><div class="ien sm">${esc(st.t)}</div><button class="say2" data-say="${esc(st.t)}">${SPK}Listen first</button></div><div class="micwrap">${SR?`<button class="mic" id="mic">${MIC}</button><p class="hint" id="micTxt">Нажми и скажи фразу</p>`:'<p class="hint">Скажи фразу вслух 3 раза, копируя интонацию.</p>'}</div>`;F.innerHTML=foot(SR?'Skip':'I said it',true,SR?'lsSkip':'lsSaid');return}
if(st.k==='type'){B.innerHTML=`<p class="lk">Type it in English</p><div class="qbig">${esc(st.w.ru)}</div><input id="tIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type here"><p class="hint">Подсказка: начинается на «${esc(first(st.w.en)[0])}»</p>`;F.innerHTML=foot('Check',false);const inp=$('tIn');inp.addEventListener('input',()=>{const b=$('lsCheck');b.classList.toggle('go',inp.value.trim().length>0)});inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&inp.value.trim())check()});setTimeout(()=>inp.focus(),100);return}}

function feedback(ok,ans,extra){checked=true;const F=$('lsFoot');
if(ok){correct++;combo++;maxCombo=Math.max(maxCombo,combo);addXp(2);tone(true);buzz()}else{wrong++;combo=0;tone(false);const st=L.steps[pos];if(!['intro','speak','match'].includes(st.k))L.steps.push({...st,o:st.o?shuf(st.o):st.o,tiles:st.tiles?shuf(st.tiles):st.tiles})}
bar();F.className='lfoot '+(ok?'ok':'no');
F.innerHTML=`<div class="fb"><b>${ok?PRAISE[Math.floor(Math.random()*PRAISE.length)]:'Not quite'}</b>${ans?`<span>${ok?'':'Correct: '}${esc(ans)}</span>`:''}${extra?`<small>${esc(extra)}</small>`:''}</div>${foot('Continue',true,'lsNext')}`}
function check(){if(checked)return;const st=L.steps[pos];
if(st.k==='mc'||st.k==='rev'||st.k==='listen'){if(sel===null)return;const ok=st.o[sel].en===st.w.en;document.querySelectorAll('.opt').forEach((b,j)=>{if(st.o[j].en===st.w.en)b.classList.add('right');else if(j===sel)b.classList.add('wrong')});
feedback(ok,st.k==='mc'?st.w.ru:st.w.en,st.w.ex);speak(first(st.w.en))}
else if(st.k==='build'){if(!built.length)return;const got=norm(built.map(j=>st.tiles[j]).join(' ')),want=norm(st.ans.join(' '));feedback(got===want,st.en,st.ru);speak(st.en)}
else if(st.k==='gap'){if(sel===null)return;const ok=norm(st.o[sel])===norm(st.ans);$('blank').textContent=st.ans;$('blank').classList.add(ok?'r':'w');feedback(ok,st.ans,st.ru);speak(st.line.replace('____',st.ans))}
else if(st.k==='type'){const v=norm($('tIn').value);if(!v)return;const alts=st.w.en.split(' / ').map(x=>norm(x.replace(/\(.*\)|\.\.\.|___/g,'')));const ok=alts.some(a=>a&&(v===a||v.replace(/^(i'm|im) /,'')===a.replace(/^(i'm|im) /,'')));$('tIn').classList.add(ok?'r':'w');feedback(ok,st.w.en,st.w.ex);speak(first(st.w.en))}}
function next(){pos++;render()}
function finish(){const secs=Math.round((Date.now()-t0)/1000),acc=Math.round(correct/Math.max(1,correct+wrong)*100);
const S=api.S,k=api.keyAt(L.i),a=S.days[k]||[],first_=!a.includes(0);if(first_){a.push(0);S.days[k]=a;addXp(10)}const bonus=Math.floor(maxCombo/3)*2;addXp(bonus);
let added=0;for(const w of L.nw){if(api.addCard(w.en,w.ru,w.ex,w.cat))added++}
save();bar();$('lsBar').style.width='100%';
$('lsBody').innerHTML=`<div class="done"><div class="burst">${Array.from({length:14},(_,j)=>`<i style="--a:${j*25.7}deg;--d:${(j%3)*60}ms"></i>`).join('')}<div class="trophy">${L.boss?'★':'✓'}</div></div><h3>${first_?(L.boss?'Week check cleared':'Checkpoint cleared'):'Lesson replayed'}</h3><p class="hint">${first_?'Ещё один шаг к '+api.target()+'.':'Повтор засчитан в XP.'}</p><div class="rs"><div><b>${acc}%</b>accuracy</div><div><b>${maxCombo}x</b>best combo</div><div><b>${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}</b>time</div></div>${added?`<p class="hint">Новых слов в карточках: +${added}</p>`:''}</div>`;
$('lsFoot').className='lfoot';$('lsFoot').innerHTML=foot('Continue',true,'lsEnd');onDone()}

function trySpeak(st){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;try{rec&&rec.abort()}catch(e){}
rec=new SR();rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=3;$('mic').classList.add('rec');$('micTxt').textContent='Listening…';
rec.onresult=e=>{const alts=[...e.results[0]].map(r=>norm(r.transcript));const want=norm(st.t).split(' ');const best=Math.max(...alts.map(a=>{const got=a.split(' ');return want.filter(w=>got.includes(w)).length/want.length}));
$('mic').classList.remove('rec');$('micTxt').textContent='You said: “'+e.results[0][0].transcript+'”';feedback(best>=.6,best>=.6?'':st.t,best>=.6?'Sounds American!':'Попробуй ещё раз на следующем шаге')};
rec.onerror=()=>{$('mic').classList.remove('rec');$('micTxt').textContent='Микрофон недоступен. Скажи вслух и нажми Skip.'};
rec.onend=()=>{const m=$('mic');if(m)m.classList.remove('rec')};
try{rec.start()}catch(e){$('micTxt').textContent='Микрофон недоступен. Скажи вслух и нажми Skip.'}}

function onClick(e){const b=e.target.closest('button');if(!b)return;const st=L&&L.steps[pos];
if(b.id==='lsX'){close();return}
if(b.dataset.say){speak(b.dataset.say);return}
if(b.dataset.slow){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(b.dataset.slow);u.lang='en-US';u.rate=.6;speechSynthesis.speak(u)}catch(e){}return}
if(b.id==='lsCheck'){check();return}
if(b.id==='lsNext'){if(st&&st.k==='intro'){/*learned*/}next();return}
if(b.id==='lsSkip'||b.id==='lsSaid'){if(b.id==='lsSaid'){correct++;combo++;maxCombo=Math.max(maxCombo,combo)}next();return}
if(b.id==='lsEnd'){close();api.after();return}
if(b.id==='mic'){trySpeak(st);return}
if(checked)return;
if(b.classList.contains('opt')){document.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=+b.dataset.o;$('lsCheck').classList.add('go');if(st.k==='gap')$('blank').textContent=st.o[sel];if(st.k==='listen'||st.k==='rev')speak(st.o[sel].en?first(st.o[sel].en):'');return}
if(b.classList.contains('tile')){const j=+b.dataset.t;if(b.parentElement.id==='bTiles'){built.push(j);b.classList.add('gone');const c=document.createElement('button');c.className='tile in';c.dataset.t=j;c.textContent=st.tiles[j];$('bLine').appendChild(c)}else{built=built.filter(x=>x!==j);b.remove();document.querySelector(`#bTiles [data-t="${j}"]`).classList.remove('gone')}$('lsCheck').classList.toggle('go',built.length>0);return}
if(b.classList.contains('mt')&&!b.classList.contains('ok')){const m=matchState;
if(m.a&&m.a.dataset.side!==b.dataset.side){const ok=m.a.dataset.j===b.dataset.j;
if(ok){[m.a,b].forEach(x=>{x.classList.remove('sel');x.classList.add('ok')});m.done++;combo++;maxCombo=Math.max(maxCombo,combo);correct++;addXp(1);tone(true);buzz();const w=st.p[+b.dataset.j];speak(first(w.en));bar();
if(m.done===m.n){checked=true;const F=$('lsFoot');F.className='lfoot ok';F.innerHTML=`<div class="fb"><b>All matched!</b></div>${foot('Continue',true,'lsNext')}`}}
else{wrong++;combo=0;tone(false);[m.a,b].forEach(x=>{x.classList.add('bad');setTimeout(()=>x.classList.remove('bad','sel'),450)});bar()}
m.a=null}else{document.querySelectorAll('.mt.sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');m.a=b;if(b.dataset.side==='l')speak(first(st.p[+b.dataset.j].en))}}}
$('lesson').addEventListener('click',onClick);
return{open,wordsFor,build,get cur(){return L&&L.steps[pos]}}};
