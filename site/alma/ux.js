// Status "aberto agora" pelo horário da loja (fuso de Recife).
(()=>{
const H={1:[9,18],2:[9,19],3:[9,19],4:[9,19],5:[9,19],6:[9,13]} // 0=domingo fechado
const nomes=['domingo','segunda','terça','quarta','quinta','sexta','sábado']
const agora=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Recife'}))
const d=agora.getDay(),h=agora.getHours()+agora.getMinutes()/60,hoje=H[d]
let texto,aberto=false
if(hoje&&h>=hoje[0]&&h<hoje[1]){aberto=true;texto='Aberto agora · fecha às '+hoje[1]+'h'}
else if(hoje&&h<hoje[0])texto='Fechado · abre hoje às '+hoje[0]+'h'
else{let k=1;while(!H[(d+k)%7])k++;const prox=(d+k)%7;texto='Fechado · abre '+(k===1?'amanhã':nomes[prox])+' às '+H[prox][0]+'h'}
const pill=document.createElement('p');pill.className='status-loja'+(aberto?' aberto':'');pill.textContent=texto
const alvo=document.getElementById('promo');if(alvo)alvo.after(pill)
const visita=document.querySelector('#loja .visita h2');if(visita){const c=pill.cloneNode(true);visita.after(c)}
})()

/* Retirada/Entrega como botões lado a lado, no padrão dos apps de delivery (o select continua por baixo) */
;(()=>{const sel=document.getElementById('mode');if(!sel||sel.dataset.seg)return;sel.dataset.seg=1
const seg=document.createElement('div');seg.className='seg';seg.setAttribute('role','radiogroup');seg.setAttribute('aria-label','Como receber')
const marcar=()=>seg.querySelectorAll('button').forEach(b=>{const on=b.dataset.v===sel.value;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})
for(const o of sel.options){const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.dataset.v=o.value;b.textContent=o.text.replace(' sob consulta','').replace(' na loja','')
 b.onclick=()=>{sel.value=o.value;sel.dispatchEvent(new Event('change'));marcar()};seg.append(b)}
sel.hidden=true;(document.getElementById('local')||sel).before(seg);marcar()})()
/* Na página só do cardápio, o topo vira barra sólida ao rolar, para o menu nunca sumir sobre fundo claro */
;(()=>{if(document.getElementById('trilha'))return;const h=document.querySelector('header');if(!h)return
const f=()=>h.classList.toggle('shopping',scrollY>8);addEventListener('scroll',f,{passive:true});f()})()

/* Ícone de sacola no botão da sacola (reconhecido em qualquer site de compras) */
;(()=>{const b=document.getElementById('bag');if(b&&!b.querySelector('.ic'))b.insertAdjacentHTML('afterbegin','<svg class="ic" aria-hidden="true"><use href="#i-sacola"/></svg>')})()

/* A barra de filtros só ganha fundo sólido quando gruda no topo; antes disso ela some no fundo da página */
;(()=>{const f=document.getElementById('filters');if(!f)return
const t=()=>f.classList.toggle('preso',f.getBoundingClientRect().top<=parseFloat(getComputedStyle(f).top)+1)
addEventListener('scroll',t,{passive:true});addEventListener('resize',t);t()})()
