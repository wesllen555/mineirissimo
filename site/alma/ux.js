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
