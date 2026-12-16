(function(){
let voices=[];const load=()=>{try{voices=speechSynthesis.getVoices()||[]}catch(e){}};load();try{speechSynthesis.onvoiceschanged=load}catch(e){}
const audio=new Audio();audio.preload='auto';
let tipShown=false;
function toast(t){const el=document.getElementById('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),3200)}
function fail(){toast('Нет звука? Выключи беззвучный режим и прибавь громкость')}
function web(t,rate){audio.src='https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&ttsspeed='+(rate<.8?'0.3':'1')+'&q='+encodeURIComponent(t.slice(0,190));return audio.play()}
function pick(list,alt){const m=list.filter(v=>/Aaron|Fred|Alex|Daniel|Guy|Google US English Male|Evan|Tom/i.test(v.name)),f=list.filter(v=>/Samantha|Nicky|Allison|Ava|Zoe|Google US English|Aria|Jenny/i.test(v.name));return(alt?m[0]:f[0])||list[alt&&list.length>1?1:0]}
window.yapSpeak=function(t,o){o=o||{};t=String(t||'').replace(/\*/g,'').trim();if(!t)return;const rate=o.rate||.92;
 if(!tipShown&&/iPhone|iPad/.test(navigator.userAgent)){tipShown=true;try{if(!localStorage.getItem('yap.tip')){localStorage.setItem('yap.tip','1');toast('Не слышно? Сними iPhone с беззвучного режима (переключатель сбоку)')}}catch(e){}}
 if(!voices.length)load();
 const en=voices.filter(v=>/^en[-_]US/i.test(v.lang)),list=en.length?en:voices.filter(v=>/^en/i.test(v.lang));
 if(!('speechSynthesis' in window)||!list.length){web(t,rate).catch(fail);return}
 try{audio.pause()}catch(e){}
 try{speechSynthesis.cancel()}catch(e){}
 const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=rate;const v=pick(list,o.alt);if(v)u.voice=v;
 let started=false;u.onstart=()=>{started=true};u.onerror=e=>{if(!started&&e.error!=='interrupted'&&e.error!=='canceled')web(t,rate).catch(fail)};
 speechSynthesis.speak(u);try{speechSynthesis.resume()}catch(e){}
 setTimeout(()=>{if(!started&&!speechSynthesis.speaking)web(t,rate).catch(fail)},900)};
window.yapSpeakQueue=function(lines){let i=0;const next=()=>{if(i>=lines.length)return;const [t,alt]=lines[i++];
 const en=voices.filter(v=>/^en/i.test(v.lang));if(!('speechSynthesis' in window)||!en.length){audio.onended=next;web(t,.95).catch(fail);return}
 const u=new SpeechSynthesisUtterance(String(t).replace(/\*/g,''));u.lang='en-US';u.rate=.95;const v=pick(en,alt);if(v)u.voice=v;u.onend=next;speechSynthesis.speak(u)};
 try{speechSynthesis.cancel()}catch(e){}audio.onended=null;next()};
})();
