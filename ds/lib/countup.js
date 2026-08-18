/* FONTE countUp — interpolation --f-out, jamais de saut sec. */
const OUT=t=>1-Math.pow(1-t,3);
const reduced=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
export function countUp(el,from,to,duration=520,format=v=>Math.round(v).toLocaleString('fr-FR')){
  if(!el)return()=>{};
  if(reduced()||duration<=1){el.textContent=format(to);return()=>{};}
  let raf,start;
  const step=ts=>{if(!start)start=ts;const t=Math.min(1,(ts-start)/duration);
    el.textContent=format(from+(to-from)*OUT(t));if(t<1)raf=requestAnimationFrame(step);};
  raf=requestAnimationFrame(step);
  return()=>cancelAnimationFrame(raf);
}
