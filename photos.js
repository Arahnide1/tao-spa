const viewer=document.querySelector('#viewer')
const album=[88,111,114,112,93,106,109,110,113,115,116,117,118,...Object.keys(captions).map(Number).filter(n=>n<109&&![88,93,106].includes(n))]
let pos=0,startX
function galleryBlock(){
return '<section id="gallery" class="pad"><div class="galleryTitle"><div><small class="line">Фотогалерея</small><h2>Атмосфера <em>Тао Спа</em></h2></div><button class="link" onclick="showPhoto(0)">Все фотографии · 31 '+arrow+'</button></div><div class="mosaic">'+album.slice(0,4).map((id,i)=>'<button onclick="showPhoto('+i+')" aria-label="Увеличить — '+captions[id]+'"><img loading="lazy" src="'+A[id]+'" alt="'+captions[id]+'"><span aria-hidden="true">＋</span></button>').join('')+'</div></section>'
}
viewer.innerHTML='<button autofocus class="close" aria-label="Закрыть галерею" onclick="viewer.close()">×</button><img alt=""><div class="photoNav"><button aria-label="Предыдущая фотография" onclick="showPhoto(pos-1)">←</button><div aria-live="polite"></div><button aria-label="Следующая фотография" onclick="showPhoto(pos+1)">→</button></div>'
function showPhoto(n){
pos=(n+album.length)%album.length
const id=album[pos],image=viewer.querySelector('img')
if(viewer.open&&!quiet.matches&&image.complete){
 viewer.querySelector('.previousFrame')?.remove()
 const old=image.cloneNode();old.className='previousFrame';old.alt='';image.after(old)
 image.src=A[id]
 image.decode().catch(()=>{}).then(()=>{if(old.isConnected)old.animate([{opacity:1},{opacity:0}],{duration:540,easing:'ease-in-out',fill:'forwards'}).finished.then(()=>old.remove())})
}else image.src=A[id]
image.alt=captions[id]
viewer.querySelector('.photoNav div').innerHTML='<small>'+String(pos+1).padStart(2,'0')+' / '+album.length+'</small><br>'+captions[id]
if(!viewer.open)viewer.showModal()
}
viewer.onclose=()=>viewer.querySelector('.previousFrame')?.remove()
viewer.onkeydown=e=>{if(e.key==='ArrowRight')showPhoto(pos+1);if(e.key==='ArrowLeft')showPhoto(pos-1)}
viewer.ontouchstart=e=>startX=e.touches[0].clientX
viewer.ontouchend=e=>{let dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>55)showPhoto(pos-Math.sign(dx))}
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
