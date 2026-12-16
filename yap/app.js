{
const KEY='yap.v1',DAY=864e5,INT=[0,1,3,7,14,30,60],SPAN=84,TXP=10,LVXP=150;
const dayOf=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime();
const today=()=>dayOf(new Date()),kOf=t=>dayOf(new Date(t+DAY/2));
const SLANG=window.SLANG||[];
const SEED=[["gonna","собираюсь (going to)","I'm gonna hit the gym later.","slang"],["wanna","хочу (want to)","Wanna grab some food?","slang"],["What's up?","Как дела? Что нового?","Hey man, what's up?","slang"],["No worries","Без проблем, не за что","Sorry I'm late. — No worries.","slang"],["I'm down","Я в деле, я за","Football tomorrow? — I'm down.","slang"],["hang out","тусоваться, проводить время","Wanna hang out this weekend?","slang"],["legit","реально, по-настоящему","This site is legit good.","slang"],["That's fire","Это огонь","Your new design is fire.","slang"],["No cap","Без шуток, честно","Best workout ever, no cap.","slang"],["lowkey","немного, втайне","I lowkey want to move to LA.","slang"],["Bet","Договорились, окей","See you at 7? — Bet.","slang"],["vibe","атмосфера, настроение","This place has a good vibe.","slang"],["I'm dead","Я умер со смеху","That video... I'm dead.","slang"],["touch grass","выйди на улицу, отлипни от экрана","Bro, go touch grass.","slang"],["say less","понял, можешь не продолжать","Pizza after the gym? — Say less.","slang"],["It's giving...","выглядит как..., даёт вайб...","This logo? It's giving luxury.","slang"],["figure out","разобраться, понять","I'll figure it out.","phrasal verb"],["show up","прийти, появиться","He didn't show up to practice.","phrasal verb"],["work out","тренироваться; получиться","I work out four times a week.","phrasal verb"],["come up with","придумать","I came up with a new logo idea.","phrasal verb"],["I'm looking forward to it","Жду с нетерпением","I'm looking forward to working with you.","work"],["deadline","крайний срок","What's the deadline for the project?","work"],["Let me know","Дай знать, сообщи","Let me know if you have any questions.","work"],["quote","расчёт цены, смета","I'll send you a quote today.","work"],["turnaround time","срок выполнения","The turnaround time is 7 days.","work"],["Sounds good","Звучит отлично, договорились","Call at 5? — Sounds good.","work"],["She lives in Rivne","Она живёт в Ровно (he/she/it + s)","He works as a designer.","grammar"],["Have you ever been to...?","Ты когда-нибудь был в...?","Have you ever been to New York?","grammar"]];

const STAGES=[
{from:'A2',to:'B1',c:'#d4ff3f',ph:[["Zero mistakes","Фундамент без ошибок"],["Talk like a local","Говорю как американец"],["Freedom","Свобода в простом разговоре"]],
wt:["Present Simple и -s: о себе","Past Simple и неправильные глаголы","Будущее: will, going to, планы","Вопросы, short answers, small talk","Present Perfect vs Past Simple","Фразовые глаголы: базовые","Связки: like, you know, I mean","Английский для клиентов","Условные предложения и советы","Сторителлинг как у блогеров","Созвон с клиентом","Финал: видео о себе на 1 минуту"]},
{from:'B1',to:'B2',c:'#7b5cff',ph:[["Level up","Грамматика без пауз"],["Real talk","Мнения, споры, юмор"],["Pro mode","Английский для работы и контента"]],
wt:["Past Continuous и Past Perfect","Модальные: should, might, could, must","Reported speech: пересказ чужих слов","Passive voice в жизни и рекламе","Gerund vs infinitive","Идиомы на каждый день","Фразовые глаголы 2","Мнение и спор: I'd argue that...","Переговоры о цене со клиентом","Gen Z сленг в TikTok и Reels","Подкасты на скорости носителя","Финал: питч своих услуг на 2 минуты"]},
{from:'B2',to:'C1',c:'#ff4d8d',ph:[["Native flow","Звучать естественно"],["Culture","Юмор, сарказм, культура"],["Creator","Английский для контента"]],
wt:["Mixed conditionals","Инверсия и эмфаза: Never have I...","Продвинутые связки и переходы","Коллокации: как говорят носители","Вежливость и hedging","Сарказм и американский юмор","Сторителлинг для Reels и YouTube","Новости и мнения: обсуждаем тренды","Презентации и выступления","Акценты: Нью-Йорк, Лос-Анджелес, Юг","Сериалы без субтитров","Финал: подкаст-эпизод на 5 минут"]},
{from:'C1',to:'C2',c:'#2fd6ff',ph:[["Nuance","Оттенки смысла и регистр"],["Wordplay","Игра слов и отсылки"],["Native","Как родной"]],
wt:["Регистр: от сленга до делового","Синонимы и оттенки смысла","Игра слов и каламбуры","Поп-культура и отсылки","Стендап-комедия","Убеждение и риторика","Пишем как нативные авторы","Интервью и дебаты","Импровизация без подготовки","Тонкая настройка акцента","Длинный контент: 15+ минут","Финал: 5-минутное видео без сценария"]}];
const ALL=SPAN*STAGES.length;
const WEEK=[["Sunday","Review + quiz","Пройди квиз и повтори все карточки"],["Monday","Grammar in real talk","Напиши Claude «урок»: 10 фраз на правило недели"],["Tuesday","Slang day","Открой Learn → Slang, выучи 5 новых и придумай с каждым фразу"],["Wednesday","English for work","Напиши сообщение клиенту из США и дай Claude проверить"],["Thursday","Accent day","Clips → акцент: 2 минуты shadowing за носителем"],["Friday","Chat day","Прочитай 2 переписки в Chats вслух, потом «поговорим» с Claude"],["Saturday","Movie & YouTube","Clips → сцена из сериала, выпиши 3 фразы"]];
const TASKS=[["Lessons in YAP","Минимум 1 урок · цель по темпу выше",10],["Flashcards","Повтори карточки на сегодня",5],["Clip + shadow","Clips: видео, повторяй вслух",10],["Chat with Claude","Напиши Claude «урок» или «поговорим»",15]];

const CHATS=[
{id:'c1',t:'Weekend plans',lv:'A2',p:['Jake','You'],c:'#d4ff3f',m:[
['a',"yo *what's up*, you free this weekend?","Йо, как дела, свободен на выходных?"],
['b',"*lowkey* yeah, why?","Вроде да, а что?"],
['a',"thinking gym then we *grab a bite*. *you down*?","Думаю, зал, потом перекусим. Ты в деле?"],
['b',"*bet*. what time?","Договорились. Во сколько?"],
['a',"like 11?","Где-то в 11?"],
['b',"*say less*. see you there","Понял, без лишних слов. Увидимся там"]]},
{id:'c2',t:'Rating my new website',lv:'B1',p:['Mia','You'],c:'#ff4d8d',m:[
['a',"*ngl* this website *goes hard*","Не буду врать, этот сайт очень крутой"],
['b',"*fr*? I wasn't sure about the colors","Серьёзно? Я не был уверен насчёт цветов"],
['a',"nah the colors are *a whole vibe*. *it's giving* Apple","Не, цвета прям вайб. Выглядит как Apple"],
['b',"okay that's a *W*","Окей, это победа"],
['a',"the loading speed tho... kinda *mid*","Но скорость загрузки... так себе"],
['b',"*valid*. I'll fix it tonight","Справедливо. Исправлю сегодня вечером"]]},
{id:'c3',t:'Gym bros',lv:'B1',p:['Chris','You'],c:'#2fd6ff',m:[
['a',"bro you're getting *swole*","Бро, ты становишься здоровым"],
['b',"nah I'm still *bulking* lol","Не, я ещё на массе, лол"],
['a',"your arms are *lowkey* insane","Руки у тебя, если честно, безумные"],
['b',"appreciate it man, been *locked in* for 3 months","Спасибо, бро, я 3 месяца полностью в процессе"],
['a',"*leg day* today. no excuses","Сегодня день ног. Без отмазок"],
['b',"ugh. *leg day hits different*","Ух. День ног — это отдельный вид боли"]]},
{id:'c4',t:'Spill the tea',lv:'B1',p:['Ashley','You'],c:'#ffc83d',m:[
['a',"did you see Jake's story??","Ты видел сторис Джейка??"],
['b',"no, *spill the tea*","Нет, рассказывай"],
['a',"he said he was in Miami but got *caught in 4K* at the mall","Сказал, что в Майами, а его спалили в торговом центре"],
['b',"*no way*. that's so *sus*","Не может быть. Это очень подозрительно"],
['a',"and then he deleted it *lmao*","А потом удалил, ахах"],
['b',"he's *cooked* *fr*","Ему конец, реально"]]},
{id:'c5',t:'Client: push the launch',lv:'B1',p:['Sarah (client)','You'],c:'#ffffff',m:[
['a',"Hey Danya, *quick question* about the timeline","Привет, Даня, быстрый вопрос по срокам"],
['b',"Sure, *what's up*?","Конечно, что такое?"],
['a',"Can we *push* the launch to Friday?","Можем перенести запуск на пятницу?"],
['b',"*Totally doable*. I'll *keep you posted*","Вполне реально. Буду держать в курсе"],
['a',"Awesome, I *appreciate the flexibility*","Супер, ценю гибкость"],
['b',"*No worries*, *happy to help*","Без проблем, рад помочь"]]},
{id:'c6',t:'Late again',lv:'A2',p:['Tyler','You'],c:'#d4ff3f',m:[
['a',"*where you at*?","Ты где?"],
['b',"*omw*, 5 min","Уже еду, 5 минут"],
['a',"you said that 20 min ago *lmao*","Ты это говорил 20 минут назад, ахах"],
['b',"*my bad*, traffic is insane","Моя вина, пробки безумные"],
['a',"*it's all good*, we're saving you a seat","Всё нормально, держим тебе место"]]},
{id:'c7',t:'Hyping a friend',lv:'B2',p:['Leo','You'],c:'#7b5cff',m:[
['b',"yo your new reel is *fire*","Йо, твой новый рилс огонь"],
['a',"thanks bro, *took me forever* to edit","Спасибо, бро, монтировал вечность"],
['b',"those transitions are crazy. you *ate that*","Переходы безумные. Ты разнёс"],
['a',"stop, you're *gassing me up*","Хватит, ты меня перехваливаешь"],
['b',"*no cap*, you're gonna *blow up*","Без шуток, ты скоро взорвёшь интернет"],
['a',"*from your lips to God's ears*","Твои бы слова да Богу в уши"]]},
{id:'c8',t:'Drained',lv:'B2',p:['Emma','You'],c:'#2fd6ff',m:[
['a',"*you good*? you've been quiet","Ты в порядке? Ты какой-то тихий"],
['b',"honestly I'm *drained*, been *grinding* all week","Честно, я выжат, пахал всю неделю"],
['a',"you need a *reset day* *fr*","Тебе реально нужен день перезагрузки"],
['b',"yeah, gonna *touch grass* tomorrow","Да, завтра пойду на улицу"],
['a',"proud of you for taking a break, *that's huge*","Горжусь, что ты делаешь перерыв, это важно"]]},
{id:'c9',t:'Best burger in town',lv:'A2',p:['Nate','You'],c:'#ffc83d',m:[
['a',"this burger is *bussin*","Этот бургер нереально вкусный"],
['b',"told you, this spot is *underrated*","Говорил же, это место недооценено"],
['a',"*lowkey* the best in town","Пожалуй, лучший в городе"],
['b',"*facts*","Факт"],
['a',"next time *it's on me*","В следующий раз я угощаю"]]},
{id:'c10',t:'Disagreeing politely',lv:'C1',p:['Mark (partner)','You'],c:'#ffffff',m:[
['a',"*I hear you*, but I'm *not sold on* that idea","Я тебя понимаю, но меня эта идея не убедила"],
['b',"*fair*. what's *bugging you*?","Справедливо. Что тебя смущает?"],
['a',"it feels a bit *over the top* for our audience","Для нашей аудитории это немного чересчур"],
['b',"*that's a valid point*. let's *tone it down*","Это разумный аргумент. Давай сделаем сдержаннее"],
['a',"*works for me*. let's *circle back* tomorrow","Меня устраивает. Вернёмся к этому завтра"]]},
{id:'c11',t:'Roasting (just jokes)',lv:'C1',p:['Squad','You'],c:'#ff4d8d',m:[
['a',"bro dressed like a substitute teacher today","Бро сегодня одет как учитель на замене"],
['b',"*I'm crying*","Я рыдаю от смеха"],
['a',"*nah* he's got *main character energy* tho","Не, ну энергия главного героя у него есть"],
['b',"main character? he's an *NPC* today","Главный герой? Сегодня он NPC"],
['a',"*y'all* are so mean *lmao*","Вы все такие злые, ахах"]]},
{id:'c13',t:'FC pack opening',lv:'B1',p:['Ryan','You'],c:'#2fd6ff',m:[
['a',"bro I just packed a *walkout*","Бро, мне только что выпала карточка с выходом"],
['b',"*no way*, who is it?","Не может быть, кто?"],
['a',"Dybala. *insane pack luck* fr","Дибала. Безумное везение реально"],
['b',"did you finish the *SBC* tho?","А SBC ты доделал?"],
['a',"nah, 4-3-3 is *the meta* rn, I need him in midfield","Не, 4-3-3 сейчас самая сильная схема, он мне нужен в полузащите"],
['b',"*he's him*. *W*","Он тот самый. Победа"]]},
{id:'c14',t:'OG Fortnite squad',lv:'B1',p:['Kai','You'],c:'#d4ff3f',m:[
['a',"*where we dropping*?","Куда прыгаем?"],
['b',"Tilted. *OG* vibes","Тилтед. Олдскульный вайб"],
['a',"bet. don't *sweat* too hard lol","Договорились. Только не потей слишком, лол"],
['b',"I'm *carrying* this squad today","Сегодня я тащу эту команду"],
['a',"you died to *lag* last time *lmao*","Ты в прошлый раз умер из-за лага, ахах"],
['b',"*take me back* to chapter 2","Верните меня во вторую главу"]]},
{id:'c15',t:'UFC night',lv:'B2',p:['Marcus','You'],c:'#ff4d8d',m:[
['a',"did you watch UFC last night?","Смотрел UFC вчера?"],
['b',"yeah bro, he *got rocked* in round one","Да, бро, его потрясло в первом раунде"],
['a',"thought he was gonna *tap out*","Думал, он сдастся"],
['b',"nah, he came back and got the *KO*. *that's cold*","Не, он вернулся и нокаутировал. Это хладнокровно"],
['a',"he's *pound for pound* the best rn","Сейчас он лучший вне весовых категорий"],
['b',"*facts*. *in his prime* for sure","Факт. Точно на пике формы"]]},
{id:'c12',t:'Situationship talk',lv:'B2',p:['Jess','You'],c:'#7b5cff',m:[
['a',"so are you two dating or what?","Так вы встречаетесь или как?"],
['b',"*idk*, it's more of a *situationship*","Не знаю, это скорее отношения без статуса"],
['a',"he *left you on read* twice. *red flag*","Он дважды прочитал и не ответил. Тревожный знак"],
['b',"*ngl* that gave me *the ick*","Не буду врать, меня это оттолкнуло"],
['a',"you deserve a *green flag*, *periodt*","Ты заслуживаешь нормального человека, и точка"]]}];

const CLIPS=[
["Slang explained","Gen Z и американский сленг с примерами","american slang explained"],
["Gen Z slang shorts","Короткие ролики по 30–60 секунд","gen z slang #shorts"],
["American accent","Звуки R, flap T, связки слов","rachel's english american accent"],
["Shadowing practice","Повторяй за носителем вслух","american english shadowing practice"],
["Friends: scenes","Сцены из «Друзей» с субтитрами","friends scene with english subtitles"],
["The Office: scenes","Живой офисный юмор","the office us best scenes"],
["Street interviews","Как говорят обычные американцы","american street interview"],
["English for freelancers","Созвоны и переписка с клиентами","english for freelancers client call"],
["Podcast clips","Разговорный английский на слух","all ears english podcast"],
["Fitness talk","Зал и тренировки на английском","gym vocabulary english"]];

let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
const fresh=()=>({cards:SEED.map((c,i)=>({id:'s'+i,en:c[0],ru:c[1],ex:c[2],t:c[3],box:0,due:0})),days:{},xpDay:{},xp:0,reviews:0,start:today()});
if(!S||!Array.isArray(S.cards))S=fresh();
S.chats=S.chats||{};S.clips=S.clips||[];S.xpDay=S.xpDay||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const addXp=n=>{const k=today();S.xp=Math.max(0,S.xp+n);S.xpDay[k]=Math.max(0,(S.xpDay[k]||0)+n)};
const speak=(t,alt)=>window.yapSpeak(t,{alt});
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}};

const dIdx=()=>Math.round((today()-S.start)/DAY),keyAt=i=>kOf(S.start+i*DAY),dn=k=>(S.days[k]||[]).length;
S.ld=S.ld||{};S.goal=S.goal||2;
if(S.cp===undefined)S.cp=Object.keys(S.days).filter(k=>(S.days[k]||[]).includes(0)).length;
const cl=k=>(S.ld[k]||0)>0||(S.days[k]||[]).includes(0);
const curStage=()=>Math.min(STAGES.length-1,Math.floor(S.cp/SPAN));
function streaks(){let best=0,run=0,prev=null;const ks=new Set([...Object.keys(S.days),...Object.keys(S.ld)]);for(const k of [...ks].filter(k=>cl(k)).map(Number).sort((a,b)=>a-b)){run=prev!==null&&Math.round((k-prev)/DAY)===1?run+1:1;best=Math.max(best,run);prev=k}
let cur=0,t=today();if(!cl(t))t=kOf(t-DAY);while(cl(t)){cur++;t=kOf(t-DAY)}return{cur,best}}
const cpsIn=st=>Math.max(0,Math.min(SPAN,S.cp-st*SPAN));
const cpsAll=()=>S.cp;
const todayN=()=>S.ld[today()]||0;
function etaTxt(){const st=curStage(),G=STAGES[st],left=SPAN-cpsIn(st);if(left<=0)return G.to+' reached!';const d=Math.ceil(left/S.goal);return `${left} lessons to ${G.to} · ~${d} ${d===1?'day':'days'} at ${S.goal}/day`}

function head(){const st=curStage(),G=STAGES[st],cp=cpsIn(st),p=Math.round(cp/SPAN*100);
$('lvName').innerHTML=`${G.from} <span style="color:${G.c}">→</span> ${G.to}`;
$('sStreak').textContent=streaks().cur;$('sXp').textContent=S.xp;$('lvPct').textContent=p+'%';$('lvBar').style.width=Math.max(p,2)+'%';$('lvBar').style.background=G.c;
$('lvLeft').textContent=etaTxt();
$('lvLvl').textContent='Level '+(1+Math.floor(S.xp/LVXP))}

let viewStage=null;
function renderPath(){const cs=curStage();if(viewStage===null)viewStage=cs;const st=viewStage,G=STAGES[st];
$('stg').innerHTML=STAGES.map((g,i)=>`<button data-s="${i}" aria-selected="${i===st}" class="${i>cs?'lk':''}">${g.from} → ${g.to}</button>`).join('');
let h='';
for(let j=0;j<SPAN;j++){const i=st*SPAN+j;
if(j%28===0){const ph=j/28,p=G.ph[ph],gp=st*3+ph,end=(gp+1)*28,dark=G.c==='#7b5cff';h+=`<div class="unit" style="background:${G.c};color:${dark?'#fff':'#0a0a0a'}"><small>${G.from}→${G.to} · Phase ${ph+1} · уроки ${i+1}–${i+28}</small><b>${p[0]}</b><span style="font-weight:600;font-size:14px">${p[1]}</span>${S.cp<end?`<button class="tbtn" data-test="${gp+1}">Знаешь это? Сдай тест и перепрыгни →</button>`:''}</div>`}
if(j%7===0)h+=`<div class="wk">Unit ${j/7+1}<span>${G.wt[j/7]}</span></div>`;
const done=i<S.cp,cur=i===S.cp,boss=j%7===6;
const c=done?'n-done':cur?'n-today':'n-lock';
const x=Math.round(Math.sin(j*.85)*22)+22;
const lab=cur?`<span class="you">YOU ARE HERE</span><b>Lesson ${i+1}${boss?' · Boss':''}</b>`:`<b>Lesson ${i+1}${boss?' · Boss':''}</b>`;
const sub=done?'Done · tap to replay':cur?'Tap to start · ~10 min':'Locked';
h+=`<div class="nd ${c}${boss?' n-boss':''}" style="margin-left:${x}%"${cur?' id="here"':''}><button class="dot" data-d="${i}" aria-label="Lesson ${i+1}">${done?'✓':boss?'★':i+1}</button><div class="lab">${lab}<span class="mut">${sub}</span></div></div>`}
$('path').innerHTML=h+`<div class="fin" style="border-color:${G.c}"><b style="color:${G.c}">${G.to} unlocked</b><span class="mut">${st<STAGES.length-1?'Дальше: '+STAGES[st+1].from+' → '+STAGES[st+1].to:'Уровень носителя. Дальше: IELTS'}</span></div>`}
$('stg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;viewStage=+b.dataset.s;renderPath();window.scrollTo(0,0)});
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2200)};
$('path').addEventListener('click',e=>{const tb=e.target.closest('.tbtn');if(tb){const p=+tb.dataset.test;LE.open((p-1)*28,{test:p});return}
const b=e.target.closest('.nd');if(!b)return;const d=+b.querySelector('.dot').dataset.d;if(d<=S.cp)LE.open(d,{replay:d<S.cp});else toast('Locked. Пройди предыдущие уроки или сдай тест фазы')});

function renderToday(){const d=new Date(),w=WEEK[d.getDay()],done=S.days[today()]||[],st=curStage(),wk=Math.min(11,Math.floor(cpsIn(st)/7)),G=STAGES[st],n=todayN();
$('dMeta').textContent=`${w[0]} · ${G.from}→${G.to} · Unit ${wk+1}`;$('dTopic').textContent=w[1];$('dTask').textContent=w[2]+'. Тема юнита: '+G.wt[wk]+'.';
$('dCnt').textContent=`${n} / ${S.goal} lessons today`;$('ringC').setAttribute('stroke-dasharray',Math.min(100,Math.round(n/S.goal*100))+' 100');$('win').style.display=n>=S.goal?'block':'none';
$('lsStart').innerHTML=S.cp>=ALL?'<b>All lessons done</b><span>Replay any lesson on the Path</span>':`<b>${n?'Next lesson':'Start lesson'} ${S.cp+1}</b><span>~10 min · 18+ упражнений · ${G.from}→${G.to}</span>`;
$('goalSel').innerHTML='<span>Темп:</span>'+[1,2,3,5].map(g=>`<button data-g="${g}" aria-selected="${g===S.goal}">${g}/day</button>`).join('');
$('goalEta').textContent=etaTxt();
$('tasks').innerHTML=TASKS.map((x,i)=>{const on=i===0?n>0:done.includes(i);return`<button class="task${on?' done':''}" role="checkbox" aria-checked="${on}" data-i="${i}"><span class="box">${on?'✓':''}</span><div><h3>${x[0]}</h3><p>${x[1]} · ${x[2]} мин</p></div><span class="xp">+${TXP} XP</span></button>`}).join('')}
$('goalSel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.goal=+b.dataset.g;save();renderToday();head()});
$('lsStart').onclick=()=>{if(S.cp<ALL)LE.open(S.cp)};
$('tasks').addEventListener('click',e=>{const el=e.target.closest('.task');if(!el)return;if(+el.dataset.i===0){if(S.cp<ALL)LE.open(S.cp);return}const i=+el.dataset.i,k=today(),a=S.days[k]||[],j=a.indexOf(i);
if(j<0){a.push(i);addXp(TXP);buzz()}else{a.splice(j,1);addXp(-TXP)}S.days[k]=a;save();renderToday();head()});

const hasCard=en=>S.cards.some(c=>c.en.toLowerCase()===en.toLowerCase());
const addCard=(en,ru,ex,t)=>{if(hasCard(en))return false;S.cards.unshift({id:'u'+Date.now()+Math.random().toString(36).slice(2,6),en,ru,ex:ex||'',t:t||'slang',box:0,due:0});return true};
let cur=null,shown=false;
function renderCard(){const t=today(),due=S.cards.filter(c=>c.due<=t);
if(!due.length){cur=null;$('cardArea').innerHTML='<div class="flash"><div class="en">All done for today</div><div class="ex">Добавь новые слова кнопкой сверху или отметь «Flashcards» во вкладке Today.</div></div>';return}
cur=due[Math.floor(Math.random()*due.length)];
$('cardArea').innerHTML=`<div class="flash"><span class="tag">${esc(cur.t||'my phrase')} · ${due.length} left</span><div class="en">${esc(cur.en)}</div>${shown?`<div class="ru">${esc(cur.ru)}</div><div class="ex">${esc(cur.ex||'')}</div>`:''}<button class="say" id="say">${SPK}Listen</button></div>
<div class="row">${shown?'<button class="btn r" id="g0">Forgot</button><button class="btn" id="g1">Hard</button><button class="btn l" id="g2">Got it</button>':'<button class="btn l" id="flip">Show answer</button>'}</div>
<p class="mut" style="font-size:14px;margin-top:14px">Сначала вспомни перевод и скажи фразу вслух.</p>`}
function grade(g){cur.box=g===0?0:g===1?Math.max(1,cur.box):Math.min(cur.box+1,INT.length-1);cur.due=kOf(today()+(g===0?0:INT[cur.box])*DAY);S.reviews++;addXp(g===2?2:1);buzz();shown=false;save();head();renderCard()}
$('cardArea').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.id;
if(id==='say'&&cur)speak(cur.en+(shown&&cur.ex?'. '+cur.ex:''));if(id==='flip'){shown=true;renderCard()}if(id[0]==='g'&&id.length===2)grade(+id[1])});
$('addNew').onclick=()=>{const pool=SLANG.filter(x=>!hasCard(x[0]));let n=0;for(const x of pool.sort(()=>Math.random()-.5).slice(0,5)){if(addCard(x[0],x[1],x[2],x[3]))n++}save();head();renderCard();$('addNew').textContent=n?`Added ${n} new words. Tap again for more`:'You have all the slang already!'};

let qn=0,qs=0,qA=null;
function renderQuiz(){const src=S.cards.length>=8?S.cards:S.cards.concat(SLANG.map((x,i)=>({id:'q'+i,en:x[0],ru:x[1],ex:x[2],box:0})));
const pool=[...S.cards].sort((a,b)=>a.box-b.box||Math.random()-.5).slice(0,Math.max(6,Math.ceil(S.cards.length/2))),c=pool[Math.floor(Math.random()*pool.length)];
const opts=[c,...src.filter(x=>x.id!==c.id&&x.ru!==c.ru).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);qA={c,opts};
$('quizArea').innerHTML=`<p class="mut" style="font-weight:800;margin:0">Q${qn+1} · ${qs} correct · +3 XP each</p><div class="qq">${esc(c.en)}</div>${opts.map((o,i)=>`<button class="qo" data-i="${i}">${esc(o.ru)}</button>`).join('')}<div id="qMore"></div>`}
$('quizArea').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.classList.contains('qo')&&!qA.done){qA.done=1;const ok=qA.opts[+b.dataset.i].id===qA.c.id;
document.querySelectorAll('.qo').forEach((x,i)=>{if(qA.opts[i].id===qA.c.id)x.classList.add('ok')});
if(!ok){b.classList.add('no');qA.c.box=0;qA.c.due=today()}else{qs++;addXp(3);buzz()}save();head();qn++;
$('qMore').innerHTML=`<p class="mut">${esc(qA.c.ex||'')}</p><div class="row"><button class="btn" id="qSay">${SPK}Listen</button><button class="btn l" id="qNext">Next</button></div>`}
if(b.id==='qNext')renderQuiz();if(b.id==='qSay')speak(qA.c.en+'. '+(qA.c.ex||''))});

const PLUS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',CHK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>';
const CATS=['All',...new Set(SLANG.map(x=>x[3]))];let slCat='All';
function renderSlang(){$('slCount').textContent=SLANG.length;
$('slCats').innerHTML=CATS.map(c=>`<button data-c="${esc(c)}" aria-selected="${c===slCat}">${esc(c)}</button>`).join('');
const q=$('slQ').value.trim().toLowerCase(),it=SLANG.map((x,i)=>[x,i]).filter(([x])=>(slCat==='All'||x[3]===slCat)&&(!q||(x[0]+' '+x[1]).toLowerCase().includes(q)));
$('slList').innerHTML=it.map(([x,i])=>{const on=hasCard(x[0]);return`<div class="sl"><div><b>${esc(x[0])}</b><span>${esc(x[1])}</span><small>${esc(x[2])}</small></div><button class="ib" data-sp="${i}" aria-label="Listen">${SPK}</button><button class="ib${on?' on':''}" data-ad="${i}" aria-label="${on?'In cards':'Add to cards'}">${on?CHK:PLUS}</button></div>`}).join('')||'<p class="mut">Nothing found.</p>'}
$('slCats').addEventListener('click',e=>{const b=e.target.closest('button');if(b){slCat=b.dataset.c;renderSlang()}});
$('slQ').addEventListener('input',renderSlang);
$('slList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.sp){const x=SLANG[+b.dataset.sp];speak(x[0]+'. '+x[2])}
if(b.dataset.ad){const x=SLANG[+b.dataset.ad];if(addCard(x[0],x[1],x[2],x[3])){buzz();save();head();b.classList.add('on');b.innerHTML=CHK}}});

let openChat=null;
function renderChats(){const A=$('chatArea');
if(!openChat){A.innerHTML=`<h2>Chats</h2><p class="mut" style="margin:-6px 0 14px;font-size:14px">Живые переписки американцев. Нажми на сообщение, чтобы увидеть перевод. Читай вслух обе роли.</p><div class="chl">${CHATS.map(c=>`<button class="cht${S.chats[c.id]?' done':''}" data-c="${c.id}"><span class="av" style="background:${c.c}">${esc(c.p[0][0])}</span><div><b>${esc(c.t)}</b><small>${esc(c.m[0][1].replace(/\*/g,''))}</small></div><span class="lvb">${S.chats[c.id]?'✓ ':''}${c.lv}</span></button>`).join('')}</div>`;return}
const c=CHATS.find(x=>x.id===openChat),words=[...new Set(c.m.flatMap(m=>[...m[1].matchAll(/\*([^*]+)\*/g)].map(x=>x[1])))];
let last='';
A.innerHTML=`<button class="back" id="cBack">‹ All chats</button><h2 style="margin-top:4px">${esc(c.t)}</h2><p class="mut" style="margin:-8px 0 6px;font-size:14px">${esc(c.p[0])} и ты · уровень ${c.lv}</p>
<div class="thread">${c.m.map((m,i)=>{const w=m[0]!==last?`<span class="who ${m[0]}">${esc(m[0]==='a'?c.p[0]:c.p[1])}</span>`:'';last=m[0];return w+`<button class="msg ${m[0]}" data-m="${i}">${esc(m[1]).replace(/\*([^*]+)\*/g,'<em>$1</em>')}</button>`}).join('')}</div>
<div class="row"><button class="btn" id="cPlay">${SPK}Play all</button><button class="btn l" id="cDone">${S.chats[c.id]?'Read again':'Done · +10 XP'}</button></div>
<h3 class="s">Slang in this chat</h3><div class="gl">${words.map(w=>{const x=SLANG.find(s=>s[0].toLowerCase().split(' / ').some(p=>w.toLowerCase().includes(p.replace(/\.\.\.|___/g,'').trim())&&p.length>2));return`<div class="sl"><div><b>${esc(w)}</b>${x?`<span>${esc(x[1])}</span>`:''}</div><button class="ib" data-w="${esc(w)}" aria-label="Listen">${SPK}</button></div>`}).join('')}</div>`}
$('chatArea').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.c){openChat=b.dataset.c;renderChats();window.scrollTo(0,0);return}
if(b.id==='cBack'){openChat=null;renderChats();return}
const c=CHATS.find(x=>x.id===openChat);if(!c)return;
if(b.dataset.m){const m=c.m[+b.dataset.m];let tr=b.querySelector('.tr');if(tr)tr.remove();else{tr=document.createElement('span');tr.className='tr';tr.textContent=m[2];b.appendChild(tr)}speak(m[1],m[0]==='a')}
if(b.dataset.w)speak(b.dataset.w);
if(b.id==='cPlay')window.yapSpeakQueue(c.m.map(m=>[m[1],m[0]==='a']));
if(b.id==='cDone'){if(!S.chats[c.id]){S.chats[c.id]=1;addXp(10);buzz();save();head()}openChat=null;renderChats();window.scrollTo(0,0)}});

const YT='<svg viewBox="0 0 24 24"><path d="M9 7v10l8-5z"/></svg>';
const ytId=u=>{const m=String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/);return m?m[1]:null};
function renderClips(){$('clipList').innerHTML=CLIPS.map(c=>`<a class="clc" href="https://www.youtube.com/results?search_query=${encodeURIComponent(c[2])}" target="_blank" rel="noopener"><span class="ic">${YT}</span><div><b>${esc(c[0])}</b><small>${esc(c[1])}</small></div></a>`).join('');
$('myClips').innerHTML=S.clips.map((c,i)=>`<div class="my"><div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${esc(c.id)}?playsinline=1&cc_load_policy=1&cc_lang_pref=en&rel=0" title="Clip" allow="encrypted-media;picture-in-picture;fullscreen" loading="lazy" allowfullscreen></iframe></div>${c.note?`<p>${esc(c.note)}</p>`:''}<button class="btn" data-rm="${i}" style="width:100%;min-height:44px">Remove</button></div>`).join('')}
$('clipForm').addEventListener('submit',e=>{e.preventDefault();const id=ytId($('cUrl').value.trim());if(!id){$('cErr').textContent='Это не ссылка на YouTube';return}
S.clips.unshift({id,note:$('cNote').value.trim()});$('cUrl').value='';$('cNote').value='';$('cErr').textContent='';save();renderClips()});
$('cUrl').addEventListener('input',()=>$('cErr').textContent='');
$('myClips').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.rm){S.clips.splice(+b.dataset.rm,1);save();renderClips()}});

let cm=new Date();cm.setDate(1);
function renderStats(){const y=cm.getFullYear(),m=cm.getMonth(),t=today();
$('mName').textContent=cm.toLocaleDateString('en-US',{month:'long',year:'numeric'});
const off=(new Date(y,m,1).getDay()+6)%7,nd=new Date(y,m+1,0).getDate();
let h=['M','T','W','T','F','S','S'].map(x=>`<div class="h">${x}</div>`).join('')+'<div class="c e"></div>'.repeat(off);
for(let d=1;d<=nd;d++){const k=new Date(y,m,d).getTime(),n=dn(k),xp=S.xpDay[k]||0;h+=`<div class="c l${n}${k===t?' now':''}">${d}${xp?`<small>${xp}</small>`:''}</div>`}
$('grid').innerHTML=h;const st=streaks();$('kBest').textContent=st.best;$('kDays').textContent=Object.keys(S.days).filter(k=>dn(k)>0).length;$('kRev').textContent=S.reviews;
const ws=[];for(let i=6;i>=0;i--){const k=kOf(t-i*DAY);ws.push([new Date(k).toLocaleDateString('en-US',{weekday:'short'}),S.xpDay[k]||0,i===0])}
const mx=Math.max(40,...ws.map(w=>w[1]));$('week').innerHTML=ws.map(w=>`<div${w[2]?' class="t"':''}><span>${w[1]}</span><i style="height:${Math.max(4,Math.round(w[1]/mx*70))}px"></i><span>${w[0]}</span></div>`).join('');
const own=S.cards.filter(c=>String(c.id)[0]==='u').length,cp=cpsAll(),chats=Object.keys(S.chats).length;
const A=[["First step","Первый урок",cp>=1],["Warm up","Серия 3 дня",st.best>=3],["On fire","Серия 7 дней",st.best>=7],["Locked in","Серия 30 дней",st.best>=30],["Unstoppable","Серия 100 дней",st.best>=100],["B1 unlocked","84 урока",cp>=84],["B2 unlocked","168 уроков",cp>=168],["C1 unlocked","252 урока",cp>=252],["C2: native","336 уроков",cp>=336],["Grinder","5 уроков за день",Object.values(S.ld).some(v=>v>=5)],["Card shark","100 повторов карточек",S.reviews>=100],["Slang lord","50 слов сленга в карточках",own>=50],["Group chat","Прочитай все переписки",chats>=CHATS.length],["500 XP club","Набери 500 XP",S.xp>=500],["XP machine","Набери 5000 XP",S.xp>=5000]];
$('ach').innerHTML=A.map(a=>`<div class="${a[2]?'got':''}"><b>${a[2]?'✓ ':''}${a[0]}</b>${a[1]}</div>`).join('')}
$('pm').onclick=()=>{cm.setMonth(cm.getMonth()-1);renderStats()};$('nm').onclick=()=>{cm.setMonth(cm.getMonth()+1);renderStats()};
$('bkCopy').onclick=async()=>{const code=btoa(unescape(encodeURIComponent(JSON.stringify(S))));try{await navigator.clipboard.writeText(code);$('bkMsg').textContent='Скопировано. Вставь код в заметки.'}catch(e){$('bkIn').value=code;$('bkIn').select();$('bkMsg').textContent='Код в поле выше: выдели и скопируй вручную.'}};
$('bkLoad').onclick=()=>{try{const R=JSON.parse(decodeURIComponent(escape(atob($('bkIn').value.trim()))));if(!Array.isArray(R.cards))throw 0;
R.xpDay=R.xpDay||{};R.xp=R.xp||0;R.reviews=R.reviews||0;R.start=R.start||today();R.chats=R.chats||{};R.clips=R.clips||[];S=R;save();head();renderStats();$('bkIn').value='';$('bkMsg').textContent='Прогресс восстановлен.'}catch(e){$('bkMsg').textContent='Код не подошёл. Проверь, что скопирован целиком.'}};

const LV=['new','learning','learning','known','known','mastered','mastered'];
const DEL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
function renderList(){const q=$('search').value.trim().toLowerCase(),it=S.cards.filter(c=>!q||(c.en+' '+c.ru).toLowerCase().includes(q));
$('list').innerHTML=`<p class="mut" style="font-size:14px">${S.cards.length} карточек</p>`+(it.map(c=>`<div class="it"><div><b>${esc(c.en)}</b><small>${esc(c.ru)}</small></div><span class="lvl${c.box>=3?' k':''}">${LV[c.box]||''}</span><button class="ib" data-s="${esc(c.id)}" aria-label="Listen">${SPK}</button><button class="ib" data-x="${esc(c.id)}" aria-label="Delete">${DEL}</button></div>`).join('')||'<p class="mut">Nothing found.</p>')}
$('list').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.s){const c=S.cards.find(x=>x.id===b.dataset.s);if(c)speak(c.en)}if(b.dataset.x){S.cards=S.cards.filter(x=>x.id!==b.dataset.x);save();head();renderList()}});
$('search').addEventListener('input',renderList);
$('addForm').addEventListener('submit',e=>{e.preventDefault();const en=$('fEn').value.trim(),ru=$('fRu').value.trim();
if(!en||!ru){$('err').textContent='Впиши фразу и перевод';return}
addCard(en,ru,$('fEx').value.trim(),'my phrase');['fEn','fRu','fEx'].forEach(i=>$(i).value='');$('err').textContent='';save();head();renderList()});
['fEn','fRu'].forEach(i=>$(i).addEventListener('input',()=>$('err').textContent=''));

function onFinish(r){const k=today();
if(r.test){const passed=r.acc>=80;if(passed){S.cp=Math.max(S.cp,r.test*28);if(!S.ld[k])S.ld[k]=0;S.ld[k]++;const a=S.days[k]||[];if(!a.includes(0))a.push(0);S.days[k]=a}save();head();return{passed,cp:S.cp}}
const first=r.i===S.cp;if(first){S.cp++;addXp(10)}S.ld[k]=(S.ld[k]||0)+1;const a=S.days[k]||[];if(!a.includes(0))a.push(0);S.days[k]=a;
let added=0;for(const w of r.nw||[])if(addCard(w.en,w.ru,w.ex,w.cat))added++;
save();head();const n=S.ld[k];return{first,added,eta:etaTxt(),today:n>=S.goal?`Цель дня ${S.goal}/${S.goal} выполнена! Можно ещё, если в потоке`:`Сегодня ${n}/${S.goal} уроков`,canNext:S.cp<ALL}}
const LE=window.YAPLE=window.makeLessonEngine({get S(){return S},save,addXp,speak,esc,buzz,CHATS,onFinish,startNext:()=>{if(S.cp<ALL)LE.open(S.cp)},after:()=>{head();const v=document.querySelector('#nav [aria-selected=true]').dataset.v;if(v==='path'){renderPath();const h=$('here');if(h)h.scrollIntoView({block:'center'})}else if(v==='today')renderToday()}});
const LEARN=['cards','quiz','slang','words'];let lastLearn='cards';
function show(v){if(v==='learn')v=lastLearn;if(LEARN.includes(v))lastLearn=v;
const nv=LEARN.includes(v)?'learn':v;
document.querySelectorAll('#nav button').forEach(x=>x.setAttribute('aria-selected',x.dataset.v===nv));
document.querySelectorAll('#seg button').forEach(x=>x.setAttribute('aria-selected',x.dataset.v===v));
$('seg').classList.toggle('on',nv==='learn');
document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));window.scrollTo(0,0);
if(v==='path'){viewStage=null;renderPath();const h=$('here');if(h)h.scrollIntoView({block:'center'})}if(v==='today')renderToday();if(v==='cards'){shown=false;renderCard()}if(v==='quiz')renderQuiz();if(v==='slang')renderSlang();if(v==='words')renderList();if(v==='chats'){openChat=null;renderChats()}if(v==='clips')renderClips();if(v==='stats')renderStats()}
$('nav').addEventListener('click',e=>{const b=e.target.closest('button');if(b){buzz();show(b.dataset.v)}});
$('seg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.v)});

head();renderPath();setTimeout(()=>{const h=$('here');if(h)h.scrollIntoView({block:'center'})},60);
let lastDay=today();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&today()!==lastDay){lastDay=today();head();show(document.querySelector('#nav [aria-selected=true]').dataset.v)}});
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
$('inst').onclick=()=>$('inst').style.display='none';if(!standalone){$('inst').style.display='block';setTimeout(()=>$('inst').style.display='none',9000)}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
try{speechSynthesis.getVoices()}catch(e){}
}
