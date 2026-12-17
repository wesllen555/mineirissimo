(()=>{
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ignoreMobileResize:true}) // a barra do navegador do celular não deve refazer a cena
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),set=gsap.set
const fotos=all('.foto'),textos=all('.story'),pao=one('#pao'),ingredientes=all('#ingredientes div'),roda=all('#roda figure')
const surface = pao.getContext('2d')
const frames = new Map()
let requested = 0
let displayed = -1

function loadFrame(index) {
  if (frames.has(index)) return
  const image = new Image()
  frames.set(index, image)
  image.onload = () => {
    if (index === requested || displayed === -1 && index === 0) drawFrame(requested)
    else if (displayed !== requested) drawFrame(requested)
  }
  image.onerror = () => frames.delete(index)
  image.src = 'roll' + index + '.webp'
}

function pronto(i){const m=frames.get(i);return m&&m.naturalWidth>0}
function drawFrame(want) {
  let index = want
  if (!pronto(index)) { // rolagem rápida: mostra o quadro carregado mais perto em vez de ficar parado ou vazio
    for (let d = 1; d <= 84; d++) { if (pronto(want-d)) { index = want-d; break } if (pronto(want+d)) { index = want+d; break } }
  }
  const image = frames.get(index)
  if (!image?.naturalWidth || displayed === index) return
  surface.clearRect(0, 0, pao.width, pao.height)
  surface.drawImage(image, 0, 0, pao.width, pao.height)
  displayed = index
}
const cut=x=>Math.min(1,Math.max(0,x)),smooth=x=>x*x*(3-2*x),r=(p,a,b)=>smooth(cut((p-a)/(b-a))),range=(p,a,b,c,d)=>r(p,a,b)*(1-r(p,c,d))
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,portrait=matchMedia('(max-width:920px),(max-aspect-ratio:1/1)')
let progresso=0
let stops=[0,1.45,2.65,3.8,4.85,5.55,6.25,7.35,8.58,9.1]
function seek(t){scrollTo({top:(one('#trilha').offsetHeight-innerHeight)*t/9.2,behavior:reduce?'instant':'smooth'})}
// Cenas: o scroll sempre pousa no centro de uma cena (nunca numa transição)
const cenas=stops.slice(0,-1)
let tocando=false
addEventListener('touchstart',()=>{tocando=true},{passive:true})
;['touchend','touchcancel'].forEach(e=>addEventListener(e,()=>{tocando=false;setTimeout(()=>dispatchEvent(new Event('scroll')),160)},{passive:true}))
function pousar(v,self){if(tocando)return v;const p=v*9.2;if(p>cenas[cenas.length-1]+.12)return v
 const perto=cenas.reduce((a,b)=>Math.abs(b-p)<Math.abs(a-p)?b:a)
 if(Math.abs(perto-p)<.1)return perto/9.2
 const dir=self&&self.direction||1
 const alvo=dir>0?cenas.find(c=>c>p):[...cenas].reverse().find(c=>c<p)
 return (alvo??perto)/9.2}
for(let [id,p] of [['receita',2.65],['sabores',4.85]])one('a[href="#'+id+'"]')?.addEventListener('click',e=>{e.preventDefault();seek(p)})
const aquecer=()=>{let i=0;const passo=()=>{for(let k=0;k<3&&i<=84;k++)loadFrame(i++);if(i<=84)setTimeout(passo,60)};passo()}
addEventListener('load',()=>setTimeout(aquecer,900))
const peek = one('#espiar')
let preview = {progress: 0}
function renderBread(progress) {
  const index = Math.round(84 * cut(progress))
  const direction = Math.sign(index - requested) || 1
  requested = index
  loadFrame(index)
  drawFrame(index)
  for (let offset = 1; offset <= 7; offset++) {
    const next = index + offset * direction
    if (next >= 0 && next <= 84) loadFrame(next)
  }
}
peek.addEventListener('click', () => {
  if (reduce) return seek(1.48)
  gsap.killTweensOf(preview)
  gsap.to(preview, {
    keyframes: [{progress:1,duration:.94},{progress:1,duration:.67},{progress:0,duration:.99}],
    onUpdate: () => renderBread(progresso/1.48 + (1-progresso/1.48)*preview.progress)
  })
})
const crumbs=Array.from({length:37},(_,i)=>{let e=document.createElement('b');one('#migalhas').append(e);set(e,{left:(i*61.8%100)+'%',top:(i*37.3%100)+'%',width:2+i%6,height:2+i%4,rotation:i*93,opacity:.22+(i%4)*.12});return e})
function paint(raw){
if (Math.abs(raw - progresso) > .001 && gsap.isTweening(preview)) {
  gsap.killTweensOf(preview)
  preview.progress = 0
}
progresso=raw
const p=reduce && raw > 1.6 ? stops.reduce((a,b)=>Math.abs(raw-b)<Math.abs(raw-a)?b:a):raw
const mobile=portrait.matches&&!(innerHeight<=600&&innerWidth>innerHeight)
// Cortes: cada troca de cena dura ~.16 do scroll, igual para texto, fundo e imagens
const W=[[-2,-1,.32,.48],[.32,.48,1.72,1.88],[1.72,1.88,3.07,3.23],[3.07,3.23,4.02,4.18],[4.02,4.18,6.57,6.73],[6.57,6.73,7.77,7.93],[7.77,7.93,10,11]]
const center=r(p,.26,1.17),burst=r(p,1.66,1.88),light=range(p,1.72,1.88,3.07,3.23)+range(p,4.02,4.18,6.57,6.73)
const contrast=light>.52,ended=p>9.04
peek.inert = p > .4
peek.style.setProperty('--a',(100+260*center)+'deg')
set(peek, {opacity: 1-r(p,.12,.4)})
one('#bag').hidden = p < 9.04
one('header').classList.toggle('claro',contrast)
set('#palco',{backgroundColor:gsap.utils.interpolate('#311108','#ffedce',light)})
set('#luz',{opacity:1-r(p,1.66,1.9)})

if (preview.progress && p > .65) {
  gsap.killTweensOf(preview)
  preview.progress = 0
}
renderBread(p/1.48 + (1-p/1.48)*preview.progress)
const diameter = peek.offsetWidth
const initialScale = diameter / pao.offsetWidth
const breadX = mobile ? '50%' : (39 + 11*center)+'%'
const breadY = mobile ? (30 + 25*center) : (50 + 6*center)
const phase = p * Math.PI * 3 / 1.48
const sway = 0
set(pao, {
  xPercent:-50, yPercent:-50, left:breadX, top:breadY+'%',
  x:mobile ? Math.sin(phase*1.35)*5*sway : 0,
  y:-Math.abs(Math.sin(phase*1.6))*4*sway,
  scale:(initialScale + (1.04-initialScale)*center)*(1-.32*burst)*(1+.042*Math.sin(phase*2.1)*sway),
  rotation:4.5*Math.sin(phase*1.15)*sway, autoAlpha:1-burst
})
set('#sombra',{autoAlpha:1-burst,left:breadX,top:breadY*one("#palco").offsetHeight/100 + diameter*.36*(1-center) + innerHeight*.23*center,scale:1+center*.45})
textos.forEach((e,i)=>{let [a,b,c,d]=W[i],v=range(p,a,b,c,d),hold=cut((p-b)/Math.max(.1,Math.min(c,9.2)-b))
set(e,{autoAlpha:v,yPercent:i===0 && mobile ? 0 : -50,y:(1-v)*(p<b?28:-28)-hold*14,pointerEvents:v>.6?'auto':'none'});e.inert=v<.5
if(v>.25)e.classList.add('visto');else if(v<.02)e.classList.remove('visto')})
for(let i=0;i<4;i++){
let v=range(p,1.8+i*.03,1.96+i*.04,2.95+i*.02,3.12),dx=(i%2?1:-1),dy=i<2?-1:1
set(ingredientes[i],{xPercent:-50,yPercent:-50,x:dx*innerWidth*(mobile?.247:.34)*v,y:dy*innerHeight*(mobile?.269:.195)*v+(p-2.65)*27,rotation:dx*((1-v)*28+(p-2.5)*9),opacity:v,scale:.52+v*.48})
}
fotos.forEach((e,i)=>{
let [a,b,c,d]=[W[3],W[5],W[6]][i],v=range(p,a-.06,b,c,d),t=cut((p-a)/Math.max(.1,Math.min(d,9.2)-a))
set(e,{opacity:v,scale:i===1?1+.19*t:1.15-.13*t,xPercent:10*(1-v),clipPath:'inset(0 0 0 '+((1-v)*65)+'%)',filter:i===1?'brightness('+(0.56+.68*t)+') saturate('+(0.3+1.1*t)+')':'none'})
})
let rot=(p-4.85)/.7
roda.forEach((e,i)=>{let x=i-rot,v=range(p,4.02,4.2,6.57,6.73),focus=1-cut(Math.abs(x));set(e,{xPercent:-50,yPercent:-50,x:x*innerWidth*(mobile?.69:.345),y:Math.abs(x)*innerHeight*.07,scale:(.61+.39*focus)*v,rotation:x*15,opacity:v*(.33+.67*focus),zIndex:focus>.5?3:1});set(e.lastElementChild,{opacity:focus})})
set('#migalhas',{opacity:1-light*.83})
crumbs.forEach((e,i)=>set(e,{y:Math.sin(i+p*1.4)*52+burst*(i%5-2)*44,x:Math.cos(i+p*2)*38,rotation:i*93+p*69}))
let chapter=[.4,1.8,3.15,4.1,6.65,7.85,9.1].filter(n=>p>=n).length+1
}
const header = one('header')
const kits = one('#kits')
function updateHeader() {
  header.classList.toggle('shopping', kits.getBoundingClientRect().top <= header.offsetHeight)
}
addEventListener('scroll', updateHeader, {passive:true})
addEventListener('resize', updateHeader)
updateHeader()
let state={p:0}
gsap.to(state,{p:9.2,ease:'none',onUpdate:()=>paint(state.p),scrollTrigger:{trigger:'#trilha',start:'top top',end:'bottom bottom',scrub:true,invalidateOnRefresh:true,snap:reduce?false:{snapTo:pousar,inertia:false,directional:false,duration:{min:.25,max:.6},delay:.2,ease:'power2.inOut'}}})
function syncScene() {
  const track = one('#trilha').getBoundingClientRect()
  state.p = 9.2 * cut(-track.top / Math.max(1, track.height - innerHeight))
  paint(state.p)
  updateHeader()
}
syncScene()
addEventListener('pageshow', syncScene)
addEventListener('resize', syncScene)
addEventListener('hashchange', syncScene)
if(reduce)return
gsap.to('#migalhas',{y:21,x:-11,repeat:-1,yoyo:true,ease:'sine.inOut',duration:3.7})
const canvas=one('#vapor'),gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false})
if(!gl)return
const prog=gl.createProgram()
function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(prog,s)}
shader(gl.VERTEX_SHADER,'attribute vec2 pt;varying vec2 uv;void main(){uv=pt*.5+.5;gl_Position=vec4(pt,0.,1.);}')
shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 uv;uniform vec4 u;uniform float t;
void main(){vec2 a=(uv-u.xy)*vec2(u.z,1.);float f=0.;
for(int i=0;i<4;i++){float j=float(i);float y=a.y;
float x=a.x-.042*(j-1.5)+(.014+y*.042)*sin(y*20.-t*1.5+j*1.9)+.009*sin(y*46.-t*2.3+j);
float k=x/(.009+.073*max(0.,y));f+=exp(-k*k)*(.48+.4*sin(y*27.-t*2.+j));}
gl_FragColor=vec4(1.,.92,.76,u.w*.155*f*smoothstep(0.,.08,a.y)*(1.-smoothstep(.09,.39,a.y)));}`)
gl.linkProgram(prog);gl.useProgram(prog)
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
let pt=gl.getAttribLocation(prog,'pt');gl.enableVertexAttribArray(pt);gl.vertexAttribPointer(pt,2,gl.FLOAT,false,0,0)
let u=gl.getUniformLocation(prog,'u'),time=gl.getUniformLocation(prog,'t')
canvas.width=320;canvas.height=240;gl.viewport(0,0,320,240)
function vapor(t){
let p=progresso,m=portrait.matches,amp=1-r(p,1.66,1.9)+range(p,6.65,6.81,7.77,7.93)+range(p,7.85,8.01,8.95,9.2)
canvas.hidden=amp===0
if(amp){gl.uniform4f(u,m?.5:p<2?.39+.11*r(p,.26,1.17):.747,p<2?(m?.70-.25*r(p,.26,1.17):.55):(m?.31:.52),innerWidth/innerHeight,amp);gl.uniform1f(time,t*.001%300);gl.drawArrays(gl.TRIANGLES,0,3)}
requestAnimationFrame(vapor)}
let vaporLigado=false;const ligarVapor=()=>{if(vaporLigado)return;vaporLigado=true;requestAnimationFrame(vapor)}
;['scroll','pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,ligarVapor,{once:true,passive:true}));setTimeout(()=>('requestIdleCallback'in window?requestIdleCallback(ligarVapor,{timeout:1500}):ligarVapor()),2500)
})()

