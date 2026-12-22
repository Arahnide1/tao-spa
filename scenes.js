const scenes=[
 [2,2,'Массаж травяными мешочками','Мастер прогревает мышцы тёплыми мешочками с тайскими травами. Мягкое давление чередуется с короткими прикосновениями.',48,40,'46%'],
 [19,40,'Массаж с аромамаслами','В «Дыхании Сиама» мастер сочетает плавные движения с точечным массажем. Ароматическое масло помогает рукам мягко скользить по коже.',32,53,'28%'],
 [1,1,'Традиционный тайский массаж','Сеанс начинается со стоп. Мастер постепенно переходит к работе со всем телом и мягким растяжкам. Интенсивность можно выбрать — Relax или Strong.',44,65,'43%']
]
const voices=[
 ['Елена','Понравилась атмосфера в салоне. Особенно ароматы - они именно такие, какие я помню в Тайланде.'],
 ['Ольга','Королевский массаж незабываем. Полностью прорабатывается все тело. Каждый раз ощущение как заново родилась.'],
 ['Анатолий','Очень понравилось качество работы. Спасибо. Рекомендую.'],
 ['Оксана','Очень высокий уровень мастеров. Прекрасная доброжелательная атмосфера в самом салоне.'],
 ['Валерия','Спасибо салону за тёплый приём , уютную атмосферу, ураган эмоций .'],
 ['Aleksandr','Все очень понравилось! Крутые тайские мастера, были в Тайланде, все точь точь как там.']
]
function sceneMarkup(){
 return `<section class="ritual" id="ritual" aria-label="Виды массажа"><div class="pinnedPhoto">
 ${scenes.map(([file,id,title,body,x,y,align],i)=>`<img class="sceneImg" loading="lazy" src="media/img_slides_${file}_1920_slide.jpg" alt="${title}" style="object-position:${align} center;opacity:${i?0:1}">`).join('')}
 <svg class="thread" aria-hidden="true"><line x1="41%" y1="46%" x2="66%" y2="33%"/></svg><i class="pin"></i>
 <div class="glass"><div class="texts">${scenes.map(([,id,title,body],i)=>`<div class="caption" ${i?'inert':''}><h2>${title}</h2><p>${body}</p><a href="#${D[id-1].slug}">От ${money(D[id-1].price)} ↗</a></div>`).join('')}</div>
 <div class="switcher"><button aria-label="Предыдущий массаж" onclick="jumpScene(-1)">←</button><span>01　/　03</span><button aria-label="Следующий массаж" onclick="jumpScene(1)">→</button></div></div></div></section>
 <section class="voices" id="reviews"><div class="voiceTitle"><small>Отзывы гостей Тао Спа</small><h2>Что говорят<br>о нас</h2><a href="https://yandex.ru/maps/org/55190633248/reviews/" target="_blank" rel="noopener">★ 5,0 · 372 оценки на Яндекс Картах ↗</a><small>22 декабря 2026</small></div>
 ${voices.map(([name,quote])=>`<blockquote><cite>${name}</cite><p>«${quote}»</p></blockquote>`).join('')}
 <a class="source" href="https://tao-spa.ru/masters" target="_blank" rel="noopener">Фрагменты отзывов с сайта салона ↗</a></section>`
}
let panel,quotes,cardsInMotion,frames,labels,point,leader,readout,indexScene=0,frameId=0,lastTick=0
let targetX=0,actualX=0,targetP=0,actualP=0
function setupScenes(){
 sizePanels()
 cancelAnimationFrame(frameId);frameId=0;lastTick=0
 panel=$('.ritual');quotes=$('.voices')
 if(!panel)return
 frames=panel.querySelectorAll('.sceneImg');labels=panel.querySelectorAll('.caption')
 point=$('.pin');leader=$('.thread line');readout=$('.switcher span')
 cardsInMotion=quotes.querySelectorAll('blockquote')
 actualP=targetP=indexScene=0
 moveGallery(true)
}
const clamp01=v=>Math.max(0,Math.min(1,v))
function moveGallery(initial){
 if(!panel)return
 if(quiet.matches){paintScene(indexScene);return}
 const box=stage.getBoundingClientRect(),t=clamp01((stickyTop(stage)-box.top)/Math.max(1,box.height-stage.firstElementChild.offsetHeight))
 targetX=innerWidth*.8-t*(track.offsetWidth+innerWidth*.6)
 const bounds=panel.getBoundingClientRect()
 targetP=clamp01((stickyTop(panel)-bounds.top)/Math.max(1,bounds.height-panel.firstElementChild.offsetHeight))*2
 if(initial===true){actualX=targetX;actualP=targetP}
 const q=quotes.getBoundingClientRect(),progress=clamp01((innerHeight-q.top)/(innerHeight+q.height))
 if(q.top<innerHeight&&q.bottom>0)cardsInMotion.forEach((card,i)=>card.style.transform='translateY('+((.5-progress)*[140,230,110,180,210,120][i])+'px)')
 if(!frameId)frameId=requestAnimationFrame(glide)
}
function glide(time){
 const dt=lastTick?Math.min(50,time-lastTick):16
 lastTick=time
 actualX+=(targetX-actualX)*(1-Math.exp(-dt/155))
 actualP+=(targetP-actualP)*(1-Math.exp(-dt/125))
 track.style.transform='translate3d('+actualX+'px,0,0)'
 paintScene(actualP)
 if(Math.abs(targetX-actualX)>.18||Math.abs(targetP-actualP)>.0005)frameId=requestAnimationFrame(glide)
 else{frameId=lastTick=0}
}
function paintScene(p){
 const i=Math.min(1,Math.floor(p)),a=scenes[i],b=scenes[i+1]
 const r=clamp01((p-i-.22)/.56),t=r*r*(3-2*r)
 indexScene=Math.round(p)
 frames[1].style.opacity=i?1:t;frames[2].style.opacity=i?t:0
 for(let j=0;j<3;j++){
  const delta=j-indexScene
  labels[j].style.transform='translateY('+(delta*112)+'%)'
  labels[j].style.opacity=clamp01(1-Math.abs(delta)*1.6)
  if(labels[j].inert!==(j!==indexScene))labels[j].inert=j!==indexScene
 }
 const x=(a[4]+(b[4]-a[4])*t)+'%',y=(a[5]+(b[5]-a[5])*t)+'%'
 const glass=panel.querySelector('.glass');leader.setAttribute('x2',glass.offsetLeft);leader.setAttribute('y2',glass.offsetTop+glass.offsetHeight/2);point.style.left=x;point.style.top=y
 leader.setAttribute('x1',x);leader.setAttribute('y1',y)
 const count='0'+(indexScene+1)+'　/　03';if(readout.textContent!==count)readout.textContent=count
}
function jumpScene(step){
 const n=(indexScene+step+3)%3
 if(quiet.matches){paintScene(n);return}
 window.scrollTo({top:scrollY+panel.getBoundingClientRect().top-stickyTop(panel)+n*(panel.offsetHeight-panel.firstElementChild.offsetHeight)/2,behavior:'smooth'})
}
function footerMarkup(){
 const paths=['M12 2a10 10 0 1 0 .1 0M12 6v6l4 2','M2 5h20v14H2zM2 5l10 8L22 5','M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13M12 6a3 3 0 1 0 .1 0','M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q-1 3-7 0Q4 16 3 6Z']
 return `<a href="index.html" class="signature" aria-label="Тао Спа — главная"><span>ТАО</span><img src="${A[1]}" alt=""><span>СПА</span></a>
 <div class="footBody"><div class="reach"><h3>Связаться с нами</h3>
 ${['Ежедневно с 11:00 до 23:00','<a href="mailto:info@tao-spa.ru">info@tao-spa.ru</a>','<a href="https://yandex.ru/maps/org/55190633248/" target="_blank" rel="noopener">Москва, Можайский Вал, 1 · м. Киевская ↗</a>',phone].map((s,i)=>'<div>'+icon(paths[i])+s+'</div>').join('')}
 </div><div class="reserve"><h3>Записаться<br>на сеанс</h3><p>Выберите процедуру и удобное время. Это демоверсия. Для подтверждения визита позвоните в салон.</p>${btn('Выбрать время',0)}</div></div>
 <div class="legal"><span>© 2026 Тао Спа · Демоверсия</span><a href="services.html">Услуги</a><a href="spa.html">SPA</a><a href="gift.html">Сертификаты</a><a href="about.html">О салоне</a><a href="gallery.html">Галерея</a><a href="contacts.html">Контакты</a><a href="https://tao-spa.ru/privacy">Политика обработки данных ↗</a><a href="https://tao-spa.ru/consent">Согласие ↗</a></div>`
}

function stickyTop(el){return parseFloat(getComputedStyle(el.firstElementChild).top)||0}
const compactPanels=matchMedia('(max-width:900px)')
compactPanels.addEventListener('change',sizePanels)
function sizePanels(){
 for(const [root,selector,count] of [['.menus','.sheet',1],['.voices','blockquote',2]]){
  const el=document.querySelector(root)
  if(!el)continue
  const items=[...el.querySelectorAll(selector)],total=Math.ceil(items.length/count)
  el.querySelector('.pager')?.remove()
  items.forEach(item=>item.hidden=false)
  if(!compactPanels.matches||total<2)continue
  const pager=document.createElement('div')
  pager.className='pager'
  pager.innerHTML='<button aria-label="Назад">←</button><span aria-live="polite"></span><button aria-label="Вперёд">→</button>'
  el.append(pager)
  let pos=0
  function show(n){
   pos=(n+total)%total
   items.forEach((v,i)=>v.hidden=Math.floor(i/count)!==pos)
   pager.children[1].textContent=(pos+1)+' / '+total
  }
  pager.firstElementChild.onclick=()=>show(pos-1)
  pager.lastElementChild.onclick=()=>show(pos+1)
  show(0)
 }
}
