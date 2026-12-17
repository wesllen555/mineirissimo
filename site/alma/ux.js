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

/* Horário da semana em gráfico: dá para ler em um relance se está aberto hoje e até que horas */
;(()=>{
const H={1:[9,18],2:[9,19],3:[9,19],4:[9,19],5:[9,19],6:[9,13]},ordem=[1,2,3,4,5,6,0],nome=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb']
const A=8,B=20,pc=h=>((h-A)/(B-A)*100).toFixed(1)
const agora=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Recife'})),hoje=agora.getDay(),h=agora.getHours()+agora.getMinutes()/60
const alvo=document.getElementById('hours');if(!alvo)return
const linhas=ordem.map(d=>{const t=H[d];return '<div class="dia'+(d===hoje?' hoje':'')+'"><b>'+nome[d]+'</b><span class="trilho">'+(t?'<i style="left:'+pc(t[0])+'%;width:'+(pc(t[1])-pc(t[0])).toFixed(1)+'%"></i>':'')+(d===hoje&&t&&h>=A&&h<=B?'<u style="left:'+pc(h)+'%"></u>':'')+'</span><em>'+(t?t[0]+'h–'+t[1]+'h':'Fechado')+'</em></div>'}).join('')
const fig=document.createElement('div');fig.className='semana'
fig.innerHTML='<svg class="ic" aria-hidden="true"><use href="#i-relogio"/></svg><div class="dias" aria-hidden="true">'+linhas+'</div>'
const p=alvo.closest('p');p.classList.add('sr');const mapas=document.createElement('div');mapas.className='mapas';mapas.append(fig);p.after(mapas)
})()

/* Mapa de entrega em círculos: quanto mais longe, maior a taxa. Lê os valores do menu.json */
addEventListener('menu',e=>{
const en=e.detail.entrega;if(!en||!en.faixas||!en.faixas.length||document.querySelector('.entrega'))return
const alvo=document.querySelector('#loja .mapas');if(!alvo)return
const max=en.faixas[en.faixas.length-1].ateKm,R=100,C=112,esc=R/max
const aneis=[...en.faixas].reverse().map((f,i,a)=>'<circle cx="'+C+'" cy="'+C+'" r="'+(f.ateKm*esc).toFixed(1)+'" class="anel a'+(a.length-1-i)+'"/>').join('')
const rot=en.faixas.map(f=>{const y=C-f.ateKm*esc;return '<g class="rot"><rect x="'+(C-17)+'" y="'+(y-8)+'" width="34" height="16" rx="8"/><text x="'+C+'" y="'+(y+3.8)+'" text-anchor="middle">R$ '+f.taxa+'</text></g>'}).join('')
const fig=document.createElement('figure');fig.className='entrega'
fig.innerHTML='<svg viewBox="0 0 '+(C*2)+' '+(C*2)+'" role="img" aria-label="Taxa de entrega por distância: '+en.faixas.map(f=>'até '+f.ateKm+' km, R$ '+f.taxa).join('; ')+'">'+aneis+'<circle cx="'+C+'" cy="'+C+'" r="7" class="loja"/>'+rot+'</svg><figcaption><svg class="ic" aria-hidden="true"><use href="#i-moto"/></svg>até '+max+' km</figcaption>'
alvo.append(fig)
})
