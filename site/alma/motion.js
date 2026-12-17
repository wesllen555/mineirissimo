// Microinterações: entrada dos cards, item voando até a sacola, contador e gaveta.
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
const EASE='cubic-bezier(.2,.8,.2,1)'
window.__motion=1
// 0. Texto entrando: títulos palavra por palavra, o resto sobe e aparece (a cena ativa vem do scroll, nas demais é ao entrar na tela)
function dividir(raiz){let k=0;const anda=n=>[...n.childNodes].forEach(c=>{
 if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}
  const w=document.createElement('span');w.className='w';w.style.setProperty('--k',k++);const i=document.createElement('span');i.textContent=t;w.append(i);f.append(w)});c.replaceWith(f)}
 else if(c.nodeType===1&&c.nodeName!=='BR'&&!c.classList.contains('w'))anda(c)});anda(raiz)}
document.querySelectorAll('.rev h1,.rev h2').forEach(h=>{if(!h.querySelector('.w'))dividir(h)})
const ioT=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visto');ioT.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'})
document.querySelectorAll('.rev:not(.story)').forEach(e=>ioT.observe(e))
// 1. Entrada em cascata
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visto');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'})
const marcar=root=>root.querySelectorAll('#cards>article,#depoimentos blockquote,.opcoes>button').forEach((el,i)=>{if(el.dataset.m)return;el.dataset.m=1;el.classList.add('entra');el.style.setProperty('--i',i%3);io.observe(el)})
marcar(document)
const cards=document.getElementById('cards');if(cards)new MutationObserver(()=>marcar(document)).observe(cards,{childList:true})
// 2. Item voa até a sacola
document.addEventListener('click',e=>{
 const btn=e.target.closest('#cards button');if(!btn||!/Adicionar|Incluir/.test(btn.textContent))return
 const img=btn.closest('article')?.querySelector('img');const bag=document.getElementById('bag');if(!img||!bag)return
 const a=img.getBoundingClientRect(),b=bag.getBoundingClientRect(),s=Math.min(a.width,120)
 const f=img.cloneNode();f.className='voando';f.removeAttribute('loading');Object.assign(f.style,{left:a.left+a.width/2-s/2+'px',top:a.top+a.height/2-s/2+'px',width:s+'px',height:s+'px'})
 document.body.append(f)
 const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2)
 f.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.45}px,${dy*.15-80}px) scale(.7)`,opacity:1,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.18)`,opacity:.3}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>f.remove()
},true)
// 3. Contador da sacola sobe
const qty=document.getElementById('qty')
if(qty){let antes=qty.textContent;new MutationObserver(()=>{if(qty.textContent!==antes){const sobe=+qty.textContent>+antes;antes=qty.textContent;qty.animate([{transform:`translateY(${sobe?8:-8}px)`,opacity:0},{transform:'none',opacity:1}],{duration:260,easing:EASE})}}).observe(qty,{childList:true,characterData:true,subtree:true})}
})()
