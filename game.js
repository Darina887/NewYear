const cases = [
  {title:"Морозный узор",text:"На стекле вокзального окна появились тонкие белые узоры. Кто оставил их за ночь?",answer:"МОРОЗ",hint:"Зимний художник, от которого щиплет щёки.",evidence:"Узоры появились на внутренней стороне стекла: кто-то недавно открывал окно из зала."},
  {title:"Забытая вещь",text:"На скамье лежит длинная вязаная вещь, которой укрывают шею от холода. Что это?",answer:"ШАРФ",hint:"Его завязывают вокруг шеи.",evidence:"Шарф пахнет хвойным мылом — таким пользуются в комнате персонала."},
  {title:"Остановившееся время",text:"Большой круглый прибор под потолком показывает часы и минуты. Как он называется?",answer:"ЧАСЫ",hint:"У него есть циферблат и стрелки.",evidence:"Стрелки остановлены ровно на полночь, хотя механизм исправен."},
  {title:"Место отправления",text:"В записке сказано: «Ищи там, где встречаются пути». Как называется здание, откуда отправляются поезда?",answer:"ВОКЗАЛ",hint:"Здесь пассажиры ждут свои поезда.",evidence:"Письмо точно не покидало здание вокзала."},
  {title:"Тихий свидетель",text:"На станции порядок поддерживает сотрудник, который следит за залом ожидания и помещениями. Кто он?",answer:"СМОТРИТЕЛЬ",hint:"Он присматривает за зданием и его порядком.",evidence:"Смотритель был последним, кто видел письмо до исчезновения."},
  {title:"Бумажный пропуск",text:"Чтобы попасть в поезд, пассажир предъявляет небольшой документ с номером места и маршрутом. Что это?",answer:"БИЛЕТ",hint:"Его проверяют перед посадкой.",evidence:"В журнале нашли запись о билете, выписанном на имя смотрителя."},
  {title:"Стальной путь",text:"Он везёт пассажиров по рельсам, у него есть вагоны и локомотив. Что это?",answer:"ПОЕЗД",hint:"Он отправляется по расписанию.",evidence:"Ни один поезд после полуночи не увозил подозреваемого."},
  {title:"Где ждут посадку",text:"Так называют площадку у путей, где пассажиры садятся в вагоны. Что это?",answer:"ПЕРРОН",hint:"Объявление звучит так: «Посадка на ... номер два».",evidence:"На перроне обнаружили свежие следы, ведущие обратно к служебному входу."},
  {title:"Дорожная кладь",text:"Его берут в поездку, складывают туда одежду и закрывают на замок. Что это?",answer:"ЧЕМОДАН",hint:"У него есть ручка и часто колёсики.",evidence:"Чемодан смотрителя остался в камере хранения — письмо не выносили в дорогу."},
  {title:"Свет в темноте",text:"Небольшой переносной прибор освещает дорогу, когда вокруг темно. Что это?",answer:"ФОНАРЬ",hint:"Его берут на ночное дежурство.",evidence:"Фонарь смотрителя недавно использовали: на стекле остались капли воска от свечи."},
  {title:"Знак на снегу",text:"На свежем снегу остаётся отпечаток обуви. Как называется такой отпечаток?",answer:"СЛЕД",hint:"По нему можно понять, кто здесь прошёл.",evidence:"Следы у служебной двери совпали с рисунком подошвы ботинок смотрителя."},
  {title:"Тёплые ладони",text:"Их надевают на руки зимой, чтобы пальцы не мёрзли. Что это?",answer:"ПЕРЧАТКИ",hint:"У них обычно пять отдельных пальцев.",evidence:"На одной перчатке нашли крошечную каплю сургуча."},
  {title:"То, что скрывает письмо",text:"Внутрь него кладут письмо, а снаружи пишут адрес. Что это?",answer:"КОНВЕРТ",hint:"Его заклеивают перед отправкой.",evidence:"В мусорной корзине нашли обрывок такого же конверта."},
  {title:"Знак отправления",text:"Маленькую наклейку с номиналом приклеивают на конверт перед отправкой. Что это?",answer:"МАРКА",hint:"На ней часто изображены города или известные люди.",evidence:"Марка на найденном обрывке была старой и редкой — такой набор хранился у смотрителя."},
  {title:"Куда несут письма",text:"Сюда отправляют конверты и открытки, чтобы их доставили адресату. Что это?",answer:"ПОЧТА",hint:"Там есть почтовые ящики и отделения.",evidence:"Письмо собирались отправить, но до почтового отделения оно не дошло."},
  {title:"Главное украшение",text:"Её наряжают шарами, гирляндами и игрушками к Новому году. Что это?",answer:"ЁЛКА",hint:"Зелёная красавица с лесным ароматом.",evidence:"Рядом с праздничной ёлкой нашли маленькую каплю красного воска."},
  {title:"На самой макушке",text:"Какое украшение часто ставят на верхушку новогодней ёлки?",answer:"ЗВЕЗДА",hint:"Она сияет высоко над игрушками.",evidence:"Под вокзальной ёлкой нашли крошечный кусочек красного сургуча. Такой же сургуч был на обрывке конверта."},
  {title:"То, что открывает",text:"Небольшой металлический предмет поворачивают в замке, чтобы открыть дверь. Что это?",answer:"КЛЮЧ",hint:"Его часто носят на связке.",evidence:"На связке смотрителя не хватало ключа от старой комнаты хранения."},
  {title:"Комната под крышей",text:"Как называется помещение прямо под крышей дома или вокзала, где хранят старые вещи?",answer:"ЧЕРДАК",hint:"Туда ведёт узкая лестница под крышу.",evidence:"Старая комната хранения находится рядом с чердачной лестницей."},
  {title:"Последняя разгадка",text:"В письме было написано: «Я жду тебя домой». Кем приходится адресат автору, если он пишет о самом близком ребёнке женского пола?",answer:"ДОЧЬ",hint:"Это родственная связь: мама или папа и ... .",evidence:"Письмо оказалось старым новогодним посланием дочери смотрителя. Он спрятал его, потому что боялся снова надеяться на встречу."}
];
let current = 0;
let solved = [];
let gameSessionId = null;
let maxInitData = '';
let localStartTime = 0;
let answerRequestBusy = false;
const API = (window.APP_API_URL || '').replace(/\/$/, '');
const MAX = window.WebApp || null;
function formatTime(ms){const t=Math.max(0,Math.floor(ms/1000));return `${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`;}
function getMaxIdentity(){if(!MAX||!MAX.initData)return false;maxInitData=MAX.initData;return !!(MAX.initDataUnsafe&&MAX.initDataUnsafe.user&&MAX.initDataUnsafe.user.id);}
async function api(path,body){if(!API||API.includes('YOUR-BACKEND-DOMAIN'))throw Error('API_NOT_CONFIGURED');const r=await fetch(`${API}${path}`,{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify({...body,initData:maxInitData}):undefined});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||'SERVER_ERROR');return d;}
function renderLeaderboard(id,rows){const el=$(id);if(!el)return;if(!rows||!rows.length){el.innerHTML='<div class=\"leader-empty\">Пока нет завершённых прохождений. Станьте первым!</div>';return;}el.innerHTML=rows.slice(0,10).map((r,i)=>`<div class=\"leader-row\"><span class=\"leader-place\">${['🥇','🥈','🥉'][i]||i+1}</span><span class=\"leader-name\"></span><span class=\"leader-time\">${formatTime(Number(r.elapsed_ms)||0)}</span></div>`).join('');[...el.querySelectorAll('.leader-name')].forEach((n,i)=>n.textContent=rows[i].nickname||'Игрок MAX');}
async function loadLeaderboard(id='leaderboard'){const el=$(id);if(!el)return;try{const d=await api('/api/leaderboard');renderLeaderboard(id,d.items||[]);}catch(_){el.innerHTML='<div class=\"leader-empty\">Рейтинг появится после подключения сервера.</div>';}}
async function loadStats(){
  const el=$('gameStats');
  if(!el)return;
  try{
    const r=await fetch(`${API}/api/stats`);
    if(!r.ok)throw Error('STATS_UNAVAILABLE');
    const s=await r.json();
    $('statLaunches').textContent=Number(s.totalLaunches||0).toLocaleString('ru-RU');
    $('statPlayers').textContent=Number(s.uniquePlayers||0).toLocaleString('ru-RU');
    $('statCompleted').textContent=Number(s.completedSessions||0).toLocaleString('ru-RU');
    $('statAverage').textContent=s.averageElapsedMs?formatTime(Number(s.averageElapsedMs)):'—';
  }catch(_){el.classList.add('stats-unavailable');}
}
async function startServerSession(){if(!getMaxIdentity())return;try{const d=await api('/api/start',{});gameSessionId=d.sessionId;}catch(e){gameSessionId=null;console.warn('MAX session:',e.message);}}
async function submitAnswerToServer(index,answer){if(!gameSessionId)return;try{await api('/api/answer',{sessionId:gameSessionId,questionIndex:index,answer});}catch(e){console.warn('Answer not confirmed:',e.message);gameSessionId=null;}}

const $ = id => document.getElementById(id);
const normalize = value => value.trim().toLocaleUpperCase('ru-RU').replace(/Ё/g, 'Е').replace(/[^А-Я]/g, '');
function show(id){ $(id).classList.remove('hidden'); }
function hide(id){ $(id).classList.add('hidden'); }
function burst(target){
  const rect = target.getBoundingClientRect();
  for(let i=0;i<12;i++){
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = ['✦','✧','❄','✺'][i%4];
    sparkle.style.left = (rect.left + Math.random()*rect.width) + 'px';
    sparkle.style.top = (rect.top + Math.random()*rect.height) + 'px';
    document.body.append(sparkle);
    setTimeout(()=>sparkle.remove(),1000);
  }
}
function progress(){
  $('evidenceCount').textContent = `${solved.length} / ${cases.length}`;
}
function render(){
  const item = cases[current];
  $('clueTitle').textContent = item.title;
  $('clueText').textContent = item.text;
  $('counter').textContent = `ВОПРОС ${current+1} ИЗ ${cases.length}`;
  $('answerInput').value = '';
  $('feedback').textContent = '';
  $('feedback').className = 'feedback';
  $('hint').textContent = '';
  hide('hint');
  $('wordSlots').innerHTML = Array.from({length:item.answer.length},(_,i)=>`<span class="slot active" style="animation-delay:${i*.045}s">?</span>`).join('');
  $('evidenceList').innerHTML = solved.length
    ? solved.map((clue,index)=>`<div class="evidence-item">✦ ${index+1}. ${clue}</div>`).join('')
    : '<span class="empty">Каждый правильный ответ откроет новую улику.</span>';
  progress();
}
function celebrate(){
  const slots = $('wordSlots');
  slots.classList.remove('correct');
  void slots.offsetWidth;
  slots.classList.add('correct');
  burst(slots);
}
$('startBtn').addEventListener('click',async()=>{hide('intro');show('game');render();localStartTime=Date.now();gameSessionId=null;$('answerInput').focus();if(getMaxIdentity())await startServerSession();loadStats();});
$('hintBtn').addEventListener('click',()=>{
  $('hint').textContent = 'Подсказка: ' + cases[current].hint;
  show('hint');
});
$('checkBtn').addEventListener('click',async()=>{
  if(answerRequestBusy)return;
  const item = cases[current];
  const value = normalize($('answerInput').value);
  const feedback = $('feedback');
  if(value === normalize(item.answer)){
    answerRequestBusy=true;
    await submitAnswerToServer(current,value);
    solved.push(item.evidence);
    feedback.textContent = '✦ Верно! Улика найдена.';
    feedback.className = 'feedback good';
    $('wordSlots').innerHTML = Array.from(item.answer).map((letter,index)=>`<span class="slot" style="animation:pop .45s ${index*.055}s both">${letter}</span>`).join('');
    celebrate(); progress(); $('checkBtn').disabled = true;
    setTimeout(()=>{
      $('checkBtn').disabled=false;answerRequestBusy=false;
      current++;
      if(current<cases.length)render();else finish();
    },950);
  }else{
    feedback.textContent = 'Не совсем! Проверьте ответ и попробуйте ещё раз.';
    feedback.className = 'feedback bad';
    const slots = $('wordSlots');
    slots.classList.remove('shake'); void slots.offsetWidth; slots.classList.add('shake');
    const input = $('answerInput');
    input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake');
  }
});
$('answerInput').addEventListener('keydown',event=>{ if(event.key==='Enter') $('checkBtn').click(); });
async function finish(){
 hide('game');show('ending');
 $('endingText').textContent='Двадцать загадок помогли восстановить путь письма. Его спрятал смотритель вокзала: это было старое новогоднее послание от дочери, с которой он давно не общался. Он боялся, что письмо окажется ошибкой, и не решался его отправить. Теперь тайна раскрыта — письмо можно вернуть адресату.';
 $('solution').textContent='ДЕЛО РАСКРЫТО: смотритель спрятал письмо в старой комнате хранения. Внутри оказалось послание от его дочери.';
 $('resultTime').textContent=`Ваше время: ${formatTime(Date.now()-localStartTime)}`;$('scoreStatus').textContent='Проверяем прохождение и сохраняем результат…';$('rankPlace').textContent='—';burst($('ending'));
 if(gameSessionId&&maxInitData){try{const r=await api('/api/finish',{sessionId:gameSessionId});$('resultTime').textContent=`Ваше время: ${formatTime(r.durationMs)}`;$('scoreStatus').textContent='Результат добавлен в общий рейтинг MAX.';$('rankPlace').textContent=r.rank?`Место: ${r.rank}`:'В рейтинге';}catch(e){$('scoreStatus').textContent='Не удалось сохранить результат. Проверьте подключение и настройки сервера.';}}
 else{$('scoreStatus').textContent='Рейтинг заработает после настройки сервера и запуска игры внутри MAX.';}
 await loadLeaderboard('endingLeaderboard');
}
$('restartBtn').addEventListener('click',async()=>{
  current = 0; solved = []; gameSessionId=null; localStartTime=Date.now();
  hide('ending'); show('game'); render();
  if(getMaxIdentity()) await startServerSession();
});

loadLeaderboard('leaderboard');
loadStats();
if(MAX&&typeof MAX.expand==='function'){try{MAX.expand();}catch(_){}}
