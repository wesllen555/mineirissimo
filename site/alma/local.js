// Localização na sacola: CEP (bairro pelo ViaCEP) e distância aproximada até a loja.
(()=>{
const LOJA={lat:-8.0369,lon:-34.8997} // Rua Manuel de Carvalho, 471, Aflitos (aproximado)
const checkout=document.getElementById('checkout'),send=document.getElementById('send')
if(!checkout||!send)return
const box=document.createElement('div');box.id='local'
box.innerHTML='<label for="cep">Onde você está? (ajuda a loja a responder sobre entrega)</label>'+
'<div class="linha"><input id="cep" inputmode="numeric" autocomplete="postal-code" placeholder="Seu CEP" maxlength="9">'+
'<button type="button" id="gps">Usar minha localização</button></div><output id="onde" aria-live="polite"></output>'
checkout.insertBefore(box,document.getElementById('mode'))
const out=box.querySelector('#onde'),info={}
let cfg=null;fetch('menu.json',{cache:'no-store'}).then(r=>r.json()).then(d=>{cfg=d.entrega||null;show()}).catch(()=>{})
const brl=x=>x.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const sem=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
function taxa(){
 if(!cfg)return null
 if(info.bairroNome){const k=Object.keys(cfg.bairros).find(b=>sem(b)===sem(info.bairroNome));if(k)return {valor:cfg.bairros[k],por:'para '+k}}
 if(info.km!=null){const f=cfg.faixas.find(f=>info.km<=f.ateKm);return f?{valor:f.taxa,por:'até '+f.ateKm+' km'}:{fora:true}}
 if(info.bairroNome)return {consulta:true}
 return null}
const taxaTexto=()=>{const t=taxa();if(!t)return '';if(t.fora)return cfg.foraDaArea;if(t.consulta)return 'Bairro fora da tabela'+(cfg.exemplo?' de exemplo':'')+': a loja confirma a entrega no WhatsApp.';return 'Entrega '+t.por+': '+brl(t.valor)+(cfg.exemplo?' (valor de exemplo)':'')}
const km=(a,b)=>{const r=x=>x*Math.PI/180,d=r(b.lat-a.lat),e=r(b.lon-a.lon),h=Math.sin(d/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(e/2)**2;return 12742*Math.asin(Math.sqrt(h))}
const show=()=>{out.textContent=[taxaTexto(),info.bairro||(info.cep&&'CEP '+info.cep),info.km!=null&&('cerca de '+info.km.toLocaleString('pt-BR',{maximumFractionDigits:1})+' km da loja')].filter(Boolean).join(' · ')}
const cep=box.querySelector('#cep')
cep.addEventListener('input',async()=>{
 const n=cep.value.replace(/\D/g,'');cep.value=n.length>5?n.slice(0,5)+'-'+n.slice(5,8):n
 if(n.length!==8){delete info.bairro;delete info.bairroNome;delete info.cep;show();return}
 try{const r=await fetch('https://viacep.com.br/ws/'+n+'/json/').then(r=>r.json())
  if(r.erro){out.textContent='CEP não encontrado.';return}
  info.cep=cep.value;info.bairroNome=r.bairro;info.bairro=[r.bairro,r.localidade].filter(Boolean).join(', ');show()
 }catch{info.cep=cep.value;show()}
})
box.querySelector('#gps').addEventListener('click',()=>{
 if(!navigator.geolocation){out.textContent='Seu navegador não informa a localização. Use o CEP.';return}
 out.textContent='Buscando sua localização…'
 navigator.geolocation.getCurrentPosition(p=>{info.km=km(LOJA,{lat:p.coords.latitude,lon:p.coords.longitude});show()},
  ()=>{out.textContent='Sem permissão de localização. Use o CEP.'},{timeout:10000,maximumAge:600000})
})
send.addEventListener('click',()=>{
 const linha=[info.bairro&&('Bairro: '+info.bairro),info.cep&&('CEP '+info.cep),info.km!=null&&('~'+info.km.toLocaleString('pt-BR',{maximumFractionDigits:1})+' km da loja')].filter(Boolean).join(' · ')
 if(!linha)return
 const u=new URL(send.href),t=u.searchParams.get('text')||''
 const limpo=t.split('\n').filter(l=>!l.startsWith('Local: ')&&!l.startsWith('Taxa: ')).join('\n'),tx=taxaTexto()
 u.searchParams.set('text',limpo.replace('(Pedido montado pelo site)','Local: '+linha+(tx?'\nTaxa: '+tx:'')+'\n(Pedido montado pelo site)'));send.href=u.toString()
},true)
})()
