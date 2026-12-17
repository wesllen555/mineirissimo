const $=id=>document.getElementById(id), money=x=>x?x.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):'Sob consulta'
const el=(tag,text,parent,click)=>{let e=document.createElement(tag);e.textContent=text;parent.append(e);if(click)e.onclick=click;return e}
const params=new URLSearchParams(location.search),sid=sessionStorage.sid??=crypto.randomUUID().replaceAll('-','')
function track(event,id){
if(location.protocol==='file:'||location.hostname.endsWith('github.io'))return
fetch('/event',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({sid,event,id,source:params.get('utm_source')||(/instagram/.test(document.referrer)?'Instagram':'Direto'),campaign:params.get('utm_campaign')})}).catch(()=>{})}
function aviso(t){let a=$('aviso');if(!a){a=document.createElement('div');a.id='aviso';a.setAttribute('role','status');document.body.append(a)}
a.textContent='✓ '+t;a.classList.add('on');clearTimeout(aviso.t);aviso.t=setTimeout(()=>a.classList.remove('on'),1800)
const b=$('bag');b.classList.remove('pulo');void b.offsetWidth;b.classList.add('pulo')}
const svg=n=>'<svg class="ic" aria-hidden="true"><use href="#i-'+n+'"/></svg>'
const icone=t=>/congelad/i.test(t)?'gelo':/assar|assad|forno|frit/i.test(t)?'forno':/\d/.test(t)?'caixa':'estrela'
function chips(p,card){const ul=el('ul','',card);ul.className='info'
 const info=p.unitInfo==='3 sabores'?'Massa de pão de queijo':p.unitInfo
 for(const part of info.split(' · ').flatMap(x=>x.split(', '))){const li=el('li','',ul);li.insertAdjacentHTML('beforeend',svg(icone(part)));li.append(part.charAt(0).toUpperCase()+part.slice(1))}
 const g=el('li','',ul);g.className='sg';g.insertAdjacentHTML('beforeend',svg('semgluten'));g.append('Sem glúten')}
async function init(){
const data=window.preview||await fetch('menu.json',{cache:'no-store'}).then(r=>r.json()),{store}=data,items=data.items.filter(p=>p.active)
dispatchEvent(new CustomEvent('menu',{detail:data}))
const heroOffer = $('tradicional')
if (heroOffer) {
  const product = items.find(item => item.id === 'tradicional')
  if (product) {
    heroOffer.textContent = 'Tradicional · ' + product.unitInfo
    el('strong', money(product.price), heroOffer)
  }
}
$('promo').textContent=data.promo||'';$('address').textContent=store.address;$('hours').textContent=data.hours
$('map').href=store.directionsHref;if($('map2'))$('map2').href=store.directionsHref;$('social').href=store.instagramHref;$('contact').href=store.whatsappHref
let cart=JSON.parse(localStorage.cart||'{}')
const chosen=()=>items.filter(p=>cart[p.id]>0)
function change(p,n,show=true){
cart[p.id]=Math.max(0,(cart[p.id]||0)+n);localStorage.cart=JSON.stringify(cart)
if(n>0)track('add',p.id);else if(!chosen().length)track('empty')
refresh();if(show&&!$('drawer').open)$('drawer').showModal()}
function refresh(){
let list=chosen(),sum=list.reduce((s,p)=>s+cart[p.id]*p.price,0),unknown=list.some(p=>!p.price)
const qtd=list.reduce((s,p)=>s+cart[p.id],0);$('qty').textContent=qtd;$('bag').classList.toggle('cheia',qtd>0);$('bag').dataset.total=sum?money(sum):''
$('checkout').hidden=!list.length;$('lines').innerHTML=list.length?'':svg('sacola').replace('class="ic"','class="ic vazia-ic"')+'<p>Sua sacola está vazia.</p>'
if(!list.length){const vb=el('button','Ver cardápio',$('lines'),()=>{$('drawer').close();location.hash='menu'});vb.insertAdjacentHTML('afterbegin',svg('cardapio'));return}
let msg=['Olá, Mineiríssimo! Gostaria de pedir:']
for(let p of list){
let row=el('div','',$('lines'));row.className='row'
let label=cart[p.id]+' × '+p.name+' — '+money(cart[p.id]*p.price)
msg.push(label);el('span',label,row)
for(let n of [-1,1])el('button',n>0?'+':'−',row,()=>change(p,n)).setAttribute('aria-label',(n>0?'Adicionar ':'Remover ')+p.name)}
$('extra').replaceChildren()
let next=items.find(p=>!cart[p.id]&&p.price&&p.category!=='combo'&&p.category!==list[0].category)||items.find(p=>!cart[p.id]&&p.price&&p.category!=='combo')
if(next){el('p','Que tal acompanhar com '+next.name+'?',$('extra'));el('button','+ Incluir por '+money(next.price),$('extra'),()=>change(next,1))}
$('total').textContent=sum?'Subtotal '+money(sum):'Valor sob consulta'
$('notice').textContent=unknown?'Itens sob consulta ficam fora do subtotal.':''
function update(){ $('send').href=store.whatsappHref+'?text='+encodeURIComponent([...msg,$('total').textContent,$('notice').textContent,$('mode').value,$('note').value,'Pode confirmar o valor final e a disponibilidade?','','(Pedido montado pelo site)'].filter(Boolean).join('\n'))}
$('mode').onchange=$('note').oninput=update;update()}
$('bag').onclick=()=>{$('drawer').showModal()};$('send').onclick=()=>track('whatsapp')
function render(f){
$('cards').replaceChildren()
for(let b of $('filters').children)b.classList.toggle('active',b.textContent===f)
if(f==='Monte um combo'){
const base=items.filter(p=>p.category!=='combo'),esc=[base[0],base.find(p=>p.category!==base[0].category)||base[1]]
const box=el('article','',$('cards'));box.className='montar'
el('p','Escolha dois sabores. A gente monta a sacola pra você.',box).className='montar-dica'
const total=document.createElement('div');total.className='montar-total'
esc.forEach((_,n)=>{
 const bloco=el('div','',box);bloco.className='montar-passo'
 el('small',(n+1)+' · '+(n?'Para acompanhar':'Seu principal'),bloco)
 const trilho=el('div','',bloco);trilho.className='montar-trilho';trilho.setAttribute('role','radiogroup');trilho.setAttribute('aria-label','Sabor '+(n+1))
 for(const p of base){
  const op=document.createElement('button');op.type='button';op.className='montar-op';op.setAttribute('role','radio')
  const im=new Image();im.src=p.image.startsWith('data:')?p.image:p.image+'.webp';im.alt='';im.loading='lazy'
  const nm=document.createElement('span');nm.textContent=p.shortName||p.name
  const pr=document.createElement('em');pr.textContent=money(p.price)
  op.append(im,nm,pr);op.onclick=()=>{esc[n]=p;marcar()};op.dataset.id=p.id;trilho.append(op)}
})
box.append(total)
const ir=el('button','',box,()=>{esc.forEach(p=>change(p,1,false));typeof aviso==='function'&&aviso('Combo na sacola');$('drawer').showModal()});ir.className='montar-ir'
function marcar(){
 box.querySelectorAll('.montar-trilho').forEach((t,n)=>t.querySelectorAll('.montar-op').forEach(o=>{const on=o.dataset.id===esc[n].id;o.classList.toggle('on',on);o.setAttribute('aria-checked',on)}))
 const soma=esc.reduce((s,p)=>s+p.price,0),pend=esc.some(p=>!p.price)
 total.textContent=(esc[0].shortName||esc[0].name)+' + '+(esc[1].shortName||esc[1].name)
 ir.textContent='Colocar na sacola · '+(pend?'valor a confirmar':money(soma))}
marcar();box.querySelectorAll('.montar-op.on').forEach(o=>{const t=o.parentElement;t.scrollLeft=o.offsetLeft-t.offsetLeft-12});return}
for(let p of items){
if(p.category==='combo')continue
if(f!=='Todos'&&((f==='Pães de queijo')!==(p.category==='pao-de-queijo')))continue
let card=el('article','',$('cards')),image=el('img','',card);image.loading='lazy';image.decoding='async';image.width=480;image.height=480;image.src=p.image.startsWith('data:')?p.image:p.image+'.webp';image.alt=p.name
const h3=el('h3',p.name,card);if(!document.getElementById('trilha')){h3.setAttribute('role','heading');h3.setAttribute('aria-level','2')};chips(p,card)
let details=el('details','',card);el('summary','Ingredientes e preparo',details)
for(let text of [p.description,p.ingredients,p.prepAirFryer&&'Air fryer • '+p.prepAirFryer,p.prepForno])if(text)el('p',text,details)
let row=el('div','',card);row.className='row';el('strong',money(p.price),row);el('button','Adicionar +',row,()=>{change(p,1,false);aviso((p.shortName||p.name)+' na sacola')})}}
if(items.length)for(let f of ['Todos','Pães de queijo','Derivados','Monte um combo'])el('button',f,$('filters'),()=>render(f))
else $('promo').textContent='Cardápio temporariamente indisponível. Consulte a loja pelo WhatsApp.'
document.querySelectorAll('[data-kit]').forEach(btn=>{
const parts=btn.dataset.kit.split(',').map(id=>items.find(p=>p.id===id))
if(parts.some(p=>!p)){btn.hidden=true;return}
btn.querySelector('span').textContent=parts.every(p=>p.price)?money(parts.reduce((s,p)=>s+p.price,0)):'Sob consulta'
const comp=parts[0].inclui;if(comp&&parts[0].price&&!btn.querySelector('.eco')){const soma=comp.reduce((s,id)=>s+(items.find(p=>p.id===id)?.price||0),0),eco=soma-parts[0].price
 if(eco>.5){const m=document.createElement('mark');m.className='eco';m.textContent='−'+money(eco);btn.append(m)}}
if(!btn.querySelector('.add')){const a=document.createElement('b');a.className='add';a.textContent='Adicionar +';btn.append(a)}
btn.onclick=()=>{for(let p of parts)change(p,1,false);$('drawer').showModal()}
})
render('Todos');refresh();track('visit')}
init().catch(()=>{$('promo').textContent='Não foi possível carregar o cardápio. Recarregue a página.'})
