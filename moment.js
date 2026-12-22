const quiet=matchMedia('(prefers-reduced-motion: reduce)')
function momentHome(){
const intro=document.createElement('template')
intro.innerHTML=home()
const root=intro.content
const rating=root.querySelector('.rating'),fact=root.querySelector('.fact')
root.querySelector('.hero').innerHTML=`<img fetchpriority="high" src="${A[88]}" alt="Массаж с маслом в Тао Спа"><div class="welcome"><div><p>Время, которое принадлежит<br>только вам. SPA у Киевской</p>${fact.outerHTML}</div><a class="btn outline" href="#massage">Выбрать массаж ${arrow}</a></div><h1>Тайский массаж</h1>`
root.querySelector('#about').outerHTML=`<section id="about"><h2><span>Маленький</span><span><img src="${A[93]}" alt="Травяные мешочки">Таиланд</span><span>в Москве</span></h2><div class="note"><h3>Тао Спа</h3><p>Оставьте за дверью городской шум. Выберите мягкий массаж с маслом или традиционный тайский массаж с растяжкой. Мастеру всегда можно сказать, какое давление вам приятно.</p>${rating.outerHTML}</div></section>`
root.querySelector('#gallery').outerHTML=`<section id="gallery"><div class="stage"><h2>Фотогалерея</h2><div class="ribbon">${[0,1,2,4,3,5,7,15].map(i=>'<button tabindex="-1" onclick="showPhoto('+i+')" aria-label="'+captions[album[i]]+'"><img loading="lazy" src="'+A[album[i]]+'" alt="'+captions[album[i]]+'"></button>').join('')}</div><button class="btn outline" onclick="showPhoto(0)">Смотреть все 31 фото ${arrow}</button></div></section>`
const offers=[['Тайский массаж','massage',[1,40,3],105],['SPA для одного','spa',[19,20,34],93],['SPA для двоих','pair',[25,33,36],112]]
root.querySelector('.tint').outerHTML=`<section class="offers pad"><h2>Наши услуги</h2><div class="menus">${offers.map(([name,url,ids,img])=>'<div class="sheet"><img src="'+A[img]+'" alt="" loading="lazy"><h3>'+name+'</h3>'+ids.map(id=>{const x=D[id-1];return '<a class="offer" href="#'+x.slug+'"><span>'+x.title+'<small>'+x.variants.map(v=>v.duration.replace(' мин','')).join(' / ')+' мин</small></span><i></i><b>от '+money(x.price)+'</b></a>'}).join('')+'<a class="btn outline" href="#'+url+'">Посмотреть все '+arrow+'</a></div>').join('')}</div></section>`
root.querySelector('.offers').after(root.querySelector('#gallery'))
return intro.innerHTML
}
let track,stage,watch
function moveGallery(){
if(!track||quiet.matches)return
const box=stage.getBoundingClientRect(),t=Math.max(0,Math.min(1,-box.top/(box.height-innerHeight)))
track.style.transform='translate3d('+(innerWidth*.88-t*(track.offsetWidth+innerWidth*.8))+'px,0,0)'
}
function animatePage(){
watch?.disconnect()
track=$('.ribbon');stage=$('#gallery')
if(quiet.matches)return
watch=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');watch.unobserve(e.target)}}),{threshold:.04})
document.querySelectorAll('.hero h1,#about h2>span,.inner h1,.lead h1,.pad h2,.sheet,.team>div,.split>img,.note,.feature').forEach(el=>{
 if(el.matches('.hero h1,#about h2>span')){
 const txt=el.lastChild.textContent
 el.lastChild.remove()
 el.setAttribute('aria-label',txt)
 Array.from(txt).forEach((ch,i)=>{const b=document.createElement('span');b.textContent=ch===' '?'\u00a0':ch;b.setAttribute('aria-hidden','true');b.style.setProperty('--delay',i*39+'ms');el.append(b)})
 }
 el.classList.add('reveal');watch.observe(el)
})
moveGallery()
}
window.addEventListener('scroll',moveGallery,{passive:true})
window.addEventListener('resize',moveGallery)
quiet.addEventListener('change',()=>render())
