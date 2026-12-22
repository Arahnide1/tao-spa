const titles={services:'Услуги',spa:'SPA-программы',gift:'Сертификаты',about:'О салоне',gallery:'Галерея',contacts:'Контакты'}
const pathFor=k=>k==='home'?'index.html':titles[k]?k+'.html':k==='team'?'about.html#team':'index.html#'+k
function connectPages(){
  for(const a of document.querySelectorAll('a[href^="#"]'))a.href=pathFor(a.hash.slice(1))
  const active=current?(current.cat==='SPA'?'spa':'services'):page==='team'?'about':['ritual','reviews'].includes(page)?'':titles[page]?page:page==='home'?'':'services'
  for(const a of document.querySelectorAll('header nav a')){
    if(a.getAttribute('href')===pathFor(active))a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  }
}
function lead(title,sub,img,alt,action){
 return `<section class="lead pad"><div><div class="crumb"><a href="#home">Главная</a>　/　${titles[page==='team'?'about':page]}</div><h1>${title}</h1><p>${sub}</p>${action}</div><img class="feature" src="${A[img]}" alt="${alt}"></section>`
}
function sectionPage(key){
 if(key==='gift')return lead('Подарочные<br>сертификаты','Подарите близкому человеку время для себя. Выберите любимую процедуру или оставьте выбор за ним.',123,'Подарочный сертификат Тао Спа',btn('Выбрать сертификат',-1))+`
 <section class="pad choices"><h2>Что подарить</h2><div class="two"><div><img src="${A[124]}" alt="Оформление сертификата"><h3>На сумму</h3><p>Укажите номинал. Получатель сможет выбрать массаж или SPA-программу.</p>${btn('Задать сумму',-1)}</div><div><img src="${A[125]}" alt="Сертификат в конверте"><h3>На процедуру</h3><p>Выберите программу и длительность. Стоимость появится в форме.</p><button class="btn" onclick="book(-1);$('#service').value='1';$('#service').onchange()">Выбрать процедуру ${arrow}</button></div></div><div class="copy"><h2>Получение</h2><p>Сертификат неименной. Способ получения и стоимость доставки по Москве уточните у администратора по телефону ${phone}.</p></div></section>`
 if(key==='about'||key==='team'){
 const t=document.createElement('template');t.innerHTML=home()
 return lead('О салоне','На Можайском Валу, у метро «Киевская», мастера из Таиланда проводят традиционный тайский массаж и SPA для одного и двоих.',110,'Ресепшен салона','<a class="btn" href="#gallery">Посмотреть салон '+arrow+'</a>')+t.content.querySelector('#team').outerHTML+`
 <section class="pad split"><img src="${A[111]}" alt="Чай из Таиланда"><div><h2>Первый визит</h2><p>Приходите за 10–15 минут до начала сеанса. В салоне вам выдадут полотенце, тапочки и одежду для процедуры. Если хотите выбрать мастера, сообщите об этом при записи.</p><a class="link" href="https://tao-spa.ru/etikets">SPA-этикет ↗</a></div></section>`
 }
 if(key==='contacts')return lead('Контакты','Москва, Можайский Вал, 1<br>Метро «Киевская» · 670 м<br>Ежедневно с 11:00 до 23:00',109,'Вход в Тао Спа','<div class="channels">'+phone+'<a href="mailto:info@tao-spa.ru">info@tao-spa.ru</a></div><a class="btn" href="https://yandex.ru/maps/org/55190633248/" target="_blank" rel="noopener">Открыть в Яндекс Картах ↗</a>')+`<section class="pad split tint"><img src="${A[110]}" alt="Стойка администратора"><div><h2>Перед визитом</h2><p>Оставьте 10–15 минут, чтобы спокойно переодеться. Администратор подтвердит желаемое время после обращения.</p>${btn('Записаться',0)}</div></section>`
 if(key==='gallery')return `<section class="pad inner pictures">${crumbs}Галерея</div><h1>Атмосфера Тао Спа</h1><div class="tabs">${['Все фото · 31','Интерьер · 10','Процедуры · 21'].map((n,i)=>'<button aria-pressed="'+(i===0)+'" onclick="chooseAlbum('+i+')">'+n+'</button>').join('')}</div><div class="wall"></div></section>`
}
function chooseAlbum(i){
 album.splice(0,album.length,...fullAlbum.filter(id=>!i||(i===1?id>=109:id<109)))
 document.querySelectorAll('.pictures .tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('.wall').innerHTML=album.map((id,j)=>'<button onclick="showPhoto('+j+')" aria-label="Увеличить — '+captions[id]+'"><img loading="lazy" src="'+A[id]+'" alt="'+captions[id]+'"></button>').join('')
}
const fullAlbum=album.slice()
function spaPage(){
 return lead('SPA-программы','От 90 минут для себя до вечера вдвоём. Выберите программу по времени и стоимости, а в карточке посмотрите этапы сеанса.',93,'Массаж травяными мешочками','<button class="btn" onclick="document.querySelector(\'.filters\').scrollIntoView()">Подобрать программу ↓</button>')+catalog().replace(/<div class="crumb">.*?<\/h1>/,'<h2>Выбор программы</h2>')
}
