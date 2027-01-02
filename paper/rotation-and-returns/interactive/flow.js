'use strict';
// A drawing scales with its width, and its labels would scale with it. Give
// each drawing the prose size in its own units, so that labels match the text.
const figureType=(()=>{
  // In a narrow drawing the labels give way a little before they collide, but
  // never below four fifths of the prose.
  const CROWDED=27,LEAST=.8;
  const size=svg=>{
    const box=svg.viewBox.baseVal,width=svg.getBoundingClientRect().width;
    if(!box?.width||!width)return;
    const prose=parseFloat(getComputedStyle(svg).getPropertyValue('--t'))||16;
    const full=prose*box.width/width;
    svg.style.setProperty('--svg',Math.max(LEAST*full,Math.min(full,box.width/CROWDED)).toFixed(2)+'px');
  };
  const resized=new ResizeObserver(entries=>{for(const {target} of entries)size(target)}),seen=new WeakSet();
  return root=>{
    const find=()=>{for(const svg of root.querySelectorAll('svg[viewBox]'))if(!seen.has(svg)){seen.add(svg);size(svg);resized.observe(svg)}};
    find();new MutationObserver(find).observe(root,{childList:true,subtree:true});
  };
})();
// The Reader owns the palette of same-origin embedded figures. Keep files
// opened directly or embedded on another origin under their own control.
(() => {
  if (window === parent || !new URLSearchParams(location.search).has('embed')) return;
  let host;
  try {
    host = parent.document.documentElement;
  } catch {
    return;
  }
  const root = document.documentElement;
  function followTheme() {
    const theme = host.dataset.theme === 'carbon' ? 'carbon' : 'atlas';
    root.dataset.theme = theme;
    // Chromium can paint its own canvas despite a transparent body when
    // the frame follows the OS scheme instead of the selected Reader theme.
    root.style.colorScheme = theme === 'carbon' ? 'dark' : 'light';
  }
  root.style.background = document.body.style.background = 'transparent';
  const observer = new MutationObserver(followTheme);
  function connect() {
    followTheme();
    observer.observe(host, {attributeFilter: ['data-theme']});
  }
  connect();
  addEventListener('pagehide', () => observer.disconnect());
  addEventListener('pageshow', event => { if (event.persisted) connect(); });
})();
'use strict';
// Shared core of the plates. Classic script, so the pages open from disk.
const $=id=>document.getElementById(id), NS='http://www.w3.org/2000/svg';
const el=(tag,attrs,parent,text)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(text!==undefined)e.textContent=text;parent.append(e);return e};
const set=(e,attrs)=>{for(const k in attrs)e.setAttribute(k,attrs[k])};

// The inverse-square spring on the logarithmic clock y = log t, turning at constant speed b.
const limit=k=>2*Math.sqrt(k)/(1-k);                       // speed limit B, equation (2.1)
const critical=k=>Math.sqrt((1-k)/(4*(3+k)));              // critical speed, equation (2.6)
function threshold(b,k){                                   // G(b), equation (2.6)
  if(b<=critical(k))return .25+b*b;
  const a=(1+k)/2,c=(1-k)/2;return .5/(a+Math.sqrt(a*a+c*c/(4*b*b)));
}
function density(g,b,k){                                   // returns per unit of log time, equation (4.1)
  const a=(1+k)/2,h=(1-k)/2,m=b*b+.25-a*g,P=2*m-4*b*b,C=m*m-h*h*g*g,D=P*P-4*C;
  if(D<=0)return 0;
  const lo=(-P-Math.sqrt(D))/2,hi=(-P+Math.sqrt(D))/2;
  if(hi<=0)return 0;
  const q=Math.sqrt(Math.max(lo,0));return (Math.sqrt(hi)+(m<0?q:-q))/Math.PI;
}
// Plot helpers. A curve is a list of [x, y] in the units of the drawing.
const curve=(P,attrs,s)=>el('path',{d:'M'+P.map(p=>p[0].toFixed(2)+' '+p[1].toFixed(2)).join('L'),fill:'none','stroke-width':2.4,...attrs},s);
const line=(x1,y1,x2,y2,s,attrs={})=>el('line',{x1,y1,x2,y2,stroke:'var(--rule)',...attrs},s);

// A slider is read out as it is shown. Only the status line speaks by itself.
const spoken=()=>{for(const l of document.querySelectorAll('.row label')){const o=l.querySelector('output');o.setAttribute('aria-live','off');l.querySelector('input').setAttribute('aria-valuetext',o.textContent.replace(' : ',' to '))}};

const minus=(x,d=2)=>x.toFixed(d).replace(/^-(0\.?0*)$/,'$1').replace('-','−');

// Page frame: running label, plate links and theme. The theme is kept across plates.
// The public copy sets PUBLIC.
const PUBLIC=true;
const PLATES=[['motion','One push'],['threshold','The ceiling'],['reversal','The reversal']];
// Inside a Reader the plate shows only its controls and figures, and follows the Reader's theme.
const EMBED=parent!==window&&new URLSearchParams(location.search).has('embed');
let repaint=()=>{};
function page(name){
  figureType(document.body);
  const root=document.documentElement,h=$('head'),k=PLATES.findIndex(p=>p[0]===name);
  const back=PUBLIC?'<a href="../../">← Rotation and returns</a>':'INTERACTIVE / ROTATION AND RETURNS';
  h.innerHTML=`<div class="trail"><span>${back}</span><button id="theme" type="button"></button></div><nav class="plates" aria-label="Plates"></nav>`;
  PLATES.forEach(([key,title],i)=>{const a=document.createElement('a');a.textContent=title;if(i===k)a.setAttribute('aria-current','page');a.href=PUBLIC?`../${key}/`:`${key}.html`;h.querySelector('nav').append(a)});
  const theme=t=>{root.dataset.theme=t;$('theme').textContent=t==='carbon'?'◑ Atlas':'◐ Carbon';repaint()};
  if(EMBED){
    root.classList.add('embed');
    const outer=parent.document.documentElement,follow=()=>theme(outer.dataset.theme==='carbon'?'carbon':'atlas');
    follow();new MutationObserver(follow).observe(outer,{attributes:true,attributeFilter:['data-theme']});
    const main=document.querySelector('main'),pane=frameElement.parentElement;
    const size=()=>{const px=parent.getComputedStyle(pane).fontSize;if(document.body.style.fontSize!==px){document.body.style.fontSize=px;repaint()}};
    size();new parent.ResizeObserver(size).observe(pane);
    new ResizeObserver(()=>parent.postMessage({plateHeight:Math.ceil(main.getBoundingClientRect().height)},location.origin)).observe(main);
    return;
  }
  // The theme choice is shared with the rest of the site.
  let saved;try{saved=localStorage.theme}catch(e){}
  $('theme').onclick=()=>{const t=root.dataset.theme==='carbon'?'atlas':'carbon';try{localStorage.theme=t}catch(e){}theme(t)};
  theme(saved||(matchMedia('(prefers-color-scheme:dark)').matches?'carbon':'atlas'));
}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
