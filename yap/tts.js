(function(){
let voices=[];const load=()=>{try{voices=speechSynthesis.getVoices()||[]}catch(e){}};load();try{speechSynthesis.onvoiceschanged=load}catch(e){}
let IDX=null;fetch('audio/index.json').then(r=>r.json()).then(a=>{IDX=new Set(a)}).catch(()=>{IDX=new Set()});
const audio=new Audio();audio.preload='auto';try{audio.preservesPitch=true}catch(e){}
const enc=new TextEncoder();
const fnv=s=>{let h=0x811c9dc5;for(const b of enc.encode(s)){h^=b;h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};
const norm=t=>String(t).replace(/\*/g,'').replace(/\s+/g,' ').trim().replace(/[.!?…]+$/,'').trim().toLowerCase();
const has=t=>IDX&&IDX.has(fnv(norm(t)));
function toast(t){const el=document.getElementById('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),3200)}
let warned=false;const fail=()=>{if(warned)return;warned=true;toast('Нет звука? Выключи беззвучный режим и прибавь громкость')};
function plan(t){const seg=String(t).replace(/\*/g,'').split(/(?<=[.!?])\s+/).filter(Boolean),out=[];let i=0;
 while(i<seg.length){let took=false;for(let j=seg.length;j>i;j--){const s=seg.slice(i,j).join(' ');if(has(s)){out.push({f:fnv(norm(s))});i=j;took=true;break}}if(!took){out.push({t:seg[i]});i++}}return out}
function pick(list,alt){const m=list.filter(v=>/Aaron|Fred|Alex|Daniel|Guy|Male|Evan|Tom/i.test(v.name)),f=list.filter(v=>/Samantha|Nicky|Allison|Ava|Zoe|Google US English|Aria|Jenny/i.test(v.name));return(alt?m[0]:f[0])||list[0]}
function synth(t,rate,alt,done){const en=voices.filter(v=>/^en/i.test(v.lang));if(!('speechSynthesis' in window)||!en.length){done&&done();return false}
 const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=rate;const v=pick(en.filter(v=>/^en[-_]US/i.test(v.lang)).length?en.filter(v=>/^en[-_]US/i.test(v.lang)):en,alt);if(v)u.voice=v;u.onend=()=>done&&done();u.onerror=()=>done&&done();speechSynthesis.speak(u);return true}
let token=0;
function run(steps,rate,alt){const my=++token;let k=0;const next=()=>{if(my!==token||k>=steps.length)return;const s=steps[k++];
 if(s.f){audio.onended=next;audio.src='audio/'+s.f+'.mp3';audio.playbackRate=rate<.8?.75:1;const p=audio.play();if(p&&p.catch)p.catch(()=>{fail()})}
 else{if(!synth(s.t,rate,s.alt!==undefined?s.alt:alt,next)){if(k===1&&steps.length===1)fail();next()}}};
 try{audio.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}next()}
window.yapSpeak=function(t,o){o=o||{};if(!t)return;run(plan(t),o.rate||.95,o.alt)};
window.yapSpeakQueue=function(lines){run(lines.flatMap(([t,alt])=>plan(t).map(s=>(s.alt=alt,s))),.95,false)};
})();
