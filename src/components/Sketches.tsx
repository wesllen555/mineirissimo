const ink = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export function Grain() {
  return <svg {...ink} viewBox="0 0 32 32">
    <path d="M5 28Q14 18 22 10M21 11Q20 5 27 3Q28 10 21 11ZM16 15Q11 12 16 5Q19 10 16 15M17 16Q23 10 28 14Q24 19 17 16M10 22Q4 20 7 13M11 22Q14 19 20 23Q16 26 11 22M3 4Q16 14 28 29"/>
  </svg>;
}
export function Frost() {
  return <svg {...ink} viewBox="0 0 32 32">
    {[0,60,120].map(a=><path key={a} transform={`rotate(${a} 16 16)`} d="M16 2Q15 13 16 30M12 5L16 9L20 5M12 27L16 23L20 27"/>)}
  </svg>;
}
export function BreadNote({compact}:{compact:boolean}) {
  return <div aria-hidden="true" className={'bread-note hand-note '+(compact?'small-note':'wide-note')}>
    <svg {...ink} viewBox="0 0 56 32"><path d="M53 28Q17 34 8 4M4 16L8 3L21 10"/></svg>
    Clica aqui, sô!
  </div>;
}
export function Stamp() {
  return <svg className="bakery-stamp" viewBox="0 0 120 120" role="img" aria-label="Mineiríssimo, feito à mão no Recife desde 2010">
    <defs><path id="stamp-arc" d="M16 61a44 44 0 1 1 88 0a44 44 0 1 1 -88 0"/></defs>
    <circle cx="60" cy="60" r="57" fill="#fff2d6" stroke="currentColor" strokeWidth="2"/>
    <circle cx="60" cy="60" r="39" fill="none" stroke="currentColor" strokeDasharray="2 3"/>
    <text fill="currentColor" fontSize="11" fontWeight="700" letterSpacing="1.65"><textPath href="#stamp-arc" startOffset="2%">FEITO À MÃO · RECIFE · MINEIRÍSSIMO ·</textPath></text>
    <text x="60" y="52" textAnchor="middle" fill="currentColor" fontSize="12">DESDE</text>
    <text x="60" y="79" textAnchor="middle" fill="currentColor" fontFamily="Fraunces" fontSize="28">2010</text>
  </svg>;
}
export function Coffee() {
  return <svg {...ink} width="54" viewBox="0 0 60 54"><path d="M8 21Q10 47 26 46T43 20Q27 24 8 21ZM44 23Q60 20 53 30Q49 36 41 35M4 46Q25 53 51 45M20 16C10 10 26 9 19 3M30 16C22 10 36 8 31 2M43 10C47 2 54 11 44 16Q36 11 39 8Q41 6 43 10"/></svg>;
}
export function Cheese() {
  return <svg {...ink} className="inline-block w-[1em] text-[#982f20]" viewBox="0 0 52 42"><path d="M3 22L33 5Q46 7 49 15L48 34L4 39ZM4 22L49 15M21 28a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M35 23a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M29 14q4 -4 8 -1"/></svg>;
}
